#!/usr/bin/env node
/**
 * Sprint 2 全站数据同源与高频交互修复回归测试：
 *   node miniapp/scripts/test-sprint2-p1.mjs
 *
 * 覆盖全部 13 项 Sprint 2 修复：
 * 1. P0-BUG-04：首页 8 路采集基准与工坊采集页同源 (evaluateGatherBenchmark)
 * 2. P1-BUG-06：晋秩突破接入云端实时行情 (cloud-jx3box) + 新鲜度守卫 + 移除死代码 profitBand
 * 3. P1-BUG-07：1,117 项全目录云同步 + dir:* 切服防串价 + 分享/导入闭环
 * 4. P1-BUG-08：趋势分片原子校验、窗口内缓存防误删、失败不锁冷却、下架 null 墓碑保留
 * 5. P1-BUG-09：0 金手动价防缺价/防覆盖 + 40 项同名装备消歧与批量改价/导入
 * 6. P1-UI-01..04 & P1-UX-01..04：暗黑主题折线色、负收益符号、dir 基准解耦、防穿透、全行详情、盯盘校验、冷启动秒进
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

function createHarness(initialStorage = {}, envOverrides = {}) {
  const storage = new Map(Object.entries(initialStorage));
  const cloudDocs = new Map();
  let cloudReads = 0;

  const taroMock = {
    getStorageSync(key) {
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
    cloud: {
      init() {},
      database() {
        return {
          collection(colName) {
            return {
              doc(docId) {
                return {
                  async get() {
                    cloudReads += 1;
                    const key = `${colName}/${docId}`;
                    if (!cloudDocs.has(key)) throw new Error(`doc not found: ${key}`);
                    const val = cloudDocs.get(key);
                    if (val instanceof Error) throw val;
                    return { data: JSON.parse(JSON.stringify(val)) };
                  }
                };
              }
            };
          }
        };
      }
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
    load: (rel) => loadModule(path.join(MINI_ROOT, 'src', rel)),
    setCloudDoc: (col, docId, val) => { cloudDocs.set(`${col}/${docId}`, val); },
    clearCloudDoc: (col, docId) => { cloudDocs.delete(`${col}/${docId}`); },
    metrics: () => ({ cloudReads })
  };
}

// =========================================================================
// 1. P0-BUG-04：首页 8 路采集基准与工坊采集页同源
// =========================================================================
{
  const h = createHarness();
  const store = h.load('store.js');
  const compare = h.load('shared/energyCompare.js');
  const st = store.getState();
  const budget = 3000;
  const full = compare.buildEnergyComparison(st, { budget });

  for (const sid of ['paoding', 'shennong', 'caijin']) {
    const fromFull = full.paths.find((p) => p.id === sid);
    const fromBench = compare.evaluateGatherBenchmark(st, sid, budget);
    assert.ok(fromFull && fromBench, `${sid} 采集基准应存在`);
    assert.equal(fromBench.profit, fromFull.profit, `${sid} 收益应与首页 8 路完全一致`);
    assert.equal(fromBench.perEnergy, fromFull.perEnergy, `${sid} 每点精力收益应完全一致`);
    assert.equal(fromBench.breakdown.length, fromFull.breakdown.length);
  }

  const skillsSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/pages/skills/index.jsx'), 'utf8');
  assert.ok(skillsSrc.includes('evaluateGatherBenchmark'), 'skills/index.jsx 应使用 evaluateGatherBenchmark');
  console.log('✓ P0-BUG-04: home 8-path gather benchmark & workshop gather page share single source of truth');
}

// =========================================================================
// 2. P1-BUG-06：晋秩突破接入云端实时行情 + 新鲜度守卫 + 移除 profitBand
// =========================================================================
{
  const btSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/shared/breakthrough-model.js'), 'utf8');
  assert.ok(!btSrc.includes('profitBand'), 'breakthrough-model.js 不应保留死代码 profitBand');

  const h = createHarness();
  const createBreakthrough = h.load('shared/breakthrough-model.js');
  const btData = h.load('shared/breakthrough.json');
  const catalog = h.load('shared/catalog.json');
  const SID = 's_mengjiangnan';
  const futureIso = new Date(Date.now() + 60_000).toISOString();

  // 找一个在 catalog 与 breakthrough 共存的道具（如 地脉玄元）
  const dimai = catalog.items.find((x) => x.id === 'dimai');
  assert.ok(dimai);
  const dimaiIdx = btData.items.findIndex((x) => x.n === '地脉玄元');
  assert.ok(dimaiIdx >= 0, 'breakthrough.json 应包含地脉玄元');
  const fakeGatherRecipe = { outputs: [{ item: 'dimai', qty: 2, chance: 1 }] };

  let mockState = {
    serverId: SID,
    settings: { taxRate: 0.05, critRate: 0, outputQtyMultiplier: 1 },
    prices: {},
    fixedPrices: {},
    marketPrices: { [SID]: { dimai: 777.7 } },
    marketMeta: { priceUpdatedAt: futureIso }
  };
  const bt = (createBreakthrough.default || createBreakthrough)(btData, catalog, () => mockState);

  // 云端行情新鲜时，priceOfIndex 与 gatherOutputs 均命中 cloud-jx3box
  const cloudHit = bt.priceOfIndex(dimaiIdx, SID);
  assert.equal(cloudHit.src, 'cloud-jx3box');
  assert.equal(cloudHit.v, 777.7);
  const gatherCloud = bt.gatherOutputs(fakeGatherRecipe, SID)[0];
  assert.equal(gatherCloud.src, 'cloud-jx3box');
  assert.equal(gatherCloud.unit, 777.7);

  // 手动价优先于云端价
  mockState.prices = { [SID]: { dimai: { v: 666.6, t: Date.now() } } };
  const manualHit = bt.priceOfIndex(dimaiIdx, SID);
  assert.equal(manualHit.src, 'manual');
  assert.equal(manualHit.v, 666.6);
  assert.equal(bt.gatherOutputs(fakeGatherRecipe, SID)[0].src, 'manual');

  // 固定价优先于手动价
  mockState.fixedPrices = { dimai: { v: 555.5, updatedAt: Date.now() } };
  const fixedHit = bt.priceOfIndex(dimaiIdx, SID);
  assert.equal(fixedHit.src, 'fixed');
  assert.equal(fixedHit.v, 555.5);
  assert.equal(bt.gatherOutputs(fakeGatherRecipe, SID)[0].src, 'fixed');

  // 清除用户价并将云端时间戳设为过期：必须拒绝云端价并回退 catalog-jx3box
  mockState.fixedPrices = {};
  mockState.prices = {};
  mockState.marketMeta = { priceUpdatedAt: '2020-01-01T00:00:00.000Z' };
  const staleFallback = bt.priceOfIndex(dimaiIdx, SID);
  assert.notEqual(staleFallback.src, 'cloud-jx3box', '过期云端价不应被晋秩突破采用');
  assert.notEqual(staleFallback.v, 777.7);
  assert.notEqual(bt.gatherOutputs(fakeGatherRecipe, SID)[0].src, 'cloud-jx3box');

  console.log('✓ P1-BUG-06: breakthrough model reads fresh CloudBase prices, guards stale meta & drops profitBand');
}

// =========================================================================
// 3. P1-BUG-07：1,117 项全目录云同步 + dir:* 切服防串价 + 分享/导入闭环
// =========================================================================
{
  const remotePayloadPath = path.join(MINI_ROOT, 'dist/remote/prices.json');
  assert.ok(fs.existsSync(remotePayloadPath), 'dist/remote/prices.json 应已生成');
  const rawBytes = fs.statSync(remotePayloadPath).size;
  assert.ok(rawBytes <= 420 * 1024, `云端文档体积应 <= 420KB，实际 ${(rawBytes / 1024).toFixed(1)}KB`);
  const remotePayload = JSON.parse(fs.readFileSync(remotePayloadPath, 'utf8'));

  const coreCatalog = JSON.parse(fs.readFileSync(path.join(MINI_ROOT, 'src/shared/catalog.json'), 'utf8'));
  const marketCatalog = JSON.parse(fs.readFileSync(path.join(MINI_ROOT, 'src/market/data/market-catalog.json'), 'utf8'));
  const coreIdSet = new Set(coreCatalog.items.map((x) => x.id));
  const dirOnlyItems = marketCatalog.items.filter((x) => !coreIdSet.has(x.id));
  assert.ok(dirOnlyItems.length > 400, '应存在 400+ 扩展目录专属物品');

  // 确认远端 payload 中包含扩展目录物品报价
  let totalQuotes = 0;
  let dirQuoteHits = 0;
  let sampleDirItem = null;
  for (const [sid, map] of Object.entries(remotePayload.serverPrices || {})) {
    const keys = Object.keys(map || {});
    totalQuotes += keys.length;
    for (const k of keys) {
      if (!coreIdSet.has(k)) {
        dirQuoteHits += 1;
        if (!sampleDirItem) {
          sampleDirItem = dirOnlyItems.find((x) => x.id === k) || null;
        }
      }
    }
  }
  assert.ok(totalQuotes > 7000, `全目录 17 服总报价应 > 7000，实际 ${totalQuotes}`);
  assert.ok(dirQuoteHits > 1000, `扩展目录云端报价应 > 1000，实际 ${dirQuoteHits}`);
  assert.ok(sampleDirItem, '应找到至少一个带云端报价的扩展目录物品');

  // 模拟小程序端拉取包含 dirOnly 物品的云端文档
  const h = createHarness({}, { TARO_ENV: 'weapp' });
  const store = h.load('store.js');
  const remote = h.load('shared/remotePrices.js');
  const mcat = h.load('shared/marketCatalog.js');
  const watchlist = h.load('shared/watchlist.js');
  const share = h.load('shared/share.js');

  const futureIso = new Date(Date.now() + 60_000).toISOString();
  h.setCloudDoc('prices', 'current', {
    schema: 1,
    catalogVersion: 'test',
    priceUpdatedAt: futureIso,
    stonePriceUpdatedAt: futureIso,
    serverPrices: {
      s_mengjiangnan: { dimai: 99, [sampleDirItem.id]: 1234.5 },
      s_jiutian: { dimai: 88, [sampleDirItem.id]: 567.8 }
    },
    stonePrices: { s_mengjiangnan: { '6': 800 }, s_jiutian: { '6': 810 } }
  });
  const syncRes = await remote.syncRemotePrices(store.actions, true, store.getState());
  assert.equal(syncRes.ok, true);
  assert.equal(store.getState().marketPrices.s_mengjiangnan[sampleDirItem.id], 1234.5, 'remotePrices 应保留 dir 物品云端价');

  // 未加载分包目录时：切服后不得把旧区服 meta.quote 串用到新区服
  store.actions.setServer('s_mengjiangnan');
  const dirKey = 'dir:' + sampleDirItem.id;
  store.actions.toggleFavorite(dirKey, {
    id: sampleDirItem.id,
    name: sampleDirItem.name,
    categoryName: '扩展',
    tierName: '测试',
    serverId: 's_mengjiangnan',
    quote: 9999,
    base: 100
  });
  // 切到 s_jiutian：有云端价应取 567.8
  store.actions.setServer('s_jiutian');
  const resolvedJiutian = watchlist.resolveWatchItem(store.getState(), dirKey, null, null);
  assert.equal(resolvedJiutian.price.v, 567.8, '切服后 dir:* 应命中目标区服云端价');
  // 切到无云端报价的第三个有效区服：绝不能串用 s_mengjiangnan 的 9999，只能退回 base=100
  const thirdServer = coreCatalog.servers.find((s) => s.id !== 's_mengjiangnan' && s.id !== 's_jiutian');
  assert.ok(thirdServer, '目录中应至少有 3 个区服');
  store.actions.setServer(thirdServer.id);
  const resolvedThird = watchlist.resolveWatchItem(store.getState(), dirKey, null, null);
  assert.notEqual(resolvedThird.price.v, 9999, '切服后绝不能串用旧区服 meta.quote');
  assert.equal(resolvedThird.price.v, 100, '无目标区服报价且分包未挂载时应安全回退 base');

  // 挂载分包目录后，dirPriceOf 走云端价 > 包内价
  mcat.hydrateMarketCatalog(marketCatalog);
  store.actions.setServer('s_mengjiangnan');
  const dpCloud = mcat.dirPriceOf(store.getState(), sampleDirItem, 's_mengjiangnan');
  assert.equal(dpCloud.v, 1234.5);
  assert.equal(dpCloud.market, true);

  // 分享编码/解析 + importFavorites 支持 dir:*
  store.actions.toggleFavorite('item:dimai');
  store.actions.toggleFavorite('stone:6');
  const encoded = share.encodeSharedWatchlist(store.getState());
  assert.ok(encoded.includes(dirKey), 'encodeSharedWatchlist 应保留 dir:*');
  const parsed = share.parseSharedWatchlist(encoded, store.getState());
  assert.ok(parsed.keys.includes(dirKey), 'parseSharedWatchlist 应解析 dir:*');

  const hImport = createHarness();
  const storeImport = hImport.load('store.js');
  const added = storeImport.actions.importFavorites(parsed.keys, 'replace');
  assert.ok(added >= 3);
  assert.ok(storeImport.getState().favorites[dirKey], 'importFavorites 应成功写入 dir:* 收藏');

  const dirPageSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/market/pages/directory/index.jsx'), 'utf8');
  assert.ok(dirPageSrc.includes('dirPriceOf'), 'directory/index.jsx 应使用 dirPriceOf');
  assert.ok(dirPageSrc.includes('state.marketPrices'), 'directory/index.jsx 应监听 state.marketPrices');

  store.flushPersist();
  storeImport.flushPersist();
  console.log(`✓ P1-BUG-07: 1,117-item cloud payload (${(rawBytes / 1024).toFixed(1)}KB, ${totalQuotes} quotes), dir:* server isolation & share round-trip`);
}

// =========================================================================
// 4. P1-BUG-08：趋势分片原子校验、缓存窗口防误删、失败不锁冷却、下架 null 墓碑
// =========================================================================
{
  const h = createHarness({}, { TARO_ENV: 'weapp' });
  const trends = h.load('shared/trends.js');

  const day1 = {
    date: '2026-12-31',
    base: { at: '2026-12-31T00:00:00.000Z', source: 'seed', prices: { s_mengjiangnan: { dimai: 50 } } },
    chunks: 0,
    samples: [{ at: '2026-12-31T01:00:00.000Z', prices: { s_mengjiangnan: { dimai: 55 } } }]
  };
  const day2HeadBroken = {
    date: '2027-01-01',
    base: { at: '2027-01-01T00:00:00.000Z', source: 'seed', prices: { s_mengjiangnan: { dimai: 60 } } },
    chunks: 2,
    sampleCount: 2
  };
  const day2Chunk1Only = {
    samples: [{ at: '2027-01-01T02:00:00.000Z', prices: { s_mengjiangnan: { dimai: 80 } } }]
  };

  h.setCloudDoc('prices', 'history_meta', {
    schema: 1,
    updatedAt: '2027-01-01T02:00:00.000Z',
    days: [
      { date: '2026-12-31', points: 2 },
      { date: '2027-01-01', points: 3 }
    ]
  });
  h.setCloudDoc('prices', 'history_2026-12-31', day1);
  h.setCloudDoc('prices', 'history_2027-01-01', day2HeadBroken);
  // 故意让 _s0 缺失（404），仅 _s1 存在
  h.setCloudDoc('prices', 'history_2027-01-01_s1', day2Chunk1Only);

  const r1 = await trends.loadTrendData(true);
  assert.equal(r1.ok, true);
  assert.equal(r1.partial, true, '缺失 _s0 分片时应标记 partial=true');
  assert.deepEqual(r1.data.days.map((d) => d.date), ['2026-12-31'], '残缺分片日不得写入趋势数据');

  // 因为上一次存在 partial failure，fetchedAt 未被锁定，紧接着的非强制 loadTrendData(false) 必须立刻重试
  h.setCloudDoc('prices', 'history_2027-01-01_s0', {
    samples: [{ at: '2027-01-01T01:00:00.000Z', prices: { s_mengjiangnan: { dimai: 70 } } }]
  });
  const r2 = await trends.loadTrendData(false);
  assert.equal(r2.ok, true);
  assert.equal(r2.partial, false, '补齐分片后应全量成功');
  assert.deepEqual(r2.data.days.map((d) => d.date), ['2026-12-31', '2027-01-01']);

  // 现在模拟窗口内已缓存的 2027-01-01 再次更新时发生 sampleCount 不匹配错误：旧缓存必须被保留而非删掉
  h.setCloudDoc('prices', 'history_meta', {
    schema: 1,
    updatedAt: '2027-01-01T03:00:00.000Z',
    days: [
      { date: '2026-12-31', points: 2 },
      { date: '2027-01-01', points: 4 }
    ]
  });
  h.setCloudDoc('prices', 'history_2027-01-01', {
    date: '2027-01-01',
    base: { at: '2027-01-01T00:00:00.000Z', source: 'seed', prices: { s_mengjiangnan: { dimai: 60 } } },
    chunks: 2,
    sampleCount: 3 // 但 _s0 + _s1 实际只有 2 条 -> 必须拒绝
  });
  const r3 = await trends.loadTrendData(true);
  assert.equal(r3.partial, true, 'sampleCount 不匹配时必须拒绝残缺日');
  assert.ok(h.storage.has('jx3-trends-day-v2:2027-01-01'), '窗口内已缓存的旧日文档不得因本次刷新失败被删除');
  assert.deepEqual(r3.data.days.map((d) => d.date), ['2026-12-31', '2027-01-01'], '应继续保留窗口内旧日数据');

  // 源码守卫：null 墓碑保留、chunk-first 上传、Workflow 告警、>24h 滞后徽章
  const buildTrendsSrc = fs.readFileSync(path.join(MINI_ROOT, 'scripts/build-trends.mjs'), 'utf8');
  assert.ok(buildTrendsSrc.includes('allowNull && raw === null'), 'build-trends.mjs 应保留 null 下架墓碑');
  const syncHistSrc = fs.readFileSync(path.join(MINI_ROOT, 'scripts/sync-cloudbase-history.mjs'), 'utf8');
  assert.ok(syncHistSrc.includes('docs.slice(1).concat([docs[0]])'), 'sync-cloudbase-history.mjs 应先传分片再传主文档');
  assert.ok(syncHistSrc.includes('removeQueryOf'), 'sync-cloudbase-history.mjs 应清理过期历史云文档');
  const wfSrc = fs.readFileSync(path.join(REPO_ROOT, '.github/workflows/update-jx3-prices.yml'), 'utf8');
  assert.ok(wfSrc.includes('::warning::'), 'update-jx3-prices.yml 应对 CloudBase 同步失败输出 warning');
  const pricesSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/pages/prices/index.jsx'), 'utf8');
  assert.ok(pricesSrc.includes('isStaleOver24h'), 'prices/index.jsx 应展示 >24h 滞后警示');

  console.log('✓ P1-BUG-08: atomic trend chunk validation, safe window cache retention, retryable failure & delisting tombstones');
}

// =========================================================================
// 5. P1-BUG-09：0 金手动价防缺价/防覆盖 + 40 项同名装备消歧与批量改价/导入
// =========================================================================
{
  const h = createHarness();
  const engine = h.load('shared/engine.js');
  const store = h.load('store.js');
  const mcat = h.load('shared/marketCatalog.js');
  const marketCatalog = JSON.parse(fs.readFileSync(path.join(MINI_ROOT, 'src/market/data/market-catalog.json'), 'utf8'));
  mcat.hydrateMarketCatalog(marketCatalog);
  const SID = 's_mengjiangnan';
  store.actions.setServer(SID);

  // 0 金手动价测试（核心物品）
  assert.equal(store.actions.setPrice('dimai', 0, SID), true);
  const ucMarket = engine.unitCost(store.getState(), 'dimai', { serverId: SID, basis: 'market' });
  assert.equal(ucMarket.value, 0, '0 金手动价在 market 口径下应为 0');
  assert.equal(ucMarket.missing, false, '0 金手动价不得被判为缺价');
  assert.equal(ucMarket.manual, true);

  const ucMin = engine.unitCost(store.getState(), 'dimai', { serverId: SID, basis: 'min' });
  assert.equal(ucMin.value, 0, '0 金手动价在 min 口径下也不得被自制成本覆盖');
  assert.equal(ucMin.missing, false);

  // 0 金手动价测试（扩展目录物品）
  const dirSample = marketCatalog.items[0];
  store.actions.setPrice(dirSample.id, 0, SID);
  const dpZero = mcat.dirPriceOf(store.getState(), dirSample, SID);
  assert.equal(dpZero.v, 0);
  assert.equal(dpZero.user, true);
  assert.equal(dpZero.missing, false);

  // 40 项同名装备（无观鞋·内·荒 等 4 组 × 10）
  const dupItems = store.getState().items.filter((x) => x.name === '无观鞋·内·荒');
  assert.equal(dupItems.length, 10, '目录中应有 10 个同名「无观鞋·内·荒」');
  const sibIds = engine.sameNameItemIds(store.getState(), dupItems[0].id);
  assert.equal(sibIds.length, 10, 'sameNameItemIds 应返回全部 10 个同名 ID');
  const disTag = engine.itemDisambigTag(store.getState(), dupItems[0].id);
  assert.ok(disTag && disTag.length > 0, `itemDisambigTag 应生成来源消歧标签，实际: ${disTag}`);

  // 同名同步批量改价
  const updatedOk = store.actions.setSameNamePrices(dupItems[0].id, 777.5, SID);
  assert.equal(updatedOk, true);
  for (const id of sibIds) {
    assert.equal(engine.priceOf(store.getState(), id, SID).v, 777.5);
  }

  // 文本导入应同步写入全部 10 个同名变体
  const imp = store.actions.importPrices('无观鞋·内·荒 888', SID);
  assert.equal(imp.applied, 1, 'importPrices 应成功解析该行');
  for (const id of sibIds) {
    assert.equal(engine.priceOf(store.getState(), id, SID).v, 888);
  }

  store.flushPersist();
  console.log('✓ P1-BUG-09: 0-gold manual pricing (core & dir) + 40 duplicate-named item disambiguation & batch sync');
}

// =========================================================================
// 6. P1-UI-01..04 & P1-UX-01..04：暗黑主题折线、负收益符号、dir 解耦、防穿透、全行详情、盯盘校验、冷启动
// =========================================================================
{
  const h = createHarness();
  const store = h.load('store.js');
  const watchlist = h.load('shared/watchlist.js');
  const themeMod = h.load('shared/theme.js');
  const inkTheme = themeMod.getThemeMeta('ink');
  const basket = h.load('shared/basket.js');
  const share = h.load('shared/share.js');
  const guideCfg = h.load('shared/guideConfig.js');
  const mcat = h.load('shared/marketCatalog.js');
  const marketCatalog = JSON.parse(fs.readFileSync(path.join(MINI_ROOT, 'src/market/data/market-catalog.json'), 'utf8'));
  mcat.hydrateMarketCatalog(marketCatalog);

  const SID = 's_mengjiangnan';
  store.actions.setServer(SID);

  // P1-UI-02: 暗黑主题（玄墨鎏金 ink）下跌折线必须使用 themeMeta.down (#37e0a8) 而非硬编码深绿 #12664e
  assert.equal(inkTheme.down, '#37e0a8');
  const downTrend = {
    schema: 1,
    days: [{
      date: '2027-01-01',
      base: { at: '2027-01-01T00:00:00.000Z', prices: { [SID]: { dimai: 200 } } },
      samples: [
        { at: '2027-01-01T01:00:00.000Z', prices: { [SID]: { dimai: 180 } } },
        { at: '2027-01-01T02:00:00.000Z', prices: { [SID]: { dimai: 150 } } }
      ]
    }]
  };
  store.actions.setPrice('dimai', 150, SID);
  const wInk = watchlist.resolveWatchItem(store.getState(), 'item:dimai', downTrend, inkTheme);
  assert.ok(wInk.change24Pct < 0, '测试序列应为下跌');
  const sparkSvg = Buffer.from(String(wInk.sparkUri).split(',')[1] || '', 'base64').toString('utf8');
  assert.ok(sparkSvg.includes('#37e0a8'), '玄墨鎏金下跌折线应使用高对比度 #37e0a8');
  assert.ok(!sparkSvg.includes('#12664e'), '玄墨鎏金下跌折线不应回退深绿 #12664e');

  // P1-UI-03: 负收益备料单文本与分享标题不得出现 "+-"
  const craftRecipe = store.getState().recipes.find((r) => r.kind === 'craft' && (r.materials || []).length > 0 && (r.outputs || []).length > 0);
  assert.ok(craftRecipe);
  store.actions.setPrice(craftRecipe.materials[0].item, 99999, SID);
  store.actions.setPrice(craftRecipe.outputs[0].item, 1, SID);
  store.actions.addBasket(craftRecipe.id, 1);
  const bSum = basket.computeBasket(store.getState());
  assert.ok(bSum.totalProfit < 0, '测试备料单应为负收益');
  const txt = basket.formatShoppingText(bSum, '梦江南');
  assert.ok(!txt.includes('+-'), `formatShoppingText 不得出现 "+-"，实际:\n${txt}`);
  const sharePayload = share.buildBasketSharePayload(store.getState());
  assert.ok(!sharePayload.title.includes('+-'), `分享标题不得出现 "+-"，实际: ${sharePayload.title}`);

  // P1-UI-04: dir:* 手动改价后，kpTarget.base 仍保持目录参考价而非用户手动价
  const coreIdSet = new Set(store.getState().items.map((x) => x.id));
  const dirOnly = marketCatalog.items.find((x) => !coreIdSet.has(x.id) && Number(marketCatalog.serverPrices[SID]?.[x.id]) > 0);
  assert.ok(dirOnly);
  const expectedRef = Number(marketCatalog.serverPrices[SID][dirOnly.id]);
  store.actions.toggleFavorite('dir:' + dirOnly.id, mcat.dirMetaOf(dirOnly, SID));
  store.actions.setPrice(dirOnly.id, 12345, SID);
  const wDir = watchlist.resolveWatchItem(store.getState(), 'dir:' + dirOnly.id, null, inkTheme);
  assert.equal(wDir.price.v, 12345);
  assert.equal(wDir.kpTarget.base, expectedRef, 'dir:* kpTarget.base 应保持参考报价而非用户手动价');

  // 源码不变量校验：P1-UI-01、P1-UX-01..04
  const overviewSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/pages/overview/index.jsx'), 'utf8');
  const analysisSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/analytics/pages/analysis/index.jsx'), 'utf8');
  const settingsSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/pages/settings/index.jsx'), 'utf8');
  assert.ok(!overviewSrc.includes('useState(state.settings.energyBudget)'), 'overview 不应缓存脱离 store 的 energyBudget state');
  assert.ok(!analysisSrc.includes('useState(state.settings.energyBudget)'), 'analysis 不应缓存脱离 store 的 energyBudget state');
  assert.ok(settingsSrc.includes('isMarketFresh'), 'settings 应使用 isMarketFresh 判定行情时间戳');
  assert.ok(settingsSrc.includes('/pages/guide/index?replay=1'), 'settings 应提供封面重看入口');

  for (const rel of [
    'src/components/Sheet.jsx',
    'src/components/PriceKeypadSheet.jsx',
    'src/components/BasketBar.jsx',
    'src/components/WatchDetailSheet.jsx'
  ]) {
    const src = fs.readFileSync(path.join(MINI_ROOT, rel), 'utf8');
    assert.ok(src.includes('catchMove'), `${rel} 必须配置 catchMove 防止滚动穿透`);
    if (rel !== 'src/components/PriceKeypadSheet.jsx') {
      assert.ok(src.includes('ScrollView'), `${rel} 抽屉内容区应使用 ScrollView`);
    }
  }
  const canvasSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/components/Stone3DCanvas.jsx'), 'utf8');
  assert.ok(canvasSrc.includes('disableScroll'), 'Stone3DCanvas.jsx 应配置 disableScroll');

  const pricesSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/pages/prices/index.jsx'), 'utf8');
  assert.ok(pricesSrc.includes('resolveWatchItem'), 'prices/index.jsx 应通过 resolveWatchItem 支持未收藏项打开详情抽屉');

  const wdSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/components/WatchDetailSheet.jsx'), 'utf8');
  assert.ok(wdSrc.includes('低价入货线需低于高价出货线'), 'WatchDetailSheet 应校验 targetLow < targetHigh');
  assert.ok(wdSrc.includes('handleClose'), 'WatchDetailSheet 关闭时应自动落盘未失焦草稿');

  assert.ok(guideCfg.GUIDE_SEEN_KEY && guideCfg.GUIDE_VERSION, 'guideConfig 应导出 GUIDE_SEEN_KEY 与 GUIDE_VERSION');
  const guideSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/pages/guide/index.jsx'), 'utf8');
  assert.ok(guideSrc.includes('GUIDE_SEEN_KEY'), 'guide/index.jsx 应对老用户执行冷启动瞬时跳转');
  assert.ok(guideSrc.includes('replay'), 'guide/index.jsx 应支持 ?replay=1 重看');

  store.flushPersist();
  console.log('✓ P1-UI-01..04 & P1-UX-01..04: dark theme sparklines, negative signs, dir base decoupling, scroll-bleed lock & instant cold start');
}

console.log('\nPASS: all Sprint 2 P1 regressions passed');
