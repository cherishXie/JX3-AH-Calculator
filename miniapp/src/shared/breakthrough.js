/* 突破升级小程序适配：与 Web 使用同一计算模型；微信端将 326KB 数据移入 market 分包按需挂载。 */
import catalog from './catalog.json';
import createBreakthrough from './breakthrough-model';

const IS_WEAPP = process.env.TARO_ENV === 'weapp';

export const BT = { meta: {}, items: [], recipes: [], gates: {}, prices: {} };
export const SKILL_IDS = ['shennong', 'caijin', 'paoding', 'duanzao', 'fengren', 'zhiyao', 'pengren', 'zijiang'];
export const MODES = [{ key: 'low', label: '低收益比档' }, { key: 'mid', label: '中收益比档' }, { key: 'high', label: '高收益比档' }];

let cache = new WeakMap();
let activeTextModel = createBreakthrough(BT, catalog, function () { return {}; });
let loadPromise = null;
const listeners = new Set();

function applyBreakthroughData(raw) {
  const data = raw && raw.default ? raw.default : raw;
  if (!data || !Array.isArray(data.items) || !data.items.length) return false;
  Object.assign(BT, data);
  cache = new WeakMap();
  activeTextModel = createBreakthrough(BT, catalog, function () { return {}; });
  listeners.forEach(function (fn) {
    try { fn(BT); } catch (e) { /* ignore */ }
  });
  return true;
}

if (process.env.TARO_ENV !== 'weapp') {
  try {
    // 非微信端（H5 / XHS）直接同步读取
    // eslint-disable-next-line global-require
    applyBreakthroughData(require('./breakthrough.json'));
  } catch (e) { /* ignore */ }
}

export function isBreakthroughReady() {
  return !!(BT && Array.isArray(BT.items) && BT.items.length > 0);
}

export function subscribeBreakthrough(fn) {
  listeners.add(fn);
  return function () { listeners.delete(fn); };
}

export function ensureBreakthroughData() {
  if (isBreakthroughReady()) return Promise.resolve(BT);
  if (!IS_WEAPP) return Promise.resolve(BT);
  if (loadPromise) return loadPromise;
  loadPromise = new Promise(function (resolve) {
    function done(mod) {
      applyBreakthroughData(mod);
      resolve(BT);
    }
    try {
      // eslint-disable-next-line no-undef
      if (typeof __non_webpack_require__ !== 'undefined' && typeof __non_webpack_require__.async === 'function') {
        // eslint-disable-next-line no-undef
        __non_webpack_require__.async('../../breakthrough-bundled.js').then(done, function () {
          // eslint-disable-next-line no-undef
          __non_webpack_require__.async('./breakthrough-bundled.js').then(done, function () {
            // eslint-disable-next-line no-undef
            __non_webpack_require__.async('./analytics/breakthrough-bundled.js').then(done, function () { resolve(BT); });
          });
        });
        return;
      }
    } catch (e) { /* ignore */ }
    resolve(BT);
  }).then(function (res) {
    if (!isBreakthroughReady()) loadPromise = null;
    return res;
  });
  return loadPromise;
}

function model(state, serverId) {
  let models = cache.get(state);
  if (!models) { models = {}; cache.set(state, models); }
  const sid = serverId || state.serverId;
  if (!models[sid]) models[sid] = createBreakthrough(BT, catalog, function () { return Object.assign({}, state, { serverId: sid }); });
  return models[sid];
}

export function analyze(state, skillId, strategy, serverId, mode) { return model(state, serverId).analyze(skillId, strategy, mode); }
export function allSkillsSummary(state, strategy, serverId, mode) { return model(state, serverId).summary(strategy, mode); }
export function gatherOutputs(state, recipe, serverId) { return model(state, serverId).gatherOutputs(recipe, serverId); }
export function formatRange(from, to) { return activeTextModel.formatRange(from, to); }
export function itemOf(idx) { return activeTextModel.itemOf(idx); }
export function itemsText(list) { return activeTextModel.itemsText(list); }
export function matsText(list) { return activeTextModel.matsText(list); }
export function expToNext(lv, isGather) { return activeTextModel.expToNext(lv, isGather); }
export function strategyLabel(k) { return { gold: '金币优先', energy: '精力优先', effort: '省心（次数最少）' }[k] || '金最优'; }
