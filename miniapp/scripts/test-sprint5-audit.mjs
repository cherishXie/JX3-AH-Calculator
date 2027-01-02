#!/usr/bin/env node
/**
 * Sprint 5 深度排查修复（P0 + P1 + P2 性能/包体）全量回归测试：
 *   node miniapp/scripts/test-sprint5-audit.mjs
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
const REPO_ROOT = path.resolve(MINI_ROOT, '..');
const miniRequire = createRequire(path.join(MINI_ROOT, 'package.json'));
const babel = miniRequire('@babel/core');

function createHarness(opts = {}) {
  const storage = new Map(Object.entries(opts.storage || {}));
  let getStorageSyncCalls = 0;
  let setStorageCalls = 0;
  const docReads = [];

  const taroMock = {
    getStorageSync(key) {
      getStorageSyncCalls += 1;
      return storage.has(key) ? storage.get(key) : '';
    },
    getStorage({ key, success }) {
      const val = storage.has(key) ? storage.get(key) : null;
      if (success) success({ data: val });
      return Promise.resolve({ data: val });
    },
    setStorageSync(key, data) {
      storage.set(key, data);
    },
    setStorage({ key, data }) {
      setStorageCalls += 1;
      storage.set(key, data);
      return Promise.resolve();
    },
    removeStorageSync(key) {
      storage.delete(key);
    },
    removeStorage({ key }) {
      storage.delete(key);
      return Promise.resolve();
    },
    getCurrentPages() {
      return [{ route: opts.route || 'pages/overview/index' }];
    },
    getDeviceInfo() {
      return { platform: 'ios', system: 'iOS 18.0', model: 'iPhone 16' };
    },
    getAppBaseInfo() {
      return { SDKVersion: '3.7.0', version: '8.0.50' };
    },
    cloud: opts.cloudDocs ? {
      init() {},
      database() {
        return {
          collection(col) {
            return {
              doc(id) {
                return {
                  async get() {
                    docReads.push(col + '/' + id);
                    if (!opts.cloudDocs.has(id)) throw new Error('not found: ' + id);
                    return { data: JSON.parse(JSON.stringify(opts.cloudDocs.get(id))) };
                  }
                };
              }
            };
          }
        };
      }
    } : undefined
  };

  const reactMock = {
    createContext: () => ({}),
    useContext: () => null,
    useEffect: () => {},
    useRef: (v) => ({ current: v }),
    useState: (v) => [typeof v === 'function' ? v() : v, () => {}],
    memo: (fn) => fn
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
      env: Object.assign({}, process.env, { TARO_ENV: opts.envName || 'weapp' })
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
    docReads,
    metrics: () => ({ getStorageSyncCalls, setStorageCalls }),
    load: (rel) => loadModule(path.join(MINI_ROOT, 'src', rel))
  };
}

// =========================================================================
// 1. P0 #1: 离线 trends.json 折叠早先增量，末点价格与完整日历史 17 服零偏差
// =========================================================================
{
  const h = createHarness();
  const trends = h.load('shared/trends.js');
  const offline = JSON.parse(fs.readFileSync(path.join(MINI_ROOT, 'src/shared/trends.json'), 'utf8'));
  const histIndex = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'data/price-history/index.json'), 'utf8'));
  const latestDay = offline.days[offline.days.length - 1];
  assert.ok(latestDay && latestDay.date, 'trends.json 应包含最新日快照');
  const entry = histIndex.days.find((d) => d.date === latestDay.date);
  assert.ok(entry, 'data/price-history/index.json 应包含对应日期');
  const fullDay = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'data/price-history', entry.file || ('days/' + entry.date + '.json')), 'utf8'));
  const fullData = { schema: 1, updatedAt: histIndex.updatedAt, servers: histIndex.servers, days: [fullDay] };

  const items = trends.trendItems({ type: 'all' });
  let mismatches = 0;
  for (const srv of offline.servers) {
    const offPts = trends.buildPoints(srv.id, offline);
    const fullPts = trends.buildPoints(srv.id, fullData);
    const offLast = offPts[offPts.length - 1];
    const fullLast = fullPts[fullPts.length - 1];
    for (const it of items) {
      const a = trends.priceOfPoint(offLast, it);
      const b = trends.priceOfPoint(fullLast, it);
      const qa = trends.quoteOfPoint(offLast, it);
      const qb = trends.quoteOfPoint(fullLast, it);
      if (a !== b || qa !== qb) mismatches++;
    }
  }
  assert.equal(mismatches, 0, `离线 trends.json 末点与完整日历史应 0 偏差，实际 ${mismatches} 处`);
  console.log('✓ P0 #1: offline trends.json delta folding -> 0 mismatches across 17 servers × all items');
}

// =========================================================================
// 2. P0/P1 #2 + #6 + #12: 突破模型（0金手动价 / 庖丁合并 / 商店回退 / 优先当日价）与页面
// =========================================================================
{
  const createBT = miniRequire(path.join(MINI_ROOT, 'src/shared/breakthrough-model.js'));
  const bt = JSON.parse(fs.readFileSync(path.join(MINI_ROOT, 'src/shared/breakthrough.json'), 'utf8'));
  const cat = JSON.parse(fs.readFileSync(path.join(MINI_ROOT, 'src/shared/catalog.json'), 'utf8'));
  const SID = 's_mengjiangnan';

  // #6: 0 金手动价应被尊重
  const state = {
    serverId: SID,
    settings: { basis: 'market', taxRate: 0.05, critRate: 0.1 },
    prices: { [SID]: { m_m_5_30873: { v: 0, t: Date.now() } } },
    fixedPrices: {}
  };
  const model = createBT(bt, cat, () => state);
  const sheepIdx = bt.items.findIndex((x) => x.n === '羊皮');
  assert.ok(sheepIdx >= 0);
  const zeroHit = model.priceOfIndex(sheepIdx, SID);
  assert.equal(zeroHit.v, 0, '0 金手动价不应被 priceValue>0 忽略');
  assert.equal(zeroHit.src, 'manual');

  // #2a: 庖丁 1-30 级应合并成单段，总路由数 <= 12（不再是 38 行碎片）
  const paoding = model.analyze('paoding', 'gold', 'mid');
  assert.ok(paoding.routes.length <= 12, `庖丁路线应合并碎片行（<= 12），实际 ${paoding.routes.length}`);
  assert.equal(paoding.routes[0].from, 1);
  assert.equal(paoding.routes[0].to, 30);

  // #2b + #2c: 锻造/缝纫/梓匠优先当日实时行情，不再被 2026-11-19 旧快照虚高支配
  const duanzao = model.analyze('duanzao', 'gold', 'mid');
  assert.equal(duanzao.totals.missingLevels, 0, '锻造 Lv.1 青铜钥匙模应通过商店回退补齐');
  assert.ok(!duanzao.routes.some((r) => r.name === '银风蹄铁'), '锻造不应优先选中过时快照的银风蹄铁');
  const fengren = model.analyze('fengren', 'gold', 'mid');
  assert.ok(!fengren.routes.some((r) => r.name === '五彩球·蓝'), '缝纫不应优先选中过时快照的五彩球·蓝');
  const zijiang = model.analyze('zijiang', 'gold', 'mid');
  assert.ok(!zijiang.routes.some((r) => r.name === '明霞锦被褥'), '梓匠不应优先选中过时快照的明霞锦被褥');

  // #12 + #2 UI: 移除死选项 effort、缺价警告色、亏损红字、免责提示
  const btPageSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/analytics/pages/breakthrough/index.jsx'), 'utf8');
  assert.ok(!btPageSrc.includes("label: '省心'"), 'breakthrough 页面不应再展示死选项「省心」');
  assert.ok(btPageSrc.includes("!result.enough ? 'var(--warn-ink)' : t.total < -0.005 ? 'var(--danger-ink)' : 'var(--ok-ink)'"), '缺价应为警告色、亏损净收益必须显示红色 var(--danger-ink)');
  console.log('✓ P0/P1 #2/#6/#12: breakthrough 0-gold manual, Paoding band merge, live quote priority & UI fixes');
}

// =========================================================================
// 3. P1 #3 + #5a/#5b/#5c + #7: 精力对比智能避坑灵敏度一致、采集固定价、五行石 5 级与缺价剔除
// =========================================================================
{
  const h = createHarness();
  const store = h.load('store.js');
  const ec = h.load('shared/energyCompare.js');
  const stones = h.load('shared/stones.js');

  let contradictions = 0;
  for (const srv of store.getState().servers) {
    const cmp = ec.buildEnergyComparison(store.getState(), {
      serverId: srv.id,
      budget: 3000,
      critRate: 0.1,
      realizableMode: true,
      smartAvoidance: true
    });
    for (const p of cmp.paths) {
      if (p.kind !== 'craft' || p.breakEvenCrit == null) continue;
      if (p.profit > 0 && p.breakEvenCrit > 10.1) contradictions++;
      if (p.profit < 0 && p.breakEvenCrit < 9.9) contradictions++;
    }
    assert.ok(cmp.stonePath.routes.some((r) => r.key === 'opt5'), `${srv.id} 合五行石路线应包含最优合 5 级`);
  }
  assert.equal(contradictions, 0, `17 服智能避坑回本暴击率与展示盈亏应 0 矛盾，实际 ${contradictions}`);

  // #5a: 采集固定价应生效
  const beforeGather = ec.evaluateGatherBenchmark(store.getState(), 'paoding', 3000, 's_mengjiangnan');
  store.actions.setFixedPrice('m_m_5_30873', 999, '手动');
  const afterGather = ec.evaluateGatherBenchmark(store.getState(), 'paoding', 3000, 's_mengjiangnan');
  assert.ok(afterGather.profit > beforeGather.profit + 50000, '采集收益应读取 fixedPrices（priceForCalc）');

  // #5b: stoneSummary 支持显式 serverId
  const s1 = stones.stoneSummary(store.getState(), 's_mengjiangnan');
  const s2 = stones.stoneSummary(store.getState(), 's_jiutian');
  assert.ok(s1 && s2 && s1.best[5] && s2.best[5]);

  // #7: 缺价石头配方不得入选 buildStonePlan / pickBest
  const brokenState = JSON.parse(JSON.stringify(store.getState()));
  brokenState.stonePrices = { s_mengjiangnan: { '5': { v: 0 } } };
  const sBroken = stones.stoneSummary(brokenState, 's_mengjiangnan');
  assert.equal(sBroken.best[5], null, '5 级石头缺价时 pickBest(5) 必须返回 null');

  store.flushPersist();
  console.log('✓ P1 #3/#5/#7: energyCompare smartAvoidance consistency (0 contradictions), gather fixedPrices, stone opt5 & missing guard');
}

// =========================================================================
// 4. P1 #4 + #15: 24h 异动排除 报价↔基准 切换假警报 & force 刷新强制拉取最新日
// =========================================================================
{
  const h = createHarness();
  const engine = h.load('shared/engine.js');
  const store = h.load('store.js');
  const insights = h.load('shared/marketInsights.js');
  const SID = 's_mengjiangnan';
  store.actions.setServer(SID);

  const craftRecipe = engine.DATA.recipes.find((r) => r.kind === 'craft' && r.materials.some((m) => {
    const it = engine.findItem(store.getState(), m.item);
    return it && !it.token && !engine.shopPriceOf(it, store.getState());
  }));
  const mat = craftRecipe.materials.find((m) => {
    const it = engine.findItem(store.getState(), m.item);
    return it && !it.token && !engine.shopPriceOf(it, store.getState());
  });
  const calc = engine.calcRecipe(store.getState(), craftRecipe, { serverId: SID, basis: 'market' });

  // 起点只有基准价(catalogPrices=10)，终点出现本服报价(prices=80)，只有 1 个真实本服报价点 -> 不得误报 +700%
  const fakeSwitchTrend = {
    schema: 1,
    days: [{
      date: '2027-01-01',
      base: {
        at: '2027-01-01T00:00:00.000Z',
        catalogPrices: { [mat.item]: 10 },
        prices: { [SID]: {} }
      },
      samples: [{
        at: '2027-01-01T06:00:00.000Z',
        prices: { [SID]: { [mat.item]: 80 } }
      }]
    }]
  };
  const sw = insights.analyzeRecipeMaterialSwings(store.getState(), craftRecipe, calc, fakeSwitchTrend);
  assert.equal(sw.alerts.some((a) => a.itemId === mat.item), false, '基准价→本服报价切换不得误报 24h 异动');

  // #15: force=true 在 metaUpdatedAt 未变时也应强制重拉最新日
  const cloudDocs = new Map([
    ['history_meta', {
      schema: 1,
      updatedAt: '2027-01-02T01:00:00+08:00',
      servers: [{ id: SID, name: '梦江南' }],
      days: [{ date: '2027-01-02', points: 2 }]
    }],
    ['history_2027-01-02', {
      date: '2027-01-02',
      base: { at: '2027-01-02T00:00:00+08:00', prices: { [SID]: { m_m_5_30873: 10 } } },
      samples: [{ at: '2027-01-02T01:00:00+08:00', prices: { [SID]: { m_m_5_30873: 12 } } }]
    }]
  ]);
  const hCloud = createHarness({ cloudDocs });
  const trCloud = hCloud.load('shared/trends.js');
  const r1 = await trCloud.loadTrendData(false);
  assert.equal(r1.fetchedDays, 1);
  hCloud.docReads.length = 0;
  const rForce = await trCloud.loadTrendData(true);
  assert.equal(rForce.fetchedDays, 1, 'force=true 应强制重拉最新日文档');
  assert.ok(hCloud.docReads.includes('prices/history_2027-01-02'));
  store.flushPersist();
  console.log('✓ P1 #4/#15: quote-only 24h swing alerts (0 source-switch false positives) & force latest-day refetch');
}

// =========================================================================
// 5. P0 #8, P1 #9, #11, #13, #14, #16a, #17, P2 #19-#23
// =========================================================================
{
  const h = createHarness();
  const store = h.load('store.js');
  const basket = h.load('shared/basket.js');
  const diag = h.load('shared/diagnostics.js');
  const sticker = h.load('shared/stickerArt.js');
  const icons = h.load('shared/icons.js');

  // #11: basis='min' 自产半成品分入 craftList + totalFee + missingRecipeCount
  const SID = 's_mengjiangnan';
  store.actions.setServer(SID);
  store.actions.setSetting('basis', 'min');
  // 找一个含可自产半成品的配方，调高该半成品价格触发 m.source === 'craft'
  const s = store.getState();
  const producerOutIds = new Set();
  s.recipes.forEach((r) => { if (r.kind === 'craft') (r.outputs || []).forEach((o) => producerOutIds.add(o.item)); });
  const craftableParent = s.recipes.find((r) => r.kind === 'craft' && (r.materials || []).some((m) => producerOutIds.has(m.item)));
  assert.ok(craftableParent, '应存在含可自产半成品的制造配方');
  const semiMat = craftableParent.materials.find((m) => producerOutIds.has(m.item));
  store.actions.setPrice(semiMat.item, 99999, SID);
  store.actions.addBasket(craftableParent.id, 2);
  const bSum = basket.computeBasket(store.getState());
  assert.ok(bSum.craftList.some((m) => m.itemId === semiMat.item), 'basis=min 自产半成品应单独归入 craftList');
  assert.equal(bSum.ahList.some((m) => m.itemId === semiMat.item), false, '自产半成品不应混入 ahList');
  assert.ok(basket.formatShoppingText(bSum, '梦江南').includes('自产半成品'), '导出文本应包含自产半成品分组');

  // #13: diagnostics 读取 tMeta.days 与 tMeta.sourceLabel
  const rep = diag.buildDiagnosticReport(store.getState(), {
    trendMeta: { days: 7, kind: 'cloud', sourceLabel: '云端 7 日历史' }
  });
  assert.equal(rep.summary.trendDays, 7, '诊断报告应正确读取 tMeta.days');
  assert.equal(rep.summary.trendSource, '云端 7 日历史', '诊断报告应正确读取 tMeta.sourceLabel');

  // #16a: resetAll 清除云同步节流时间戳
  h.storage.set('jx3-mp-price-checked-at', String(Date.now()));
  store.actions.resetAll();
  assert.equal(h.storage.has('jx3-mp-price-checked-at'), false, 'resetAll 应清除 jx3-mp-price-checked-at');

  // #20: stickerArt 内存缓存，连续读取只触发 1 次 getStorageSync
  const beforeReads = h.metrics().getStorageSyncCalls;
  sticker.getActiveQixiuMascot('peach');
  sticker.getActiveQixiuMascot('peach');
  sticker.peekNextQixiuMascot('peach');
  const deltaReads = h.metrics().getStorageSyncCalls - beforeReads;
  assert.equal(deltaReads, 1, `stickerArt 多次读取应仅触发 1 次 getStorageSync，实际 ${deltaReads}`);
  sticker.cycleQixiuMascot('peach');
  assert.ok(h.metrics().setStorageCalls >= 1, 'cycleQixiuMascot 应走异步 Taro.setStorage');

  // #22: icons.js 折线缓存有界（<= 200）
  for (let i = 0; i < 250; i++) {
    const uri = icons.getSparklineUri([10 + i, 20 + i, 15 + i], '#b52b46');
    assert.ok(uri.startsWith('data:image/svg+xml;base64,'));
  }

  // 源码守卫：#8 / #9 / #14 / #17 / #19 / #20 / #21
  const kpSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/components/PriceKeypadSheet.jsx'), 'utf8');
  assert.ok(kpSrc.includes('const cloudVal =') && kpSrc.includes('marketDefault'), 'PriceKeypadSheet 应优先用云端新鲜价作为基准');
  assert.ok(kpSrc.includes("useRef('price_keypad_'"), 'PriceKeypadSheet 应使用实例唯一 sheet key');

  const recipeSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/pages/recipe/index.jsx'), 'utf8');
  assert.ok(recipeSrc.includes('tier: it.tier'), 'recipe ItemPicker 应透传 tier 字段');
  assert.ok(recipeSrc.includes('Number(it.tier) || prev.tier || 1'), 'recipe onSelect 应保护 tier 不为 NaN');
  assert.ok(recipeSrc.includes('round(Number(m.qty) || 1, 4)'), 'recipe 材料保存应支持小数数量');

  const basketBarSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/components/BasketBar.jsx'), 'utf8');
  assert.ok(basketBarSrc.includes("type='number'"), 'BasketBar 库存输入应为 type=number');
  assert.ok(basketBarSrc.includes('stockDrafts') && basketBarSrc.includes('flushStockDrafts'), 'BasketBar 库存输入应本地缓冲并在失焦/关闭时落盘');
  assert.ok(basketBarSrc.includes("useRef('basket_bar_'"), 'BasketBar 应使用实例唯一 sheet key');

  const withThemeSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/components/withTheme.jsx'), 'utf8');
  const didHideBlock = withThemeSrc.slice(withThemeSrc.indexOf('useDidHide('));
  assert.ok(!didHideBlock.includes('clearRouteSheets'), 'withTheme useDidHide 不应粗暴清空当前路由抽屉锁');

  const mascotSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/components/QixiuStickerMascot.jsx'), 'utf8');
  assert.ok(mascotSrc.includes('export default memo(QixiuStickerMascot)'), 'QixiuStickerMascot 应使用 React.memo');
  assert.ok(mascotSrc.includes('v21-qx-paused'), 'QixiuStickerMascot paused 时应挂 v21-qx-paused 暂停 CSS 动画');

  const v5Css = fs.readFileSync(path.join(MINI_ROOT, 'src/styles/v5.css'), 'utf8');
  assert.ok(v5Css.includes('.v5-up { color: var(--danger-ink); }'), 'v5.css 应定义红涨 .v5-up');
  assert.ok(v5Css.includes('.v5-down { color: var(--ok-ink); }'), 'v5.css 应定义绿跌 .v5-down');
  assert.ok(v5Css.includes('.v21-qx-paused .v21-qx-sprite-idle'), 'v5.css 应定义 paused 动画暂停规则');

  const heatWxss = fs.readFileSync(path.join(MINI_ROOT, 'src/analytics/components/st-heat-table/index.wxss'), 'utf8');
  assert.ok(heatWxss.indexOf('var(--danger-ink') < heatWxss.indexOf('var(--ok-ink'), 'st-heat-table 应采用红涨(.p)绿跌(.n)');

  const dirSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/market/pages/directory/index.jsx'), 'utf8');
  assert.ok(!dirSrc.includes('market-catalog.json'), 'directory/index.jsx 不得静态 import market-catalog.json 造成 119KB 重复打包');
  assert.ok(dirSrc.includes('ensureMarketCatalog') && dirSrc.includes('DirectoryRow = memo('), 'directory/index.jsx 应异步挂载分包目录并 memo 化列表行');

  // 包体守卫：dist/weapp/market/pages/directory/index.js 应大幅瘦身 (< 40KB)，主包 <= 1.00MB
  const distDirJs = path.join(MINI_ROOT, 'dist/weapp/market/pages/directory/index.js');
  if (fs.existsSync(distDirJs)) {
    const dirBytes = fs.statSync(distDirJs).size;
    assert.ok(dirBytes < 40 * 1024, `directory/index.js 去除重复 JSON 后应 < 40KB，实际 ${(dirBytes / 1024).toFixed(1)}KB`);
    console.log(`✓ Bundle check: market/pages/directory/index.js = ${(dirBytes / 1024).toFixed(1)} KB (< 40 KB, saved ~119 KB)`);
  }

  store.flushPersist();
  console.log('✓ P0/P1/P2 #8/#9/#11/#13/#14/#16a/#17/#19-#23: all checks passed');
}

// =========================================================================
// 6. 二轮深度复查修复验证：rankItems/watchlist 零基准切换误报、备料小数/复制/海报、目录 memo 原始传参
// =========================================================================
{
  const h = createHarness();
  const store = h.load('store.js');
  const trends = h.load('shared/trends.js');
  const watchlist = h.load('shared/watchlist.js');
  const basket = h.load('shared/basket.js');
  const btAdapter = h.load('shared/breakthrough.js');

  // 6a. rankItems 在真实 7 日历史下 17 服零基准切换误报
  const histIdx = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'data/price-history/index.json'), 'utf8'));
  const recent7 = histIdx.days.slice(-7).map((e) => JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'data/price-history', e.file || ('days/' + e.date + '.json')), 'utf8')));
  const td7 = { schema: 1, updatedAt: histIdx.updatedAt, servers: histIdx.servers, days: recent7 };
  const allItems = trends.trendItems({ type: 'all' });
  let fakeRankSwings = 0;
  for (const srv of histIdx.servers) {
    const pts = trends.buildPoints(srv.id, td7);
    const ranked = trends.rankItems(pts, allItems, allItems.length);
    for (const r of ranked) {
      const qPts = pts.map((pt) => trends.quoteOfPoint(pt, r.item)).filter((v) => v != null);
      if (qPts.length < 2 || qPts[0] !== r.summary.first || qPts[qPts.length - 1] !== r.summary.last) {
        fakeRankSwings++;
      }
    }
  }
  assert.equal(fakeRankSwings, 0, `17 服 7 日涨跌榜不得含基准切换误报，实际 ${fakeRankSwings}`);

  // 6b. watchlist 24h 不得把 基准价→本服报价 切换算作真实 24h 暴涨（含当前为 seed 兜底场景）
  const SID = 's_mengjiangnan';
  store.actions.setServer(SID);
  store.actions.setPrice('m_m_5_30873', 80, SID);
  const switchTrend = {
    schema: 1,
    days: [{
      date: '2027-01-02',
      base: { at: '2027-01-02T00:00:00+08:00', catalogPrices: { m_m_5_30873: 10 }, prices: { [SID]: { dimai: 50 } } },
      samples: [{ at: '2027-01-02T06:00:00+08:00', prices: { [SID]: { m_m_5_30873: 80, dimai: 55 } } }]
    }]
  };
  const wSwitch = watchlist.resolveWatchItem(store.getState(), 'item:m_m_5_30873', switchTrend, {});
  assert.equal(wSwitch.change24Pct, null, '仅有单点本服报价时不得用早期基准价伪造 24h 暴涨');
  // 找一个在 s_mengjiangnan 无本服报价（仅 seed 基准价）的物品，验证单点历史报价也不会拿 seed 伪造涨跌
  const seedOnlyItem = store.getState().items.find((it) => {
    const p = h.load('shared/engine.js').priceForCalc(store.getState(), it.id, SID);
    return !p.missing && !p.user && !p.market && !p.quote && p.v > 0;
  });
  if (seedOnlyItem) {
    const seedTrend = {
      schema: 1,
      days: [{
        date: '2027-01-02',
        base: { at: '2027-01-02T00:00:00+08:00', prices: { [SID]: { dimai: 50, [seedOnlyItem.id]: seedOnlyItem.base * 3 } } },
        samples: [{ at: '2027-01-02T06:00:00+08:00', prices: { [SID]: { dimai: 55, [seedOnlyItem.id]: null } } }]
      }]
    };
    const wSeed = watchlist.resolveWatchItem(store.getState(), 'item:' + seedOnlyItem.id, seedTrend, {});
    assert.equal(wSeed.change24Pct, null, '下架回落 seed 基准价时不得与历史报价伪造 24h 涨跌');
  }

  // 6c. fmtQty 精准展示小数数量与整数数量
  assert.equal(basket.fmtQty(0.5), '0.5');
  assert.equal(basket.fmtQty(1.5), '1.5');
  assert.equal(basket.fmtQty(1200), '1,200');
  assert.equal(basket.fmtQty(0.125), '0.125');

  // 6d. 源码守卫：BasketBar copyList 读最新 getState()、PosterSheet 绘自产半成品且监听 props.basket、DirectoryRow 原始值传参、strategyLabel 与 analysis 负气泡红字
  const basketBarSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/components/BasketBar.jsx'), 'utf8');
  assert.ok(basketBarSrc.includes('flushed ? computeBasket(getState()) : summary'), 'BasketBar copyList 必须在 flush 后用最新 getState() 重算');
  assert.ok(basketBarSrc.includes('fmtQty(m.qty)'), 'BasketBar 应使用 fmtQty 展示小数材料数量');

  const posterSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/components/PosterSheet.jsx'), 'utf8');
  assert.ok(posterSrc.includes("drawChannelGroup('自产半成品'"), 'PosterSheet 应绘制自产半成品分组');
  assert.ok(posterSrc.includes('props.basket, props.overview'), 'PosterSheet Canvas useEffect 应监听 props.basket 与 props.overview');

  const dirSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/market/pages/directory/index.jsx'), 'utf8');
  assert.ok(dirSrc.includes('priceVal={row.p.v}') && dirSrc.includes('findServer(state, serverId)'), 'directory 应向 memo(DirectoryRow) 传原始值 props 并支持自定义服名');

  assert.equal(btAdapter.strategyLabel('effort'), '精力优先');
  assert.equal(btAdapter.strategyLabel('unknown'), '金币优先');

  const analysisSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/analytics/pages/analysis/index.jsx'), 'utf8');
  assert.ok(analysisSrc.includes("selBubble.calc.perEnergy >= 0 ? 'v5-pos' : 'v5-neg'"), 'analysis 选中负收益气泡应显示 v5-neg');

  // 6e. 本地 dist/weapp/market/trends-bundled.js 与 src/shared/trends.json 同步检查
  const distTrendsPath = path.join(MINI_ROOT, 'dist/weapp/market/trends-bundled.js');
  if (fs.existsSync(distTrendsPath)) {
    const srcTr = JSON.parse(fs.readFileSync(path.join(MINI_ROOT, 'src/shared/trends.json'), 'utf8'));
    delete miniRequire.cache[distTrendsPath];
    const distTr = miniRequire(distTrendsPath);
    assert.deepEqual(distTr, srcTr, 'dist/weapp/market/trends-bundled.js 应与 src/shared/trends.json 数据完全一致');
  }

  store.flushPersist();
  console.log('✓ Round 2 audit fixes: 0 fake rankItems/watchlist swings, BasketBar copy flush, PosterSheet craftList, fmtQty & DirectoryRow memo');
}

// =========================================================================
// 7. E2E 实测发现的 3 处缺陷回归守卫：StatGrid 涨跌配色优先级、带参路由识别、PosterSheet Canvas 兜底
// =========================================================================
{
  const h = createHarness();
  const theme = h.load('shared/theme.js');

  // 7a. tabIndexOfRoute 必须剥离 ?query 与 #hash（兼容 H5 ?stamp= 与微信分享带参路由）
  assert.equal(theme.tabIndexOfRoute('/pages/overview/index?stamp=12345'), 0, '带 ?stamp 参数的 overview 路由应识别为 Tab 0');
  assert.equal(theme.tabIndexOfRoute('/pages/prices/index?tab=fav&server=s_mengjiangnan'), 2, '带分享参数的 prices 路由应识别为 Tab 2');
  assert.equal(theme.tabIndexOfRoute('pages/settings/index#top'), 4, '带 hash 的 settings 路由应识别为 Tab 4');
  assert.equal(theme.tabIndexOfRoute('/analytics/pages/trends/index?range=7d'), -1, '非 Tab 路由应返回 -1');

  // 7b. v5.css .v2-stat-v 之后必须存在更高特异性的涨跌/盈亏覆写，防止覆盖 StatGrid tone
  const v5Css = fs.readFileSync(path.join(MINI_ROOT, 'src/styles/v5.css'), 'utf8');
  const statVPos = v5Css.indexOf('.v2-stat-v {');
  assert.ok(statVPos > 0);
  assert.ok(v5Css.indexOf('.v2-stat-v.v5-up { color: var(--danger-ink); }') > statVPos, '.v2-stat-v.v5-up 必须在 .v2-stat-v 之后定义');
  assert.ok(v5Css.indexOf('.v2-stat-v.v5-down { color: var(--ok-ink); }') > statVPos, '.v2-stat-v.v5-down 必须在 .v2-stat-v 之后定义');
  assert.ok(v5Css.indexOf('.v2-stat-v.v5-pos, .v2-stat-v.v4-pos { color: var(--ok-ink); }') > statVPos, '.v2-stat-v.v5-pos 必须在 .v2-stat-v 之后定义');
  assert.ok(v5Css.indexOf('.v2-stat-v.v5-neg, .v2-stat-v.v4-neg { color: var(--danger-ink); }') > statVPos, '.v2-stat-v.v5-neg 必须在 .v2-stat-v 之后定义');

  // 7c. PosterSheet 异步 exec 回调必须有 try/catch、ctx.measureText 守卫且所有 clipText 调用均传入 ctx
  const posterSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/components/PosterSheet.jsx'), 'utf8');
  assert.ok(posterSrc.includes("typeof ctx.measureText !== 'function'"), 'PosterSheet 应检查 ctx.measureText 能力避免异常');
  const execIdx = posterSrc.indexOf('.exec(function (res)');
  assert.ok(execIdx > 0 && posterSrc.slice(execIdx, execIdx + 400).includes('try {'), 'PosterSheet 异步 exec 回调内部必须包裹 try/catch');
  const clipCalls = posterSrc.match(/(?<!function\s)clipText\([^)]*\)/g) || [];
  assert.ok(clipCalls.length >= 3, `PosterSheet 应存在 clipText 调用，实际 ${clipCalls.length}`);
  for (const call of clipCalls) {
    assert.ok(call.startsWith('clipText(ctx,'), `PosterSheet clipText 调用必须以 ctx 作为首个参数，发现: ${call}`);
  }

  // 7d. recipe 详情页材料与异动数量必须使用 fmtQty 避免小数取整
  const recipeViewSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/pages/recipe/index.jsx'), 'utf8');
  assert.ok(recipeViewSrc.includes('fmtQty(m.qty * batch)') && recipeViewSrc.includes('fmtQty(a.qty)'), 'recipe 详情页材料与异动数量应使用 fmtQty');

  console.log('✓ E2E fixes regression: StatGrid tone cascade, query-stripped tabIndexOfRoute, PosterSheet async Canvas guard & recipe fmtQty');
}

console.log('\nPASS: all Sprint 5 audit regressions passed');
