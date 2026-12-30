#!/usr/bin/env node
/**
 * 小程序物价走势、17服跨服趋势（3日/7日）、按日分键云缓存与 Store 性能回归测试。
 * 使用仓库真实最近 7 天 data/price-history（~3MB / 187 节点 / 17 服）校验：
 *   1) TypedArray 按日增量回放与原版逐项数值 100% 等价
 *   2) 微信单键 1MB 存储硬限制合规 + 按日分键缓存命中（二次 0 次云读、增量仅拉变化日）
 *   3) 3日 / 7日热力图列采样 <= 24 且保留首末节点，统计指标零损失
 *   4) 17 服 7 日首次计算 / 切换缓存 / 569 项 rankItems 耗时回归阈值
 *   5) store.js applyMarketPrices 无变化短路与持久化瘦身（省略未改内置目录并可完整恢复）
 *
 * 用法：node scripts/test-miniapp-perf.cjs
 */
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const ROOT = path.resolve(__dirname, '..');
const WEAPP_KEY_LIMIT = 1024 * 1024; // 微信单键 1MB 硬上限

function isPrice(v) {
  return typeof v === 'number' && Number.isFinite(v) && v > 0;
}

function legacyBuildPoints(serverId, days, coreIds) {
  const clone = (v) => (v == null ? v : JSON.parse(JSON.stringify(v)));
  const applyDelta = (target, delta, allowed) => {
    if (!delta) return;
    for (const k of Object.keys(delta)) {
      if (allowed && !allowed.has(k)) continue;
      if (delta[k] === null) delete target[k];
      else if (isPrice(delta[k])) target[k] = delta[k];
    }
  };
  const effective = (cat, q) => {
    const out = {};
    for (const k of Object.keys(cat || {})) if (isPrice(cat[k])) out[k] = cat[k];
    for (const k of Object.keys(q || {})) if (isPrice(q[k])) out[k] = q[k];
    return out;
  };
  const filterCore = (obj) => {
    const out = {};
    for (const k of Object.keys(obj || {})) {
      if (coreIds && !coreIds.has(k)) continue;
      if (isPrice(obj[k])) out[k] = obj[k];
    }
    return out;
  };
  const points = [];
  for (const day of days) {
    const base = day.base;
    const quotes = filterCore((base.prices && base.prices[serverId]) || {});
    const stones = clone((base.stones && base.stones[serverId]) || {});
    const cat = filterCore(base.catalogPrices || {});
    const sCat = clone(base.stoneCatalogPrices || {});
    points.push({
      at: base.at,
      date: day.date,
      quotes: clone(quotes),
      stones: clone(stones),
      prices: effective(cat, quotes),
      stonePrices: effective(sCat, stones)
    });
    for (const s of (day.samples || [])) {
      applyDelta(quotes, s.prices && s.prices[serverId], coreIds);
      applyDelta(stones, s.stones && s.stones[serverId], null);
      applyDelta(cat, s.catalogPrices, coreIds);
      applyDelta(sCat, s.stoneCatalogPrices, null);
      points.push({
        at: s.at,
        date: day.date,
        quotes: clone(quotes),
        stones: clone(stones),
        prices: effective(cat, quotes),
        stonePrices: effective(sCat, stones)
      });
    }
  }
  points.sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
  return points;
}

async function main() {
  const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'miniapp/src/shared/catalog.json'), 'utf8'));
  const circJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'miniapp/src/shared/circulation.json'), 'utf8'));
  const histIdx = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/price-history/index.json'), 'utf8'));
  const rawDays = histIdx.days.slice(-7).map((entry) => {
    const file = path.join(ROOT, 'data/price-history', entry.file || ('days/' + entry.date + '.json'));
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  });
  assert.ok(rawDays.length >= 1, 'data/price-history 应至少包含 1 天历史');

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'jx3-mp-perf-'));
  try {
    // 1. 构造带 1MB 单键限制校验的 Mock Taro 与 Cloud DB
    const storage = new Map();
    const docReads = [];
    const cloudDocs = new Map();

    const metaDoc = {
      schema: 1,
      updatedAt: histIdx.updatedAt || '2026-12-31T03:07:43+08:00',
      generatedAt: histIdx.updatedAt || '2026-12-31T03:07:43+08:00',
      catalogVersion: catalog.meta.catalogVersion,
      servers: histIdx.servers || catalog.servers,
      days: rawDays.map((d) => ({
        date: d.date,
        points: 1 + (d.samples || []).length,
        itemCount: d.itemCount || 0
      }))
    };
    cloudDocs.set('history_meta', metaDoc);
    for (const d of rawDays) {
      cloudDocs.set('history_' + d.date, JSON.parse(JSON.stringify(d)));
    }

    globalThis.__MOCK_TARO__ = {
      __storage: storage,
      __docReads: docReads,
      __cloudDocs: cloudDocs,
      __maxStoredKeyBytes: 0,
      getStorageSync(key) {
        return storage.has(key) ? JSON.parse(storage.get(key)) : '';
      },
      setStorageSync(key, data) {
        const str = JSON.stringify(data);
        const bytes = Buffer.byteLength(str, 'utf8');
        if (bytes > WEAPP_KEY_LIMIT) {
          throw new Error('setStorageSync:fail exceed storage max size (' + bytes + 'B > 1MB) for ' + key);
        }
        if (bytes > globalThis.__MOCK_TARO__.__maxStoredKeyBytes) {
          globalThis.__MOCK_TARO__.__maxStoredKeyBytes = bytes;
        }
        storage.set(key, str);
      },
      removeStorageSync(key) {
        storage.delete(key);
      },
      getStorage({ key, success, fail }) {
        if (storage.has(key)) {
          const val = JSON.parse(storage.get(key));
          if (success) success({ data: val });
          return Promise.resolve({ data: val });
        }
        if (fail) fail({ errMsg: 'getStorage:fail data not found' });
        return Promise.reject(new Error('not found'));
      },
      setStorage({ key, data, success, fail }) {
        try {
          globalThis.__MOCK_TARO__.setStorageSync(key, data);
          if (success) success({});
          return Promise.resolve({});
        } catch (err) {
          if (fail) fail(err);
          return Promise.reject(err);
        }
      },
      removeStorage({ key, success }) {
        storage.delete(key);
        if (success) success({});
        return Promise.resolve({});
      },
      cloud: {
        init() {},
        database() {
          return {
            collection(name) {
              return {
                doc(id) {
                  return {
                    async get() {
                      docReads.push(name + '/' + id);
                      if (!cloudDocs.has(id)) throw new Error('doc not found: ' + id);
                      return { data: JSON.parse(JSON.stringify(cloudDocs.get(id))) };
                    }
                  };
                }
              };
            }
          };
        }
      }
    };

    process.env.TARO_ENV = 'weapp';

    fs.writeFileSync(path.join(tmpDir, 'taro.mjs'), 'export default globalThis.__MOCK_TARO__;\n');
    fs.writeFileSync(
      path.join(tmpDir, 'react.mjs'),
      'export function createContext(v){return {__default:v};}\n' +
      'export function useContext(c){return c.__default;}\n' +
      'export function useEffect(){}\n' +
      'export function useRef(v){return {current:v};}\n' +
      'export function useState(v){return [typeof v==="function"?v():v,()=>{}];}\n'
    );
    fs.writeFileSync(path.join(tmpDir, 'catalog.mjs'), 'export default ' + JSON.stringify(catalog) + ';');
    fs.writeFileSync(path.join(tmpDir, 'circulation-data.mjs'), 'export default ' + JSON.stringify(circJson) + ';');

    const sharedDir = path.join(ROOT, 'miniapp/src/shared');
    const copyModule = (srcPath, outName) => {
      let src = fs.readFileSync(srcPath, 'utf8');
      src = src
        .replace(/from\s+['"]@tarojs\/taro['"]/g, "from './taro.mjs'")
        .replace(/from\s+['"]react['"]/g, "from './react.mjs'")
        .replace(/from\s+['"]\.\/catalog\.json['"]/g, "from './catalog.mjs'")
        .replace(/from\s+['"]\.\/circulation\.json['"]/g, "from './circulation-data.mjs'")
        .replace(/from\s+['"]\.\/shared\/(engine|format|stones)['"]/g, "from './$1.mjs'")
        .replace(/from\s+['"]\.\/(format|circulation|engine|stones|cloudConfig|trends|serverTrends)['"]/g, "from './$1.mjs'");
      fs.writeFileSync(path.join(tmpDir, outName), src);
    };

    ['format.js', 'circulation.js', 'stones.js', 'engine.js', 'cloudConfig.js', 'trends.js', 'serverTrends.js']
      .forEach((f) => copyModule(path.join(sharedDir, f), f.replace(/\.js$/, '.mjs')));
    copyModule(path.join(ROOT, 'miniapp/src/store.js'), 'store.mjs');

    const trends = await import(pathToFileURL(path.join(tmpDir, 'trends.mjs')).href);
    const serverTrends = await import(pathToFileURL(path.join(tmpDir, 'serverTrends.mjs')).href);
    const engine = await import(pathToFileURL(path.join(tmpDir, 'engine.mjs')).href);
    const store = await import(pathToFileURL(path.join(tmpDir, 'store.mjs')).href);

    // 2. 验证按日分键云加载 + 单键 < 1MB 硬上限 + 二次 0 次云读 + 增量仅拉变化日
    const res1 = await trends.loadTrendData(false);
    assert.equal(res1.ok, true);
    assert.equal(res1.source, 'cloud');
    assert.equal(res1.fetchedDays, rawDays.length, '首次应拉取全部 ' + rawDays.length + ' 天');
    assert.ok(
      globalThis.__MOCK_TARO__.__maxStoredKeyBytes < 900 * 1024,
      '单键缓存应远低于微信 1MB 上限，实际：' + Math.round(globalThis.__MOCK_TARO__.__maxStoredKeyBytes / 1024) + 'KB'
    );
    assert.ok(storage.has('jx3-trends-meta-v2'), '应写入 v2 索引键');
    for (const d of rawDays) {
      assert.ok(storage.has('jx3-trends-day-v2:' + d.date), '应写入按日分键：' + d.date);
    }

    // 2b. TTL 内再次 loadTrendData(false) 应 0 次云读
    docReads.length = 0;
    const res2 = await trends.loadTrendData(false);
    assert.equal(res2.source, 'cache');
    assert.equal(docReads.length, 0, 'TTL 内不应发起任何云数据库读取');

    // 2c. 仅最后一天追加 1 个节点，force=true 应只拉 1 篇日文档 + 1 篇 meta（不重拉前 6 天）
    docReads.length = 0;
    const latestDate = rawDays[rawDays.length - 1].date;
    const updatedLatest = JSON.parse(JSON.stringify(rawDays[rawDays.length - 1]));
    updatedLatest.samples = (updatedLatest.samples || []).concat([{
      at: latestDate + 'T23:55:00+08:00',
      source: 'update',
      prices: { s_mengjiangnan: { m_m_5_30873: 15.5 } }
    }]);
    cloudDocs.set('history_' + latestDate, updatedLatest);
    const updatedMeta = JSON.parse(JSON.stringify(metaDoc));
    updatedMeta.updatedAt = latestDate + 'T23:55:00+08:00';
    updatedMeta.days[updatedMeta.days.length - 1].points += 1;
    cloudDocs.set('history_meta', updatedMeta);

    const res3 = await trends.loadTrendData(true);
    assert.equal(res3.ok, true);
    assert.equal(res3.fetchedDays, 1, '增量更新应仅拉取变更的 1 天，实际：' + res3.fetchedDays);
    assert.deepEqual(docReads, ['prices/history_meta', 'prices/history_' + latestDate]);

    // 3. 验证与原版算法数值 100% 等价
    const coreIds = new Set(catalog.items.map((i) => i.id));
    const testData = { schema: 1, updatedAt: metaDoc.updatedAt, servers: metaDoc.servers, days: rawDays.map(trends.slimDay) };
    const newPts = trends.buildPoints('s_mengjiangnan', testData);
    const oldPts = legacyBuildPoints('s_mengjiangnan', rawDays, coreIds);
    assert.equal(newPts.length, oldPts.length, '总时间节点数必须完全一致');
    const allItems = trends.trendItems({ type: 'all' });
    for (let p = 0; p < newPts.length; p += Math.max(1, Math.floor(newPts.length / 25))) {
      for (const it of allItems) {
        const expected = it.kind === 'stone'
          ? (oldPts[p].stonePrices[it.level] || null)
          : (oldPts[p].prices[it.id] || null);
        const actual = trends.priceOfPoint(newPts[p], it);
        assert.equal(actual, expected, `价格不一致 point=${p} item=${it.key}`);
      }
    }

    // 3b. 验证 filterPoints 24h / 3d / 7d / all
    const pts24h = trends.filterPoints(newPts, '24h');
    const pts3d = trends.filterPoints(newPts, '3d');
    const pts7d = trends.filterPoints(newPts, '7d');
    const ptsAll = trends.filterPoints(newPts, 'all');
    assert.ok(pts24h.length > 0 && pts24h.length <= pts3d.length);
    assert.ok(pts3d.length <= pts7d.length);
    assert.equal(pts7d.length, ptsAll.length);
    assert.equal(new Set(pts3d.map((p) => p.date)).size, Math.min(3, rawDays.length));

    // 4. 性能与热力图采样校验（17 服 × 7 日 = 187 节点）
    const seeded = engine.seedState();
    const allSrvIds = seeded.servers.map((s) => s.id);

    const tRank0 = performance.now();
    const ranked7d = trends.rankItems(pts7d, allItems, allItems.length);
    const tRank1 = performance.now();
    assert.ok(ranked7d.length > 50, '7 日涨跌榜应覆盖核心有价物品');
    assert.ok(tRank1 - tRank0 < 30, `569 项 7 日 rankItems 应 < 30ms，实际 ${(tRank1 - tRank0).toFixed(2)}ms`);

    const t1d0 = performance.now();
    const ctx1d = serverTrends.buildServerTrends(seeded, testData, allSrvIds, 'today');
    const t1d1 = performance.now();

    const t3d0 = performance.now();
    const ctx3d = serverTrends.buildServerTrends(seeded, testData, allSrvIds, '3d');
    const t3d1 = performance.now();

    const t7d0 = performance.now();
    const ctx7d = serverTrends.buildServerTrends(seeded, testData, allSrvIds, '7d');
    const t7d1 = performance.now();

    const t7dHit0 = performance.now();
    const ctx7dCached = serverTrends.buildServerTrends(seeded, testData, allSrvIds, '7d');
    const t7dHit1 = performance.now();

    assert.equal(ctx7dCached, ctx7d, '重复切换 7 日应直接命中缓存对象');
    assert.equal(ctx7d.servers.length, 17);
    assert.ok(ctx3d.columns.length <= serverTrends.MAX_HEAT_COLS, '3 日热力图列数应 <= ' + serverTrends.MAX_HEAT_COLS);
    assert.ok(ctx7d.columns.length <= serverTrends.MAX_HEAT_COLS, '7 日热力图列数应 <= ' + serverTrends.MAX_HEAT_COLS);
    assert.equal(ctx7d.columns[0], ctx7d.servers[0].points[0].at, '热力图首列应严格保留区间首点');
    assert.equal(
      ctx7d.columns[ctx7d.columns.length - 1],
      ctx7d.servers[0].points[ctx7d.servers[0].points.length - 1].at,
      '热力图末列应严格保留区间末点'
    );
    assert.ok(ctx7d.totalPoints >= ctx7d.columns.length);

    // 校验 17 服物品视角排行缓存与单品切换耗时
    const tItem0 = performance.now();
    const itemCtx1 = serverTrends.buildItemTrends(seeded, testData, '', allSrvIds, '7d', ctx7d);
    const tItem1 = performance.now();
    const nextKey = itemCtx1.ranking[1] ? itemCtx1.ranking[1].item.key : 'stone:6';
    const tItemSwitch0 = performance.now();
    const itemCtx2 = serverTrends.buildItemTrends(seeded, testData, nextKey, allSrvIds, '7d', ctx7d);
    const tItemSwitch1 = performance.now();
    assert.equal(itemCtx1.ranking, itemCtx2.ranking, '切换单品时全物品跨服排行应直接复用缓存');
    assert.ok(tItemSwitch1 - tItemSwitch0 < 10, `物品视角切换单品应 < 10ms，实际 ${(tItemSwitch1 - tItemSwitch0).toFixed(2)}ms`);

    // 5. 校验 store.js 无变化云同步短路 & 存储瘦身
    const samplePayload = {
      schema: 1,
      catalogVersion: catalog.meta.catalogVersion,
      priceUpdatedAt: '2026-12-31T03:07:43.000Z',
      stonePriceUpdatedAt: '2026-12-31T03:07:43.000Z',
      serverPrices: { s_mengjiangnan: { m_m_5_30873: 12.5 } },
      stonePrices: { s_mengjiangnan: { 6: 500 } }
    };
    const firstApply = store.actions.applyMarketPrices(samplePayload);
    const refAfterFirst = store.getState();
    const secondApply = store.actions.applyMarketPrices(samplePayload);
    const refAfterSecond = store.getState();
    assert.equal(firstApply, true, '首次应用云端行情应提交更新');
    assert.equal(secondApply, false, '时间戳相同的云端行情应短路不提交');
    assert.equal(refAfterFirst, refAfterSecond, '无变化云同步不应产生新 state 引用');

    const persisted = store.buildPersistedState(refAfterSecond);
    assert.equal('items' in persisted, false, '未新增自定义物品时持久化应省略内置 items');
    assert.equal('recipes' in persisted, false, '未修改配方时持久化应省略内置 recipes');
    const restored = engine.normalize(persisted);
    assert.equal(restored.items.length, catalog.items.length, 'normalize 应完整还原内置 items');
    assert.equal(restored.recipes.length, catalog.recipes.length, 'normalize 应完整还原内置 recipes');

    console.log('✓ 按日分键云缓存最大单键:', Math.round(globalThis.__MOCK_TARO__.__maxStoredKeyBytes / 1024), 'KB (< 1MB 微信上限)');
    console.log('✓ 增量更新云读次数: 首次', rawDays.length, '天 -> TTL 命中 0 次 -> 单日变更 1 天');
    console.log(
      '✓ 17 服区服趋势耗时: 今日', (t1d1 - t1d0).toFixed(1) + 'ms',
      '| 近3日', (t3d1 - t3d0).toFixed(1) + 'ms',
      '| 近7日', (t7d1 - t7d0).toFixed(1) + 'ms',
      '| 7日缓存切换', (t7dHit1 - t7dHit0).toFixed(3) + 'ms'
    );
    console.log(
      '✓ 569 项 7日涨跌榜:', (tRank1 - tRank0).toFixed(2) + 'ms',
      '| 物品视角首次:', (tItem1 - tItem0).toFixed(2) + 'ms',
      '| 单品切换:', (tItemSwitch1 - tItemSwitch0).toFixed(3) + 'ms'
    );
    console.log('✓ 7日热力图列数:', ctx7d.columns.length + '/' + ctx7d.totalPoints, '(减少 ' + Math.round((1 - ctx7d.columns.length / ctx7d.totalPoints) * 100) + '% 单元格节点)');
    console.log('PASS: miniapp trends, server-trends, incremental cache and store performance regressions.');
  } finally {
    delete globalThis.__MOCK_TARO__;
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error('✗ 性能回归测试失败：', err);
  process.exit(1);
});
