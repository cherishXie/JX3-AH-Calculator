#!/usr/bin/env node
/**
 * Sprint 3 深度性能瘦身与分包架构升级回归测试：
 *   node miniapp/scripts/test-sprint3-p2.mjs
 *
 * 覆盖全部 7 项 Sprint 3 升级：
 * 1. P1-PERF-02：Stone3DCanvas 2.4s 惯性衰减 + 0 FPS 自动休眠状态机 + onTouchCancel
 * 2. P1-PERF-03：云端趋势历史构建侧预裁剪（单日 < 420KB 免分片、保留 null 墓碑、slim: 1 O(1) 短路）
 * 3. P1-PERF-04：analytics 分包拆分、preloadRule 弱网避让、无损紧凑目录加载器、主包体积 <= 1.00 MB
 * 4. P2-PERF-05：Store 按片写时复制防 useMemo 击穿 + prices/skills 列表行 React.memo 化
 * 5. P2-UI-05：uiState.openSheets 按路由隔离 + CustomTabBar CSS 平滑隐藏防闪烁
 * 6. P2-UI-06：DataNote 默认生效合规脚注 + 清理 pages/rank 与 launch-default.jpg
 * 7. P2-UX-05：官方区服防误删与恢复、Scene 1154 朋友圈单页降级、搜索清空 ×、触底加载与一键回顶
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { preSlimHistoryDay, buildHistoryDocs, SAFE_QUERY_BYTES } from './lib/history-chunks.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const MINI_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(MINI_ROOT, '..');
const miniRequire = createRequire(path.join(MINI_ROOT, 'package.json'));
const babel = miniRequire('@babel/core');

function createHarness(opts = {}) {
  const storage = new Map(Object.entries(opts.storage || {}));
  let cloudReads = 0;
  let switchTabCalls = 0;
  let toastMessages = [];
  let activeScene = opts.scene || 1001;
  let currentRoutePath = opts.route || 'pages/overview/index';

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
    getCurrentPages() {
      return [{ route: currentRoutePath }];
    },
    getEnterOptionsSync() {
      return { scene: activeScene };
    },
    getLaunchOptionsSync() {
      return { scene: activeScene };
    },
    switchTab() {
      switchTabCalls += 1;
    },
    showToast({ title }) {
      toastMessages.push(title);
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
                    throw new Error('should not query cloud in single page mode');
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
      env: Object.assign({}, process.env, { TARO_ENV: 'weapp' }, opts.env || {})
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
    setScene: (sc) => { activeScene = sc; },
    setRoute: (r) => { currentRoutePath = r; },
    metrics: () => ({ cloudReads, switchTabCalls, toastMessages })
  };
}

function walkDir(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkDir(p, out);
    else out.push(p);
  }
  return out;
}

// =========================================================================
// 1. P1-PERF-02：Stone3DCanvas 2.4s 惯性衰减与 0 FPS 自动休眠
// =========================================================================
{
  const src = fs.readFileSync(path.join(MINI_ROOT, 'src/components/Stone3DCanvas.jsx'), 'utf8');
  assert.ok(src.includes('wakeUntil'), 'Stone3DCanvas 应包含 wakeUntil 休眠计时器');
  assert.ok(src.includes('shouldSleep'), 'Stone3DCanvas 应在低角速度后自动停止 reqFrame 进入 0 FPS 休眠');
  assert.ok(src.includes('onTouchCancel={onTouchEnd}'), 'Stone3DCanvas 应绑定 onTouchCancel 防止触摸卡死');
  assert.ok(src.includes('function wake('), 'Stone3DCanvas 应通过 wake() 在触摸/切换等级/点击时瞬间唤醒');
  console.log('✓ P1-PERF-02: Stone3DCanvas 2.4s inertia decay, 0 FPS auto-sleep & onTouchCancel');
}

// =========================================================================
// 2. P1-PERF-03：云端趋势历史构建侧预裁剪（< 420KB 单篇、保留 null 墓碑、O(1) 短路）
// =========================================================================
{
  const catalog = JSON.parse(fs.readFileSync(path.join(MINI_ROOT, 'src/shared/catalog.json'), 'utf8'));
  const coreSet = new Set(catalog.items.map((x) => x.id));
  const stoneSet = new Set(catalog.stones.map((s) => String(s.level)));
  const histIdx = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'data/price-history/index.json'), 'utf8'));
  const recent7 = histIdx.days.slice(-7);
  assert.ok(recent7.length >= 1);

  for (const entry of recent7) {
    const rawText = fs.readFileSync(path.join(REPO_ROOT, 'data/price-history', entry.file || ('days/' + entry.date + '.json')), 'utf8');
    const rawDay = JSON.parse(rawText);
    const slimmed = preSlimHistoryDay(rawDay, coreSet, stoneSet);
    assert.equal(slimmed.slim, 1, '预裁剪日文档必须打标 slim: 1');
    assert.equal(slimmed.base.requested, undefined, '应剔除 requested 日志');
    assert.equal(slimmed.base.coverage, undefined, '应剔除 coverage 数组');
    const slimBytes = Buffer.byteLength(JSON.stringify(slimmed));
    assert.ok(slimBytes < Buffer.byteLength(rawText) * 0.75, `${entry.date} 预裁剪体积应缩减 > 25%`);
    const docs = buildHistoryDocs(entry.date, slimmed);
    assert.equal(docs.length, 1, `${entry.date} 预裁剪后应单篇 (< ${SAFE_QUERY_BYTES / 1024}KB) 装下，实际 ${docs.length} 篇`);
  }

  // 验证保留 samples 中的 null 下架墓碑、剔除非核心物品，且客户端 slimDay O(1) 原对象返回
  const synth = preSlimHistoryDay({
    date: '2027-01-01',
    base: {
      at: '2027-01-01T00:00:00.000Z',
      requested: ['x'],
      prices: { s_mengjiangnan: { dimai: 50, unknown_dir_item: 999, zero_item: 0 } }
    },
    samples: [{
      at: '2027-01-01T01:00:00.000Z',
      prices: { s_mengjiangnan: { dimai: null, unknown_dir_item: null } }
    }]
  }, coreSet, stoneSet);
  assert.equal(synth.base.prices.s_mengjiangnan.dimai, 50);
  assert.equal(synth.base.prices.s_mengjiangnan.unknown_dir_item, undefined);
  assert.equal(synth.samples[0].prices.s_mengjiangnan.dimai, null, '必须保留核心物品 null 下架墓碑');
  assert.equal(synth.samples[0].prices.s_mengjiangnan.unknown_dir_item, undefined);

  const h = createHarness();
  const trends = h.load('shared/trends.js');
  assert.equal(trends.slimDay(synth), synth, '客户端 slimDay 遇到 slim:1 文档应 O(1) 原引用返回');
  console.log(`✓ P1-PERF-03: pre-slimmed ${recent7.length} cloud history days to 1 doc each, null tombstones & O(1) slimDay`);
}

// =========================================================================
// 3. P1-PERF-04 & P2-UI-06：analytics 分包、无损紧凑目录、死资源清理与主包 <= 1.00 MB
// =========================================================================
{
  const loader = miniRequire(path.join(MINI_ROOT, 'scripts/loaders/compact-catalog-loader.cjs'));
  const rawCatalog = JSON.parse(fs.readFileSync(path.join(MINI_ROOT, 'src/shared/catalog.json'), 'utf8'));
  const compact = loader.encodeCompactCatalog(rawCatalog);
  const hydrated = loader.hydrateCompactCatalog(compact);
  assert.deepStrictEqual(hydrated, rawCatalog, 'compact-catalog-loader 解码结果必须与原 catalog.json 完全一致');
  const compactBytes = Buffer.byteLength(JSON.stringify(compact));
  assert.ok(compactBytes < 180 * 1024, `紧凑目录体积应 < 180KB，实际 ${(compactBytes / 1024).toFixed(1)}KB`);

  assert.equal(fs.existsSync(path.join(MINI_ROOT, 'src/pages/rank')), false, '孤立死路由 src/pages/rank 应已移除');
  assert.equal(fs.existsSync(path.join(MINI_ROOT, 'src/assets/launch-default.jpg')), false, '未引用资源 launch-default.jpg 应已清理');

  const distWeapp = path.join(MINI_ROOT, 'dist/weapp');
  const appJson = JSON.parse(fs.readFileSync(path.join(distWeapp, 'app.json'), 'utf8'));
  assert.equal(appJson.pages.length, 7, '主包应精简为 7 个高频页面');
  const subs = appJson.subPackages || appJson.subpackages || [];
  assert.equal(subs.length, 2, '应包含 market 与 analytics 两个分包');
  const marketSub = subs.find((s) => s.root === 'market');
  const analyticsSub = subs.find((s) => s.root === 'analytics');
  assert.equal(marketSub.pages.length, 1);
  assert.equal(analyticsSub.pages.length, 5);
  assert.equal(appJson.preloadRule['pages/guide/index'].network, 'wifi', 'guide 首屏预加载应仅限 wifi');
  assert.equal(appJson.preloadRule['pages/overview/index'].network, 'wifi', 'overview 预加载应仅限 wifi');

  const allFiles = walkDir(distWeapp);
  const mainBytes = allFiles
    .filter((f) => {
      const rel = path.relative(distWeapp, f).split(path.sep).join('/');
      return !rel.startsWith('market/') && !rel.startsWith('analytics/');
    })
    .reduce((sum, f) => sum + fs.statSync(f).size, 0);
  assert.ok(mainBytes <= 1024 * 1024, `主包体积必须 <= 1.00 MB，实际 ${(mainBytes / 1024 / 1024).toFixed(2)} MB (${(mainBytes / 1024).toFixed(1)} KB)`);

  console.log(`✓ P1-PERF-04 & P2-UI-06: compact catalog (${(compactBytes / 1024).toFixed(1)}KB), 7 main + 2 subpackages, main pkg = ${(mainBytes / 1024 / 1024).toFixed(2)} MB (<= 1.00 MB)`);
}

// =========================================================================
// 4. P2-PERF-05：Store 按片写时复制防 useMemo 击穿 + 列表行 React.memo
// =========================================================================
{
  const h = createHarness();
  const store = h.load('store.js');
  const s0 = store.getState();

  // 勾选备料单材料：只能变更 checkedMats 引用，绝不击穿 prices / fixedPrices / favorites / items / recipes / settings
  store.actions.toggleCheckMat('bairanxian');
  const s1 = store.getState();
  assert.notEqual(s1, s0);
  assert.notEqual(s1.checkedMats, s0.checkedMats);
  assert.equal(s1.prices, s0.prices, 'toggleCheckMat 不得克隆 prices');
  assert.equal(s1.fixedPrices, s0.fixedPrices, 'toggleCheckMat 不得克隆 fixedPrices');
  assert.equal(s1.favorites, s0.favorites, 'toggleCheckMat 不得克隆 favorites');
  assert.equal(s1.items, s0.items, 'toggleCheckMat 不得克隆 items');
  assert.equal(s1.recipes, s0.recipes, 'toggleCheckMat 不得克隆 recipes');
  assert.equal(s1.settings, s0.settings, 'toggleCheckMat 不得克隆 settings');
  assert.equal(s1.basket, s0.basket, 'toggleCheckMat 不得克隆 basket');

  // 加入备料单：只变更 basket 引用
  const craftRecipe = s1.recipes.find((r) => r.kind === 'craft');
  store.actions.addBasket(craftRecipe.id, 1);
  const s2 = store.getState();
  assert.notEqual(s2.basket, s1.basket);
  assert.equal(s2.prices, s1.prices, 'addBasket 不得克隆 prices');
  assert.equal(s2.favorites, s1.favorites, 'addBasket 不得克隆 favorites');
  assert.equal(s2.checkedMats, s1.checkedMats, 'addBasket 不得克隆 checkedMats');

  // 收藏变更：只变更 favorites 引用
  store.actions.toggleFavorite('item:dimai');
  const s3 = store.getState();
  assert.notEqual(s3.favorites, s2.favorites);
  assert.equal(s3.prices, s2.prices, 'toggleFavorite 不得克隆 prices');
  assert.equal(s3.basket, s2.basket, 'toggleFavorite 不得克隆 basket');

  const pricesSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/pages/prices/index.jsx'), 'utf8');
  const skillsSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/pages/skills/index.jsx'), 'utf8');
  assert.ok(pricesSrc.includes('const PriceItemRow = memo('), 'prices/index.jsx 应拆分 React.memo PriceItemRow');
  assert.ok(pricesSrc.includes('const WatchCardRow = memo('), 'prices/index.jsx 应拆分 React.memo WatchCardRow');
  assert.ok(!pricesSrc.includes('statsOf(state, state.serverId); }, [state])'), 'prices stats 不应直接依赖整棵 [state]');
  assert.ok(skillsSrc.includes('const SkillRecipeRow = memo('), 'skills/index.jsx 应拆分 React.memo SkillRecipeRow');
  assert.ok(skillsSrc.includes('const SkillMaterialRow = memo('), 'skills/index.jsx 应拆分 React.memo SkillMaterialRow');
  assert.ok(!skillsSrc.includes('basis: state.settings.basis });\n  }, [state])'), 'skills allRows 不应直接依赖整棵 [state]');

  store.flushPersist();
  console.log('✓ P2-PERF-05: slice copy-on-write preserves unrelated references & memoized list rows');
}

// =========================================================================
// 5. P2-UI-05：openSheets 按路由隔离 + CustomTabBar CSS 平滑隐藏
// =========================================================================
{
  const h = createHarness({ route: 'pages/prices/index' });
  const store = h.load('store.js');

  store.actions.setActiveRoute('pages/prices/index');
  store.actions.setSheetOpen('watch_detail', true, 'pages/prices/index');
  assert.equal(store.getUiState().tabBarHidden, true, '当前路由打开抽屉时应隐藏底栏');

  // 切到 overview 路由时，即使 prices 路由抽屉未正常关闭，底栏也必须立刻恢复可见
  h.setRoute('pages/overview/index');
  store.actions.setActiveRoute('pages/overview/index');
  assert.equal(store.getUiState().tabBarHidden, false, '切换到其他路由时不得受原路由抽屉状态污染');

  // 切回 prices 并调用 clearRouteSheets（模拟 useDidHide）
  store.actions.setActiveRoute('pages/prices/index');
  assert.equal(store.getUiState().tabBarHidden, true);
  store.actions.clearRouteSheets('pages/prices/index');
  assert.equal(store.getUiState().tabBarHidden, false, 'clearRouteSheets 应彻底释放该路由的底栏隐藏态');

  const ctbSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/custom-tab-bar/index.jsx'), 'utf8');
  const ctbCss = fs.readFileSync(path.join(MINI_ROOT, 'src/custom-tab-bar/index.css'), 'utf8');
  assert.ok(!ctbSrc.includes('if (snap.hidden) return null'), 'CustomTabBar 不应通过 return null 卸载重建图片');
  assert.ok(ctbSrc.includes("snap.hidden ? ' is-hidden' : ''"), 'CustomTabBar 应通过 is-hidden 样式类平滑隐藏');
  assert.ok(ctbCss.includes('.ctb-bar.is-hidden'), 'CustomTabBar CSS 应定义 .ctb-bar.is-hidden');

  console.log('✓ P2-UI-05: route-isolated openSheets & zero-flicker CSS hidden CustomTabBar');
}

// =========================================================================
// 6. P2-UI-06 & P2-UX-05：DataNote 生效、官方区服防误删、Scene 1154、搜索清空、触底分页与回顶
// =========================================================================
{
  const dataNoteSrc = fs.readFileSync(path.join(MINI_ROOT, 'src/components/DataNote.jsx'), 'utf8');
  assert.ok(dataNoteSrc.includes('props.show === false'), 'DataNote 应默认渲染（仅 show===false 时隐藏）');

  // 官方区服防误删 & 恢复
  const h = createHarness();
  const store = h.load('store.js');
  assert.equal(store.isOfficialServerId('s_mengjiangnan'), true);
  assert.equal(store.actions.removeServer('s_mengjiangnan'), false, '官方 17 服绝不允许被删除');
  const customId = store.actions.addServer('测试自建服', '自建');
  assert.ok(customId && !store.isOfficialServerId(customId));
  assert.equal(store.actions.removeServer(customId), true, '自定义服务器应允许正常移除');

  // 模拟旧版本曾误删官方服的状态，验证 restoreOfficialServers 完整恢复 17 服
  const strippedServers = store.getState().servers.filter((s) => s.id !== 's_jiutian' && s.id !== 's_changancheng');
  store.getState().servers.splice(0, store.getState().servers.length, ...strippedServers);
  assert.equal(store.getState().servers.length, 15);
  const restored = store.actions.restoreOfficialServers();
  assert.equal(restored, 2, 'restoreOfficialServers 应精准恢复缺失的 2 个官方区服');
  assert.equal(store.getState().servers.length, 17);
  store.flushPersist();

  // 朋友圈单页模式 Scene 1154 离线降级与安全切 Tab
  const h1154 = createHarness({ scene: 1154 });
  const scene = h1154.load('shared/scene.js');
  const cloudCfg = h1154.load('shared/cloudConfig.js');
  const remote = h1154.load('shared/remotePrices.js');
  const trends1154 = h1154.load('shared/trends.js');
  const store1154 = h1154.load('store.js');

  scene.resetSceneCacheForTest();
  assert.equal(scene.isSinglePageMode(), true, 'scene=1154 应识别为朋友圈单页模式');
  assert.equal(cloudCfg.isCloudConfigured(), false, 'Scene 1154 必须禁用 wx.cloud 静默降级');
  const rSync = await remote.syncRemotePrices(store1154.actions, true, store1154.getState());
  assert.equal(rSync.skipped, true);
  assert.equal(h1154.metrics().cloudReads, 0, 'Scene 1154 绝不能触发 CloudBase 请求');
  const rTrend = await trends1154.loadTrendData(true);
  assert.equal(rTrend.source, 'bundled', 'Scene 1154 趋势应降级至包内离线快照');
  assert.equal(scene.safeSwitchTab('/pages/overview/index'), false, 'Scene 1154 应拦截 switchTab');
  assert.equal(h1154.metrics().switchTabCalls, 0);
  assert.ok(h1154.metrics().toastMessages.length >= 1, 'Scene 1154 拦截切 Tab 时应提示前往小程序');

  // 5 处搜索框一键清空 & 5 大长列表 useReachBottom + BackTop
  for (const rel of [
    'src/pages/prices/index.jsx',
    'src/pages/skills/index.jsx',
    'src/components/ItemPicker.jsx',
    'src/market/pages/directory/index.jsx',
    'src/analytics/pages/server-trends/index.jsx'
  ]) {
    const src = fs.readFileSync(path.join(MINI_ROOT, rel), 'utf8');
    assert.ok(src.includes('v5-search-clear'), `${rel} 应包含搜索清空按钮 v5-search-clear`);
  }
  for (const rel of [
    'src/pages/prices/index.jsx',
    'src/pages/skills/index.jsx',
    'src/market/pages/directory/index.jsx',
    'src/analytics/pages/trends/index.jsx',
    'src/analytics/pages/analysis/index.jsx'
  ]) {
    const src = fs.readFileSync(path.join(MINI_ROOT, rel), 'utf8');
    assert.ok(src.includes('useReachBottom'), `${rel} 应接入 useReachBottom 触底分页`);
    assert.ok(src.includes('<BackTop'), `${rel} 应接入 BackTop 一键回顶`);
  }

  console.log('✓ P2-UI-06 & P2-UX-05: DataNote active, official server lock/restore, Scene 1154 fallback, 5× search clear & 5× reach-bottom/BackTop');
}

console.log('\nPASS: all Sprint 3 P2 regressions passed');
