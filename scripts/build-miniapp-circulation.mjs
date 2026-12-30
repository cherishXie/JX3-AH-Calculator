#!/usr/bin/env node
/**
 * 构建微信小程序「流通分层 + 48h 压价滑点」离线微观指标包。
 *
 * 严格对齐《大唐制造物价周报 · 生活技艺-精力收益对比》（analyze_week.mjs）口径：
 *   1) 读取全部小时级历史快照（自动优先选用最新日期的 days 目录，可用 --days-dir 覆盖）；
 *   2) 近 14 天统计 17 服真买断抬价（n > prev * 1.002）与压价（n < prev * 0.998），产出服均买断 avgUp、压/买比 dnUpRatio 及单服买断；
 *   3) 近 22 天每 6 小时检查点（截至倒数第 4 天，无前视偏差）统计 48h 穿价成交率 fill48 与 48h 压价滑点 slip；
 *   4) 对 miniapp/src/shared/catalog.json 全部制造配方输出四层实战流通分层：
 *      - 四大制造：A=快销底仓(≤600金) | B=主力散挂(>600金) | C=高溢价试探 | S=次高流补充 | D=冷门薄盘/死水慎做
 *      - 梓匠：Z=家园快销参考 | D=低频家具
 *   5) 输出紧凑 JSON 至 miniapp/src/shared/circulation.json（仅对活跃池 A/B/S/C/Z 附带 17 服数组，主包增量 ~18 KB）。
 *
 * 用法：
 *   node scripts/build-miniapp-circulation.mjs
 *   node scripts/build-miniapp-circulation.mjs --days-dir /path/to/price-history/days
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CORE_SKILLS = new Set(['duanzao', 'fengren', 'pengren', 'zhiyao']);
const TAX = 0.05;
const CRIT_MAIN = 0.50;
const CRIT_BASE = 0.00;

function parseArgs(argv) {
  const out = { daysDir: '' };
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === '--days-dir' && argv[i + 1]) out.daysDir = argv[++i];
  }
  return out;
}

function listDayFiles(dir) {
  if (!dir || !fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort();
}

function resolveDaysDir(cliDir) {
  if (cliDir) {
    const abs = path.resolve(cliDir);
    if (!listDayFiles(abs).length) throw new Error('指定目录无有效日期快照：' + abs);
    return abs;
  }
  const candidates = [
    path.join(ROOT, 'data', 'price-history', 'days'),
    path.join(ROOT, 'JX3-AH-Calculator', 'data', 'price-history', 'days'),
  ];
  let bestDir = '';
  let bestDate = '';
  for (const dir of candidates) {
    const files = listDayFiles(dir);
    if (!files.length) continue;
    const latest = files[files.length - 1];
    if (latest > bestDate) {
      bestDate = latest;
      bestDir = dir;
    }
  }
  if (!bestDir) throw new Error('未找到 data/price-history/days 历史快照目录');
  return bestDir;
}

function median(values) {
  const v = values.filter((x) => Number.isFinite(x)).sort((a, b) => a - b);
  if (!v.length) return null;
  const mid = Math.floor(v.length / 2);
  return v.length % 2 ? v[mid] : (v[mid - 1] + v[mid]) / 2;
}

function quantile(values, q) {
  const v = values.filter((x) => Number.isFinite(x)).sort((a, b) => a - b);
  if (!v.length) return null;
  const pos = (v.length - 1) * q;
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  if (lo === hi) return v[lo];
  return v[lo] + (v[hi] - v[lo]) * (pos - lo);
}

function round(v, d = 2) {
  if (v == null || !Number.isFinite(v)) return null;
  const f = 10 ** d;
  return Math.round((v + Number.EPSILON) * f) / f;
}

function applyFlat(target, delta) {
  for (const [k, v] of Object.entries(delta || {})) {
    if (v == null) delete target[k];
    else target[k] = Number(v);
  }
}

function applyServer(target, delta) {
  for (const [sid, bucket] of Object.entries(delta || {})) {
    if (!target[sid]) target[sid] = {};
    for (const [iid, v] of Object.entries(bucket || {})) {
      if (v == null) delete target[sid][iid];
      else target[sid][iid] = Number(v);
    }
    if (!Object.keys(target[sid]).length) delete target[sid];
  }
}

function loadEngine(critRate) {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/data.js'), 'utf8'), sandbox);
  const W = sandbox.window;
  W.JX3Core = {
    U: { fmt: (v, d) => Number(v).toFixed(d == null ? 2 : d) },
    Store: {
      state: {
        settings: {
          outputQtyMultiplier: 1,
          critRate,
          taxRate: TAX,
        },
      },
      fixedPrice: () => null,
    },
  };
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/access-data.js'), 'utf8'), sandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/profit.js'), 'utf8'), sandbox);
  return { DATA: W.JX3Data, P: W.JX3Profit };
}

function main() {
  const args = parseArgs(process.argv);
  const daysDir = resolveDaysDir(args.daysDir);
  const files = listDayFiles(daysDir);

  const catalogPath = path.join(ROOT, 'miniapp', 'src', 'shared', 'catalog.json');
  const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
  const servers = catalog.servers || [];
  const serverIds = servers.map((s) => s.id);
  const mjServerId = servers.find((s) => s.name.includes('梦江南'))?.id || 's_mengjiangnan';
  const wmxServerId = servers.find((s) => s.name.includes('唯我独尊') || s.name.includes('唯满侠'))?.id || 's_weiwo';

  const engMain = loadEngine(CRIT_MAIN);
  const engBase = loadEngine(CRIT_BASE);

  const craftRecipes = (catalog.recipes || []).filter((r) => r.kind === 'craft' && r.outputs && r.outputs.length);
  const trackedItemIds = new Set();
  for (const r of craftRecipes) {
    if (r.outputs[0]?.item) trackedItemIds.add(r.outputs[0].item);
  }

  const flow14StartIdx = Math.max(0, files.length - 14);
  const slip22StartIdx = Math.max(0, files.length - 22);

  const upCount14d = {};
  const dnCount14d = {};
  const lastSeen14d = {};
  const hourlySnaps22 = [];
  let totalSnapshots = 0;
  let latestDay = null;

  for (let fi = 0; fi < files.length; fi++) {
    const inFlow14 = fi >= flow14StartIdx;
    const inSlip22 = fi >= slip22StartIdx;
    const isLast = fi === files.length - 1;
    const day = JSON.parse(fs.readFileSync(path.join(daysDir, files[fi]), 'utf8'));

    const curPrices = {};
    for (const [sid, bucket] of Object.entries(day.base?.prices || {})) {
      curPrices[sid] = { ...bucket };
    }
    const curCatalog = { ...(day.base?.catalogPrices || {}) };
    const perServerItemVals = {};
    if (isLast) {
      for (const sid of serverIds) perServerItemVals[sid] = {};
    }

    const recordSnap = (at) => {
      totalSnapshots++;
      if (inSlip22) {
        const pCopy = {};
        for (const sid of serverIds) {
          const b = curPrices[sid];
          if (!b) continue;
          const slim = {};
          for (const iid of trackedItemIds) {
            const v = Number(b[iid]);
            if (v > 0) slim[iid] = v;
          }
          pCopy[sid] = slim;
        }
        hourlySnaps22.push({ ts: new Date(at).getTime(), date: day.date, p: pCopy });
      }
      if (inFlow14) {
        for (const sid of serverIds) {
          if (!lastSeen14d[sid]) lastSeen14d[sid] = {};
          const b = curPrices[sid] || {};
          for (const iid of trackedItemIds) {
            const n = Number(b[iid]);
            if (!(n > 0)) continue;
            const prev = lastSeen14d[sid][iid];
            if (prev != null) {
              if (n > prev * 1.002) {
                if (!upCount14d[iid]) upCount14d[iid] = {};
                upCount14d[iid][sid] = (upCount14d[iid][sid] || 0) + 1;
              } else if (n < prev * 0.998) {
                if (!dnCount14d[iid]) dnCount14d[iid] = {};
                dnCount14d[iid][sid] = (dnCount14d[iid][sid] || 0) + 1;
              }
            }
            lastSeen14d[sid][iid] = n;
          }
        }
      }
      if (isLast) {
        for (const sid of serverIds) {
          const b = curPrices[sid] || {};
          const acc = perServerItemVals[sid];
          for (const [iid, val] of Object.entries(b)) {
            const n = Number(val);
            if (n > 0) {
              if (!acc[iid]) acc[iid] = [];
              acc[iid].push(n);
            }
          }
        }
      }
    };

    recordSnap(day.base.at);
    const samples = day.samples || [];
    for (const sm of samples) {
      applyServer(curPrices, sm.prices);
      applyFlat(curCatalog, sm.catalogPrices);
      recordSnap(sm.at);
    }

    if (isLast) {
      const medianPrices = {};
      for (const sid of serverIds) {
        const mp = {};
        for (const [iid, arr] of Object.entries(perServerItemVals[sid])) {
          const m = median(arr);
          if (m != null && m > 0) mp[iid] = m;
        }
        medianPrices[sid] = mp;
      }
      latestDay = {
        date: day.date,
        lastAt: samples.length ? samples[samples.length - 1].at : day.base.at,
        prices: medianPrices,
        catalog: { ...curCatalog },
      };
    }
  }

  // 48h 穿价成交率与同行压价滑点（每 6 小时一个检查点，截至倒数第 4 天）
  const cutoffDate = files.length >= 4 ? files[files.length - 4].slice(0, 10) : '';
  const checkpoints = [];
  let lastCpTs = 0;
  for (let i = 0; i < hourlySnaps22.length; i++) {
    if (cutoffDate && hourlySnaps22[i].date > cutoffDate) break;
    if (hourlySnaps22[i].ts - lastCpTs >= 6 * 3600 * 1000) {
      const t0 = hourlySnaps22[i].ts;
      let i36 = i;
      let i48 = i;
      for (let j = i + 1; j < hourlySnaps22.length; j++) {
        const dt = hourlySnaps22[j].ts - t0;
        if (dt <= 36 * 3600 * 1000) i36 = j;
        if (dt <= 48 * 3600 * 1000) i48 = j;
        else break;
      }
      if (i48 > i36) checkpoints.push({ ei: i, i36, i48 });
      lastCpTs = t0;
    }
  }

  const slip48ByItem = {};
  for (const iid of trackedItemIds) {
    let nAll = 0;
    let fAll = 0;
    let sSumAll = 0;
    const perSrv = {};
    for (const sid of serverIds) {
      let n = 0;
      let f = 0;
      let sSum = 0;
      for (const cp of checkpoints) {
        const p0 = hourlySnaps22[cp.ei].p[sid]?.[iid];
        if (!(p0 > 0)) continue;
        let cleared = false;
        const tail = [];
        for (let j = cp.ei + 1; j <= cp.i48; j++) {
          const pj = hourlySnaps22[j].p[sid]?.[iid];
          if (!(pj > 0)) continue;
          if (pj > p0 * 1.002) cleared = true;
          if (j >= cp.i36) tail.push(pj);
        }
        if (!tail.length) continue;
        let slip = 0;
        if (!cleared) {
          const liqP = quantile(tail, 0.25) * 0.99;
          const execF = Math.max(0.5, Math.min(0.99, liqP / p0) - 0.005);
          slip = execF - 1.0;
        }
        n++;
        if (cleared) f++;
        sSum += slip;
      }
      nAll += n;
      fAll += f;
      sSumAll += sSum;
      perSrv[sid] = { n, f, sSum };
    }
    if (nAll > 0) {
      const fill17 = Math.round((fAll / nAll) * 100);
      const slip17Pm = Math.round((sSumAll / nAll) * 1000);
      const sf = serverIds.map((sid) => (perSrv[sid].n >= 10 ? Math.round((perSrv[sid].f / perSrv[sid].n) * 100) : fill17));
      const ss = serverIds.map((sid) => (perSrv[sid].n >= 10 ? Math.round((perSrv[sid].sSum / perSrv[sid].n) * 1000) : slip17Pm));
      slip48ByItem[iid] = { fill17, slip17Pm, sf, ss };
    }
  }

  const outRecipes = {};
  const tierCounts = { A: 0, B: 0, S: 0, C: 0, Z: 0, D: 0 };

  for (const r of craftRecipes) {
    const outItemId = r.outputs[0].item;
    let outCov = 0;
    let okServers = 0;
    let strictServers = 0;
    let selfCraftServers = 0;
    const perEsMain = [];
    const perEsBase = [];
    const outQuotes = [];

    for (const sid of serverIds) {
      const view = { at: latestDay.lastAt, quotes: latestDay.prices[sid] || {}, catalog: latestDay.catalog || {} };
      const qVal = Number(view.quotes[outItemId]);
      if (qVal > 0) {
        outCov++;
        outQuotes.push(qVal);
      }
      const evM = engMain.P.evaluate(outItemId, view, TAX);
      if (evM && evM.ok) {
        okServers++;
        if (evM.selfCraft) selfCraftServers++;
        else strictServers++;
        if (Number.isFinite(evM.perEnergy)) perEsMain.push(evM.perEnergy);
      }
      const evB = engBase.P.evaluate(outItemId, view, TAX);
      if (evB && evB.ok && Number.isFinite(evB.perEnergy)) perEsBase.push(evB.perEnergy);
    }

    const medPerE50 = median(perEsMain);
    const medPerE0 = median(perEsBase);
    const medPrice17 = round(median(outQuotes) || 0, 1) || 0;
    const selfRatio = okServers > 0 ? selfCraftServers / okServers : 1;
    const selfCraft = selfRatio >= 0.5 ? 1 : 0;

    const srvUps = serverIds.map((sid) => upCount14d[outItemId]?.[sid] || 0);
    const srvDns = serverIds.map((sid) => dnCount14d[outItemId]?.[sid] || 0);
    const sumUp = srvUps.reduce((a, b) => a + b, 0);
    const sumDn = srvDns.reduce((a, b) => a + b, 0);
    const avgUp = round(sumUp / serverIds.length, 1);
    const dnUpRatio = sumUp > 0 ? round(Math.min(99, sumDn / sumUp), 2) : 99;
    const mjUp = upCount14d[outItemId]?.[mjServerId] || 0;
    const wmxUp = upCount14d[outItemId]?.[wmxServerId] || 0;
    const bigUp = Math.max(mjUp, wmxUp);

    const sl = slip48ByItem[outItemId] || {
      fill17: 0,
      slip17Pm: -50,
      sf: serverIds.map(() => 0),
      ss: serverIds.map(() => -50),
    };
    const slip17 = sl.slip17Pm / 1000;

    let opTier = 'D';
    const baseEligible = outCov >= 10 && selfRatio < 0.5 && okServers >= 4 && medPerE50 != null;
    if (CORE_SKILLS.has(r.skillId)) {
      if (baseEligible && medPrice17 <= 600 && avgUp >= 5.0 && bigUp >= 10 && dnUpRatio <= 4.5 && medPerE50 >= 2.5) {
        opTier = 'A';
      } else if (baseEligible && medPrice17 > 600 && avgUp >= 5.0 && bigUp >= 10 && dnUpRatio <= 4.5 && medPerE50 >= 6.0) {
        opTier = 'B';
      } else if (baseEligible && medPrice17 > 600 && avgUp >= 1.5 && dnUpRatio <= 4.0 && medPerE50 >= 12.0 && medPerE0 != null && medPerE0 > 0) {
        opTier = 'C';
      } else if (baseEligible && medPrice17 <= 600 && avgUp >= 4.0 && bigUp >= 10 && dnUpRatio <= 5.0 && medPerE50 >= 2.5 && medPerE0 != null && medPerE0 > 0 && slip17 >= -0.09) {
        opTier = 'S';
      }
    } else if (r.skillId === 'zijiang') {
      if (baseEligible && avgUp >= 2.0 && dnUpRatio <= 5.5 && medPerE50 > 0) {
        opTier = 'Z';
      }
    }

    tierCounts[opTier] = (tierCounts[opTier] || 0) + 1;

    const entry = {
      t: opTier,
      p: Math.round(medPrice17),
      c: outCov,
      sc: selfCraft,
      u: avgUp,
      r: dnUpRatio,
      f: sl.fill17,
      s: sl.slip17Pm,
    };

    if (opTier !== 'D') {
      entry.su = srvUps;
      entry.sf = sl.sf;
      entry.ss = sl.ss;
    }

    outRecipes[r.id] = entry;
  }

  const payload = {
    meta: {
      latestDate: latestDay.date,
      latestAt: latestDay.lastAt,
      days: files.length,
      snapshots: totalSnapshots,
      checkpoints: checkpoints.length,
      servers: serverIds,
      counts: tierCounts,
    },
    recipes: outRecipes,
  };

  const outPath = path.join(ROOT, 'miniapp', 'src', 'shared', 'circulation.json');
  fs.writeFileSync(outPath, JSON.stringify(payload) + '\n', 'utf8');
  const kb = (fs.statSync(outPath).size / 1024).toFixed(1);
  console.log(
    `✓ 已生成 ${path.relative(ROOT, outPath)} (${kb} KB) | 来源: ${path.relative(ROOT, daysDir)} (${files.length}天 / ${totalSnapshots}快照 / ${latestDay.date})`
  );
  console.log('  分层统计:', JSON.stringify(tierCounts));
}

main();
