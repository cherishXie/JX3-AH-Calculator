#!/usr/bin/env node
/**
 * Sprint 4 功能增益（FEAT-01 ~ FEAT-04）与主包体积守卫回归测试：
 *   node miniapp/scripts/test-sprint4-feat.mjs
 *
 * 覆盖：
 * 1. FEAT-01：备料单「主城商店直购 vs 交易行采购」智能分单 + 仓库库存抵扣 + v2 备份往返 + 无 "+-"
 * 2. FEAT-02：五行石 7/8 级装备精炼剥离确定性对照表公式（精确对齐 Web）+ 4 条冲七/冲八跳级同屏对比
 * 3. FEAT-03：分技艺黄金挂单时段策略（8 技艺 + default）+ 原料 24h 异动预警（排除固定/商店/代币、精准算成本影响）
 * 4. FEAT-04：可落地评级动态解锁（静态 2 参不变、传 calc 动态 C->B）、Canvas 2D 战报海报组件、诊断报告（无隐私）与微信原生反馈入口
 * 5. 构建产物守卫：dist/weapp 主包仍 <= 1.00 MB
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const MINI_ROOT = path.resolve(__dirname, '..');
const miniRequire = createRequire(path.join(MINI_ROOT, 'package.json'));
const babel = miniRequire('@babel/core');

function createHarness(initialStorage = {}, envOverrides = {}) {
  const storage = new Map(Object.entries(initialStorage));

  const taroMock = {
    getStorageSync(key) {
      return storage.has(key) ? storage.get(key) : '';
    },
    setStorageSync(key, data) {
      storage.set(key, data);
    },
    setStorage({ key, data }) {
      storage.set(key, data);
      return Promise.resolve();
    },
    removeStorageSync(key) {
      storage.delete(key);
    },
    getDeviceInfo() {
      return { platform: 'ios', system: 'iOS 18.0', model: 'iPhone 16' };
    },
    getAppBaseInfo() {
      return { SDKVersion: '3.7.0', version: '8.0.50' };
    }
  };

  const reactMock = {
    createContext: () => ({}),
    useContext: () => null,
    useEffect: () => {},
    useRef: (v) => ({ current: v }),
    useState: (v) => [typeof v === 'function' ? v() : v, () => {}]
  };

  const moduleCache = new Map();

  function resolveFile(baseDir, spec) {
    const raw = path.resolve(baseDir, spec);
    for (const cand of [raw, raw + '.js', raw + '.json', path.join(raw, 'index.js')]) {
      if (fs.existsSync(cand) && fs.statSync(cand).isFile()) return cand;
    }
    throw new Error(`Cannot resolve ${spec} from ${baseDir}`);
  }

  function loadModule(absPath) {
    if (moduleCache.has(absPath)) return moduleCache.get(absPath).exports;
    if (absPath.endsWith('.json')) {
      const data = JSON.parse(fs.readFileSync(absPath, 'utf8'));
      const rec = { exports: data };
      moduleCache.set(absPath, rec);
      return data;
    }
    const code = fs.readFileSync(absPath, 'utf8');
    const transformed = babel.transformSync(code, {
      filename: absPath,
      babelrc: false,
      configFile: false,
      plugins: [miniRequire.resolve('@babel/plugin-transform-modules-commonjs')]
    }).code;

    const mod = { exports: {} };
    moduleCache.set(absPath, mod);

    const localRequire = (spec) => {
      if (spec === '@tarojs/taro') return { __esModule: true, default: taroMock };
      if (spec === 'react') return Object.assign({ __esModule: true, default: reactMock }, reactMock);
      if (spec.startsWith('.')) return loadModule(resolveFile(path.dirname(absPath), spec));
      return miniRequire(spec);
    };

    const proc = Object.assign({}, process, {
      env: Object.assign({}, process.env, { TARO_ENV: 'weapp' }, envOverrides)
    });
    const fn = vm.runInThisContext(
      `(function(exports, require, module, __filename, __dirname, process){${transformed}\n})`,
      { filename: absPath }
    );
    fn(mod.exports, localRequire, mod, absPath, path.dirname(absPath), proc);
    return mod.exports;
  }

  return {
    storage,
    load: (rel) => loadModule(path.join(MINI_ROOT, 'src', rel))
  };
}

// =========================================================================
// 1. FEAT-01：备料单「主城商店直购 vs 交易行采购」分单 + 库存抵扣 + 备份兼容
// =========================================================================
{
  const h = createHarness();
  const engine = h.load('shared/engine.js');
  const store = h.load('store.js');
  const basket = h.load('shared/basket.js');
  const SID = 's_mengjiangnan';
  store.actions.setServer(SID);

  // 找一个同时包含主城商店固定价材料（百染线）和交易行普通材料的配方
  const mixedRecipe = engine.DATA.recipes.find((r) => {
    if (r.kind !== 'craft' || !Array.isArray(r.materials) || r.materials.length < 2) return false;
    const hasVendor = r.materials.some((m) => m.item === 'bairanxian');
    const hasAh = r.materials.some((m) => {
      const it = engine.findItem(store.getState(), m.item);
      return it && !it.token && !engine.shopPriceOf(it, store.getState());
    });
    return hasVendor && hasAh;
  });
  assert.ok(mixedRecipe, '目录中应存在同时含百染线与交易行材料的配方');

  store.actions.addBasket(mixedRecipe.id, 3);
  const sum0 = basket.computeBasket(store.getState());
  assert.ok(sum0.vendorList.some((m) => m.itemId === 'bairanxian'), '百染线应归入主城商店直购分单');
  assert.ok(sum0.ahList.length >= 1, '非商店材料应归入交易行采购分单');
  assert.equal(sum0.ahList.length + sum0.vendorList.length, sum0.shoppingList.length, '双渠道之和应等于总清单项数');
  assert.ok(Math.abs((sum0.ahNeedCost + sum0.vendorNeedCost) - sum0.needMatCost) < 1e-6);

  // 填写仓库库存：对第一项交易行材料填一半库存，对百染线填超额库存
  const ahItem = sum0.ahList[0];
  const halfQty = Math.max(1, Math.floor(ahItem.qty / 2));
  store.actions.setStockMat(ahItem.itemId, halfQty);
  store.actions.setStockMat('bairanxian', 9999);

  const sum1 = basket.computeBasket(store.getState());
  assert.equal(sum1.stockedCount, 2, '应有 2 项材料触发库存抵扣');
  const ahAfter = sum1.ahList.find((m) => m.itemId === ahItem.itemId);
  const vendorAfter = sum1.vendorList.find((m) => m.itemId === 'bairanxian');
  assert.equal(ahAfter.usedStockQty, halfQty);
  assert.equal(ahAfter.needQty, ahItem.qty - halfQty);
  assert.equal(vendorAfter.needQty, 0, '超额库存应将还需采购量扣为 0');
  assert.equal(vendorAfter.needCost, 0, '超额库存实付应为 0');
  assert.ok(sum1.stockSavedCost > 0, '库存抵扣应产生正向省金金额');
  assert.ok(Math.abs((sum1.needMatCost + sum1.stockSavedCost) - sum1.totalMatCost) < 1e-4, '实付 + 抵扣应等于总材料成本');

  // 文本导出包含双渠道标题、商店来源与库存省金，且不含 "+-"
  const txt = basket.formatShoppingText(sum1, '梦江南');
  assert.ok(txt.includes('交易行采购'), '导出文本应包含交易行采购分组');
  assert.ok(txt.includes('主城商店直购'), '导出文本应包含主城商店直购分组');
  assert.ok(txt.includes('[主城针线商]'), '导出文本应保留 [主城针线商] 标记');
  assert.ok(txt.includes('库存抵扣'), '导出文本应包含库存抵扣汇总');
  assert.ok(!txt.includes('+-'), '导出文本不得包含 "+-"');

  // v2 备份往返保留 stockMats，clearStockMats 可清空
  const exported = store.actions.exportJSON();
  const h2 = createHarness();
  const store2 = h2.load('store.js');
  store2.actions.importJSON(exported);
  assert.equal(store2.getState().stockMats[ahItem.itemId], halfQty, 'v2 导入应还原 stockMats');
  assert.equal(store2.getState().stockMats.bairanxian, 9999);
  store2.actions.clearStockMats();
  assert.deepEqual(store2.getState().stockMats, {});

  store.flushPersist();
  store2.flushPersist();
  console.log('✓ FEAT-01: basket two-channel split (AH vs NPC vendor), stock deduction, text export & backup round-trip');
}

// =========================================================================
// 2. FEAT-02：五行石 7/8 级装备精炼剥离对照表 + 4 跳级方案同屏对比
// =========================================================================
{
  const h = createHarness();
  const store = h.load('store.js');
  const stones = h.load('shared/stones.js');
  const SID = 's_mengjiangnan';
  store.actions.setServer(SID);
  store.actions.setTaxRate(5);
  store.actions.setStonePrice(6, 700, SID);
  store.actions.setStonePrice(7, 10000, SID);
  store.actions.setStonePrice(8, 40000, SID);

  const rows = stones.stoneExtractionRows(store.getState(), SID);
  assert.equal(rows.length, 3, '剥离对照表应包含 3 条确定性装备路线');

  const rArmor = rows.find((r) => r.id === 'ext_7_armor');
  const rWeapon = rows.find((r) => r.id === 'ext_7_weapon');
  const rRing = rows.find((r) => r.id === 'ext_8_ring');
  assert.ok(rArmor && rWeapon && rRing);

  // 严格校验与 Web assets/app.js:1571-1601 一致的数学公式
  assert.equal(rArmor.totalCost, 525 + 9 * 700);
  assert.equal(rArmor.qty, 1);
  assert.ok(Math.abs(rArmor.unitProfit - (10000 * 0.95 - (525 + 9 * 700))) < 1e-6);

  assert.equal(rWeapon.totalCost, 1172 + 32 * 700);
  assert.equal(rWeapon.qty, 3);
  assert.ok(Math.abs(rWeapon.unitCost - (1172 + 32 * 700) / 3) < 1e-6);
  assert.ok(Math.abs(rWeapon.unitProfit - (10000 * 0.95 - (1172 + 32 * 700) / 3)) < 1e-6);

  assert.equal(rRing.totalCost, 1879 + 80.2 * 700 + 154);
  assert.equal(rRing.qty, 2);
  assert.ok(Math.abs(rRing.unitCost - (1879 + 80.2 * 700 + 154) / 2) < 1e-6);
  assert.ok(Math.abs(rRing.unitProfit - (40000 * 0.95 - (1879 + 80.2 * 700 + 154) / 2)) < 1e-6);

  const summary = stones.stoneSummary(store.getState());
  const jackpotIds = summary.jackpots.map((j) => j.recipe.id);
  for (const id of ['jack_7', 'jack_8', 'jack_8_alt', 'jack_8_from4']) {
    assert.ok(jackpotIds.includes(id), `summary.jackpots 应包含 ${id}`);
  }
  assert.equal(summary.extractions.length, 3);

  const stonesPageSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/pages/stones/index.jsx'), 'utf8');
  assert.ok(stonesPageSrc.includes('summary.jackpots'), 'stones/index.jsx 应同屏渲染 4 条跳级方案');
  assert.ok(stonesPageSrc.includes('summary.extractions'), 'stones/index.jsx 应渲染 7/8 级装备精炼剥离对照表');

  store.flushPersist();
  console.log('✓ FEAT-02: stone extraction deterministic formulas (Web parity) & 4-route jackpot comparison');
}

// =========================================================================
// 3. FEAT-03：分技艺黄金挂单时段 & 原料 24h 异动预警
// =========================================================================
{
  const h = createHarness();
  const engine = h.load('shared/engine.js');
  const store = h.load('store.js');
  const insights = h.load('shared/marketInsights.js');
  const SID = 's_mengjiangnan';
  store.actions.setServer(SID);

  for (const sk of ['caijin', 'shennong', 'pengren', 'paoding', 'fengren', 'zhiyao', 'zijiang', 'duanzao']) {
    const p = insights.getSkillTimePolicy(sk);
    assert.ok(p.weekday && p.weekend && p.avoid && p.note, `${sk} 应返回完整黄金时段策略`);
  }
  assert.equal(insights.getSkillTimePolicy('caijin').weekday, '13 / 14 / 18 点');
  assert.equal(insights.getSkillTimePolicy('unknown_skill').weekday, insights.TIME_POLICY.default.weekday);

  // 构造一条包含 1 个主城固定价材料(百染线) + 至少 2 个交易行材料的配方，验证 24h 异动检测
  const craftRecipe = engine.DATA.recipes.find((r) => {
    if (r.kind !== 'craft' || !Array.isArray(r.materials)) return false;
    const ahMats = r.materials.filter((m) => {
      const it = engine.findItem(store.getState(), m.item);
      return it && !it.token && !engine.shopPriceOf(it, store.getState());
    });
    return r.materials.some((m) => m.item === 'bairanxian') && ahMats.length >= 2;
  });
  assert.ok(craftRecipe, '应存在含百染线与 2 个以上普通材料的制造配方');
  const ahMats = craftRecipe.materials.filter((m) => {
    const it = engine.findItem(store.getState(), m.item);
    return it && !it.token && !engine.shopPriceOf(it, store.getState());
  });
  const mSurge = ahMats[0];
  const mDrop = ahMats[1];
  const calc = engine.calcRecipe(store.getState(), craftRecipe, { serverId: SID, basis: 'market' });

  const mockTrend = {
    schema: 1,
    days: [{
      date: '2027-01-01',
      base: {
        at: '2027-01-01T00:00:00.000Z',
        prices: {
          [SID]: {
            bairanxian: 10,
            [mSurge.item]: 100,
            [mDrop.item]: 50
          }
        }
      },
      samples: [{
        at: '2027-01-01T06:00:00.000Z',
        prices: {
          [SID]: {
            bairanxian: 20, // 固定价材料即使涨 100% 也必须被排除
            [mSurge.item]: 120, // +20% 涨价
            [mDrop.item]: 40 // -20% 回落
          }
        }
      }]
    }]
  };

  const swing = insights.analyzeRecipeMaterialSwings(store.getState(), craftRecipe, calc, mockTrend);
  assert.equal(swing.alerts.some((a) => a.itemId === 'bairanxian'), false, '固定价/商店材料不得触发交易行异动预警');
  assert.equal(swing.surges.length, 1);
  assert.equal(swing.drops.length, 1);
  assert.equal(swing.surges[0].itemId, mSurge.item);
  assert.ok(Math.abs(swing.surges[0].changePct - 20) < 1e-6);
  assert.ok(Math.abs(swing.surges[0].costDelta - 20 * mSurge.qty) < 1e-6);
  assert.equal(swing.drops[0].itemId, mDrop.item);
  assert.ok(Math.abs(swing.drops[0].changePct - (-20)) < 1e-6);
  assert.ok(Math.abs(swing.profitImpact - (-swing.totalCostDelta)) < 1e-6);

  const recipePageSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/pages/recipe/index.jsx'), 'utf8');
  assert.ok(recipePageSrc.includes('getSkillTimePolicy'), 'recipe/index.jsx 应展示分技艺黄金挂单时段');
  assert.ok(recipePageSrc.includes('analyzeRecipeMaterialSwings'), 'recipe/index.jsx 应展示原料 24h 异动预警');

  store.flushPersist();
  console.log('✓ FEAT-03: per-skill golden listing hours (TIME_POLICY) & 24h material swing alerts');
}

// =========================================================================
// 4. FEAT-04：动态可落地评级解锁 + Canvas 2D 海报 + 轻量诊断报告与反馈入口
// =========================================================================
{
  const h = createHarness();
  const store = h.load('store.js');
  const engine = h.load('shared/engine.js');
  const land = h.load('shared/landability.js');
  const diag = h.load('shared/diagnostics.js');
  const SID = 's_mengjiangnan';
  store.actions.setServer(SID);

  // 找一个在当前服静态评级为 C 的制造配方
  const staticCRecipe = store.getState().recipes.find((r) => r.kind === 'craft' && land.gradeOf(r, SID).grade === 'C');
  assert.ok(staticCRecipe, '目录中应存在静态评级为 C 的制造配方');

  // 2 参调用保持纯静态行为，向后兼容
  assert.equal(land.gradeOf(staticCRecipe, SID).grade, 'C');
  // 传缺价/空盘/亏损 calc 时保持 C
  assert.equal(land.gradeOf(staticCRecipe, SID, { missing: true, emptyBook: false, profit: 500 }).grade, 'C');
  assert.equal(land.gradeOf(staticCRecipe, SID, { missing: false, emptyBook: true, profit: 500 }).grade, 'C');
  assert.equal(land.gradeOf(staticCRecipe, SID, { missing: false, emptyBook: false, profit: -10 }).grade, 'C');
  // 传完整、非空盘、正收益 calc 时，动态解锁为 B（已核可做）
  const unlocked = land.gradeOf(staticCRecipe, SID, { missing: false, emptyBook: false, profit: 120 });
  assert.equal(unlocked.grade, 'B');
  assert.equal(unlocked.label, '已核可做');
  assert.equal(unlocked.dynamic, true);

  // 诊断报告结构完整且不含敏感凭据字段
  const report = diag.buildDiagnosticReport(store.getState());
  assert.ok(report.text.includes('精力做什么 · 诊断信息'));
  assert.ok(report.text.includes(report.summary.serverName));
  assert.ok(!/openid|session_key|secret|token/i.test(report.text), '诊断文本不得包含敏感隐私词');

  // 源码守卫：PosterSheet、Overview/BasketBar 挂载、Settings 反馈与诊断入口
  const posterSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/components/PosterSheet.jsx'), 'utf8');
  assert.ok(posterSrc.includes("type='2d'"), 'PosterSheet 应使用 Canvas 2D');
  assert.ok(posterSrc.includes('canvasToTempFilePath'), 'PosterSheet 应导出临时图片');
  assert.ok(posterSrc.includes('saveImageToPhotosAlbum'), 'PosterSheet 应支持保存相册');
  assert.ok(posterSrc.includes("setSheetOpen('poster_sheet'"), 'PosterSheet 应接入路由隔离抽屉锁');

  const overviewSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/pages/overview/index.jsx'), 'utf8');
  assert.ok(overviewSrc.includes('PosterSheet'), 'overview/index.jsx 应挂载战报海报抽屉');
  const basketSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/components/BasketBar.jsx'), 'utf8');
  assert.ok(basketSrc.includes('PosterSheet'), 'BasketBar.jsx 应挂载采购单海报抽屉');
  const settingsSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/pages/settings/index.jsx'), 'utf8');
  assert.ok(settingsSrc.includes("openType='feedback'"), 'settings/index.jsx 应包含微信原生反馈入口');
  assert.ok(settingsSrc.includes('buildDiagnosticReport'), 'settings/index.jsx 应包含一键复制诊断信息');

  store.flushPersist();
  console.log('✓ FEAT-04: dynamic landability unlock, Canvas 2D poster sheet, diagnostic report & native feedback');
}

// =========================================================================
// 5. 构建产物主包体积守卫（若已构建 dist/weapp）
// =========================================================================
{
  const distWeapp = path.join(MINI_ROOT, 'dist/weapp');
  if (fs.existsSync(distWeapp)) {
    const walk = (dir) => {
      let total = 0;
      for (const name of fs.readdirSync(dir)) {
        const full = path.join(dir, name);
        const st = fs.statSync(full);
        total += st.isDirectory() ? walk(full) : st.size;
      }
      return total;
    };
    const totalBytes = walk(distWeapp);
    const marketBytes = fs.existsSync(path.join(distWeapp, 'market')) ? walk(path.join(distWeapp, 'market')) : 0;
    const analyticsBytes = fs.existsSync(path.join(distWeapp, 'analytics')) ? walk(path.join(distWeapp, 'analytics')) : 0;
    const mainBytes = totalBytes - marketBytes - analyticsBytes;
    assert.ok(mainBytes <= 1024 * 1024, `dist/weapp 主包应 <= 1.00 MB，实际 ${(mainBytes / 1024 / 1024).toFixed(2)} MB`);
    console.log(`✓ Bundle gate: dist/weapp main package ${(mainBytes / 1024 / 1024).toFixed(2)} MB (<= 1.00 MB)`);
  }
}

console.log('\nPASS: all Sprint 4 FEAT regressions passed');
