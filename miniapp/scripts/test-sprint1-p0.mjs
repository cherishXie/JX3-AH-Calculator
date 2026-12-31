#!/usr/bin/env node
/**
 * Sprint 1 P0 止血与核心账目纠偏回归测试：
 *   node miniapp/scripts/test-sprint1-p0.mjs
 *
 * 覆盖：
 * 1. P0-BUG-01：v2 精简备份 (<10KB)、v2/v1/Web 备份导入兼容、Textarea maxlength=-1、flushPersist()
 * 2. P0-BUG-02：40 种金币商店固定价默认写入、fixed > manual > vendor > market 优先级、
 *               setPrice 写回固定价、删除默认固定价不被 normalize 写回、代币材料不套商店价
 * 3. P0-BUG-03：7/8 级跳级精炼 EV 在保本点严格归零、stoneChances 概率守恒 (sum=1)、
 *               过期云端五行石价被 isMarketFresh 拒绝
 * 4. P0-BUG-05：配方小数均值 (2.5) 与 qtyMin/qtyMax 及掉率 chance 保留、origin 前缀不叠加、
 *               recipeEdits 跨 seedVersion 升级留存、deleteRecipe 清理 basket
 * 5. P0-PERF-01：PRICE_TTL_MS=15min、冷重启 15 分钟内免查云库、force=true 立即穿透、app.jsx 无 setInterval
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
  let setStorageCalls = 0;
  let setStorageSyncCalls = 0;
  let cloudReads = 0;
  let cloudDoc = null;

  const taroMock = {
    getStorageSync(key) {
      return storage.has(key) ? storage.get(key) : '';
    },
    setStorageSync(key, data) {
      setStorageSyncCalls += 1;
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
    cloud: {
      init() {},
      database() {
        return {
          collection() {
            return {
              doc() {
                return {
                  async get() {
                    cloudReads += 1;
                    return { data: cloudDoc };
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
    setCloudDoc: (doc) => { cloudDoc = doc; },
    metrics: () => ({ setStorageCalls, setStorageSyncCalls, cloudReads })
  };
}

// =========================================================================
// 1. P0-BUG-02：商店材料固定价与优先级回归
// =========================================================================
{
  const h = createHarness();
  const engine = h.load('shared/engine.js');
  const store = h.load('store.js');
  const basket = h.load('shared/basket.js');
  const SID = 's_jiutian';
  store.actions.setServer(SID);

  const defaults = engine.defaultFixedPrices();
  assert.equal(Object.keys(defaults).length, 40, '默认金币商店固定价应为 40 项');
  assert.ok(defaults.bairanxian && defaults.bairanxian.v > 0, '百染线应默认固定');
  assert.ok(defaults.m_m_5_10176 && defaults.m_m_5_10176.v > 0, '炼火石应默认固定');
  assert.ok(defaults.m_m_5_31995 && defaults.m_m_5_31995.v > 0, '药罐应默认固定');
  assert.equal(defaults.m_m_5_30835, undefined, '代币商店五味子不应默认固定');
  assert.equal(engine.shopPriceOf('m_m_5_30835', store.getState()), null, '代币商店不应套用金币商店价');

  // 固定价优先于本服拍卖价
  const bairanFixed = engine.fixedPriceOf(store.getState(), 'bairanxian');
  const ucFixed = engine.unitCost(store.getState(), 'bairanxian', { serverId: SID, basis: 'market' });
  assert.equal(ucFixed.source, 'fixed');
  assert.equal(ucFixed.value, bairanFixed.v);

  // 手动改价写回固定价表，不动本服行情
  const marketBefore = engine.priceOf(store.getState(), 'bairanxian', SID).v;
  assert.equal(store.actions.setPrice('bairanxian', 9.99, SID), true);
  assert.equal(engine.fixedPriceOf(store.getState(), 'bairanxian').v, 9.99);
  assert.equal(engine.priceOf(store.getState(), 'bairanxian', SID).v, marketBefore);

  // 取消固定价后回退商店价 (vendor)，手动校准价优先于商店价
  assert.equal(store.actions.toggleFixedPrice('bairanxian', false), true);
  assert.equal(engine.fixedPriceOf(store.getState(), 'bairanxian'), null);
  const ucVendor = engine.unitCost(store.getState(), 'bairanxian', { serverId: SID, basis: 'market' });
  assert.equal(ucVendor.source, 'vendor');
  assert.equal(ucVendor.vendorSource, '主城针线商');

  assert.equal(store.actions.setPrice('bairanxian', 11.25, SID), true);
  const ucManual = engine.unitCost(store.getState(), 'bairanxian', { serverId: SID, basis: 'market' });
  assert.equal(ucManual.source, 'market');
  assert.equal(ucManual.manual, true);
  assert.equal(ucManual.value, 11.25);

  // 用户删除的默认固定项不应被 normalize 重新写回
  store.actions.removeFixedPrice('m_m_5_10176');
  const reloaded = engine.normalize(JSON.parse(JSON.stringify(store.getState())));
  assert.equal(reloaded.fixedPrices.m_m_5_10176, undefined, '删除的默认固定项不应被复活');

  // 恢复默认单品与全部固定价
  store.actions.restoreItemPrice('bairanxian', SID);
  assert.ok(engine.fixedPriceOf(store.getState(), 'bairanxian').default === true);
  store.actions.resetFixedPrices();
  assert.equal(Object.keys(store.getState().fixedPrices).length, 40);

  // 备料单应标注主城商店来源
  const craftWithVendor = engine.DATA.recipes.find((r) =>
    r.kind === 'craft' && (r.materials || []).some((m) => m.item === 'bairanxian')
  );
  assert.ok(craftWithVendor, '应存在消耗百染线的配方');
  store.actions.addBasket(craftWithVendor.id, 2);
  const bSum = basket.computeBasket(store.getState());
  const bairanRow = bSum.shoppingList.find((x) => x.itemId === 'bairanxian');
  assert.ok(bairanRow && bairanRow.vendorSource === '主城针线商', '备料单应透传商店来源');
  assert.ok(basket.formatShoppingText(bSum, '九天').includes('[主城针线商]'), '导出采购文本应带商店标记');

  store.flushPersist();
  console.log('✓ P0-BUG-02: 40 gold vendor fixed prices, priority, persistence & basket vendor tags');
}

// =========================================================================
// 2. P0-BUG-01 & P0-BUG-05：精简 v2 备份、v1/Web 兼容、flushPersist、小数均值与 recipeEdits
// =========================================================================
{
  const h = createHarness();
  const engine = h.load('shared/engine.js');
  const store = h.load('store.js');

  // 修改一个含区间小数产出的内置配方（例如 qty: 2.5, qtyMin: 2, qtyMax: 3）
  const rangeRecipe = engine.DATA.recipes.find((r) =>
    (r.outputs || []).some((o) => o.qtyMin != null && o.qtyMax > o.qtyMin)
  );
  assert.ok(rangeRecipe, '目录中应存在区间产出配方');
  const rangeOut = rangeRecipe.outputs.find((o) => o.qtyMin != null && o.qtyMax > o.qtyMin);

  const editedOnce = store.actions.saveRecipe({
    id: rangeRecipe.id,
    kind: rangeRecipe.kind,
    skillId: rangeRecipe.skillId,
    name: rangeRecipe.name,
    level: rangeRecipe.level,
    tier: rangeRecipe.tier,
    energy: rangeRecipe.energy + 5,
    fee: rangeRecipe.fee || 0,
    note: '测试编辑',
    outputs: rangeRecipe.outputs.map((o) =>
      o.item === rangeOut.item
        ? { item: o.item, qty: 2.5, qtyMin: o.qtyMin, qtyMax: o.qtyMax, chance: 0.15 }
        : Object.assign({}, o)
    ),
    materials: rangeRecipe.materials || []
  });
  // 连续保存两次，origin 不得叠加前缀
  const editedTwice = store.actions.saveRecipe(editedOnce);
  assert.equal((editedTwice.origin.match(/用户编辑/g) || []).length, 1, 'origin 不得重复拼接用户编辑前缀');
  const savedOut = editedTwice.outputs.find((o) => o.item === rangeOut.item);
  assert.equal(savedOut.qty, 2.5, '小数产出 2.5 不得被四舍五入');
  assert.equal(savedOut.qtyMin, rangeOut.qtyMin, 'qtyMin 应保留');
  assert.equal(savedOut.qtyMax, rangeOut.qtyMax, 'qtyMax 应保留');
  assert.equal(savedOut.chance, 0.15, '掉率 0.15 应保留');

  // 模拟 seedVersion 升级：用户编辑的内置配方必须通过 recipeEdits 留存
  const upgraded = engine.normalize(Object.assign({}, store.buildPersistedState(store.getState()), {
    seedVersion: 'old-version-1.0'
  }));
  const survived = engine.findRecipe(upgraded, rangeRecipe.id);
  assert.equal(survived.energy, rangeRecipe.energy + 5, 'recipeEdits 应跨 seedVersion 升级留存');
  assert.equal(survived.outputs.find((o) => o.item === rangeOut.item).chance, 0.15);

  // 新增自定义配方加入备料单，删除后 basket 同步清理
  const customR = store.actions.saveRecipe({
    kind: 'craft',
    skillId: 'fengren',
    name: '自定义测试布',
    level: 10,
    tier: 1,
    energy: 20,
    fee: 0,
    outputs: [{ item: 'bairanxian', qty: 2.5, chance: 0.5 }],
    materials: [{ item: 'm_m_5_32000', qty: 3 }]
  });
  store.actions.addBasket(customR.id, 4);
  assert.equal(store.getState().basket[customR.id], 4);
  store.actions.deleteRecipe(customR.id);
  assert.equal(store.getState().basket[customR.id], undefined, 'deleteRecipe 应清理 basket 残留');

  // 再造一条保留在备份里的自定义项、自定义区服、删除的默认固定价
  const customSvId = store.actions.addServer('测试自建服', '自建');
  store.actions.setServer(customSvId);
  store.actions.setPrice('dimai', 123.45, customSvId);
  store.actions.removeFixedPrice('m_m_5_10176');
  store.actions.setStoneChance('jack_7', 7, 0.52);
  store.actions.toggleFavorite('item:dimai');

  // flushPersist 同步落盘
  const beforeSync = h.metrics().setStorageSyncCalls;
  assert.equal(store.flushPersist(), true, '待落盘时 flushPersist 应执行同步写入');
  assert.equal(h.metrics().setStorageSyncCalls, beforeSync + 1);
  assert.equal(store.flushPersist(), false, '无待落盘任务时 flushPersist 返回 false');

  // 导出 v2 精简备份：体积 < 10KB
  const v2Json = store.actions.exportJSON();
  assert.ok(v2Json.length < 10000, `v2 备份应小于 10KB，实际 ${v2Json.length} 字符`);
  const v2Obj = JSON.parse(v2Json);
  assert.equal(v2Obj.format, 2);

  // 在全新实例中导入 v2 备份
  const h2 = createHarness();
  const store2 = h2.load('store.js');
  const engine2 = h2.load('shared/engine.js');
  store2.actions.importJSON(v2Json);
  const st2 = store2.getState();
  assert.equal(st2.serverId, customSvId);
  assert.equal(engine2.priceOf(st2, 'dimai', customSvId).v, 123.45);
  assert.equal(st2.fixedPrices.m_m_5_10176, undefined, '导入后删除的默认固定价保持删除');
  assert.equal(st2.stoneChances.jack_7['7'], 0.52);
  assert.ok(st2.favorites['item:dimai']);
  assert.equal(engine2.findRecipe(st2, rangeRecipe.id).energy, rangeRecipe.energy + 5);

  // 兼容旧 v1 / Web 全量备份导入
  const v1FullPayload = JSON.stringify({
    app: 'JX3-Ledger',
    state: Object.assign({}, st2, {
      items: st2.items,
      recipes: st2.recipes,
      recipeEdits: undefined
    })
  });
  const h3 = createHarness();
  const store3 = h3.load('store.js');
  const engine3 = h3.load('shared/engine.js');
  store3.actions.importJSON(v1FullPayload);
  assert.equal(engine3.findRecipe(store3.getState(), rangeRecipe.id).energy, rangeRecipe.energy + 5);
  assert.equal(store3.getState().fixedPrices.m_m_5_10176, undefined);

  // settings/index.jsx 校验 Textarea maxlength={-1}
  const settingsSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/pages/settings/index.jsx'), 'utf8');
  assert.ok(!settingsSrc.includes('maxlength={300000}'), 'settings/index.jsx 不应再有 300000 截断限制');
  assert.ok((settingsSrc.match(/maxlength=\{-1\}/g) || []).length >= 2, 'settings/index.jsx 两个 Textarea 均应为 maxlength={-1}');

  console.log(`✓ P0-BUG-01 & P0-BUG-05: v2 backup (${v2Json.length} chars), v1/Web import, flushPersist, fractional qty & recipeEdits`);
}

// =========================================================================
// 3. P0-BUG-03：五行石 7/8 级跳级精炼 EV、保本一致、概率守恒、isMarketFresh
// =========================================================================
{
  const h = createHarness();
  const engine = h.load('shared/engine.js');
  const stones = h.load('shared/stones.js');
  const store = h.load('store.js');

  const st = store.getState();
  const sum = stones.stoneSummary(st);
  assert.ok(sum.be7 && sum.be7.breakEven && sum.be7.breakEven.valid, '应能算出 7 级跳级保本爆率');
  assert.ok(sum.be8 && sum.be8.breakEven && sum.be8.breakEven.valid, '应能算出 8 级跳级保本爆率');

  const ev7AtBe = stones.jackpotExpectedProfit(st, st.serverId, sum.be7, sum.be7.breakEven.p);
  const ev8AtBe = stones.jackpotExpectedProfit(st, st.serverId, sum.be8, sum.be8.breakEven.p);
  assert.ok(Math.abs(ev7AtBe) < 1e-6, `7 级保本点 EV 应为 0，实际 ${ev7AtBe}`);
  assert.ok(Math.abs(ev8AtBe) < 1e-6, `8 级保本点 EV 应为 0，实际 ${ev8AtBe}`);

  // setStoneChance 后，outcomes 概率和必须恒等于 1.0
  store.actions.setStoneChance('jack_7', 7, 0.48);
  const jack7 = stones.stoneRecipe(store.getState(), 'jack_7');
  const probSum = jack7.outcomes.reduce((s, o) => s + o.chance, 0);
  assert.ok(Math.abs(probSum - 1) < 1e-6, `jack_7 产出概率和应为 1.0，实际 ${probSum}`);
  assert.equal(jack7.outcomes.find((o) => o.level === 7).chance, 0.48);
  assert.ok(Math.abs(jack7.outcomes.find((o) => o.level === 6).chance - 0.52) < 1e-6);

  // 过期云端五行石价不得覆盖新包内价
  const staleState = Object.assign({}, store.getState(), {
    stoneMarketPrices: { [st.serverId]: { '6': 99999 } },
    marketMeta: {
      priceUpdatedAt: '2020-01-01T00:00:00.000Z',
      stonePriceUpdatedAt: '2020-01-01T00:00:00.000Z',
      fetchedAt: Date.now()
    }
  });
  assert.equal(engine.isMarketFresh(staleState), false);
  const p6Stale = stones.stonePrice(staleState, st.serverId, 6);
  assert.notEqual(p6Stale.v, 99999, '过期云端五行石价不应生效');
  assert.ok(stones.stonePriceUpdatedAt(staleState) >= engine.SEED_TS, '过期云端时间戳不应覆盖包内时间戳');

  console.log('✓ P0-BUG-03: stone jackpot EV=0 at break-even, outcome probability conservation & isMarketFresh guard');
}

// =========================================================================
// 4. P0-PERF-01：CloudBase 15 分钟 TTL、冷重启缓存、移除 setInterval
// =========================================================================
{
  const appSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/app.jsx'), 'utf8');
  assert.ok(!appSrc.includes('setInterval'), 'app.jsx 不得存在前台 setInterval 高频轮询');
  assert.ok(appSrc.includes('flushPersist'), 'app.jsx 应在 componentDidHide 调用 flushPersist');

  const h = createHarness();
  const cfg = h.load('shared/cloudConfig.js');
  const remote = h.load('shared/remotePrices.js');
  const store = h.load('store.js');
  assert.equal(cfg.PRICE_TTL_MS, 15 * 60 * 1000, 'PRICE_TTL_MS 应为 15 分钟');

  const futureIso = new Date(Date.now() + 60_000).toISOString();
  h.setCloudDoc({
    schema: 1,
    catalogVersion: 'test',
    priceUpdatedAt: futureIso,
    stonePriceUpdatedAt: futureIso,
    serverPrices: { s_mengjiangnan: { dimai: 88.8 } },
    stonePrices: { s_mengjiangnan: { '6': 888 } }
  });

  const first = await remote.syncRemotePrices(store.actions, false, store.getState());
  assert.equal(first.ok, true);
  assert.equal(h.metrics().cloudReads, 1, '首次同步应读取 1 次云库');

  // 模拟冷重启（保留 storage，重建模块与内存态）
  const persistedSnapshot = Object.fromEntries(h.storage.entries());
  const hCold = createHarness(persistedSnapshot);
  const remoteCold = hCold.load('shared/remotePrices.js');
  const storeCold = hCold.load('store.js');
  const second = await remoteCold.syncRemotePrices(storeCold.actions, false, storeCold.getState());
  assert.equal(second.ok, true);
  assert.equal(second.cached, true, '15 分钟内冷重启应命中持久化冷却时间');
  assert.equal(hCold.metrics().cloudReads, 0, 'TTL 内不应再查 CloudBase');

  // 手动强制刷新 (force=true) 应穿透 TTL
  hCold.setCloudDoc({
    schema: 1,
    catalogVersion: 'test',
    priceUpdatedAt: futureIso,
    stonePriceUpdatedAt: futureIso,
    serverPrices: { s_mengjiangnan: { dimai: 88.8 } },
    stonePrices: { s_mengjiangnan: { '6': 888 } }
  });
  const forced = await remoteCold.syncRemotePrices(storeCold.actions, true, storeCold.getState());
  assert.equal(forced.ok, true);
  assert.equal(hCold.metrics().cloudReads, 1, 'force=true 应立即查询 CloudBase');

  store.flushPersist();
  storeCold.flushPersist();
  console.log('✓ P0-PERF-01: 15-min TTL, persisted cold-start cooldown, manual force bypass & zero setInterval');
}

console.log('\nPASS: all Sprint 1 P0 regressions passed');
