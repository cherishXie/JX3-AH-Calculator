/* 扩展行情目录（556 项家园/强化/消耗品等）：微信端从 market 分包按需异步挂载，0 字节增加主包体积。 */
import { isMarketFresh } from './engine';

const IS_WEAPP = process.env.TARO_ENV === 'weapp';
const IS_XHS = process.env.TARO_ENV === 'xhs';

const EMPTY = { meta: {}, tiers: [], categories: [], items: [], servers: [], serverPrices: {} };
let active = EMPTY;
let tierMap = Object.create(null);
let categoryMap = Object.create(null);
let loadPromise = null;
const listeners = new Set();
const itemIndexCache = new WeakMap();

export function findDirItem(id, cat) {
  const c = cat || active;
  if (!id || !c || !Array.isArray(c.items) || !c.items.length) return null;
  let map = itemIndexCache.get(c);
  if (!map) {
    map = Object.create(null);
    for (let i = 0; i < c.items.length; i++) {
      const it = c.items[i];
      if (it && it.id) map[String(it.id)] = it;
    }
    itemIndexCache.set(c, map);
  }
  return map[String(id)] || null;
}

function applyMarketCatalog(raw) {
  const data = raw && raw.default ? raw.default : raw;
  if (!data || !Array.isArray(data.items) || !data.items.length) return false;
  active = data;
  const nextTier = Object.create(null);
  (data.tiers || []).forEach(function (t) { nextTier[Number(t.id)] = t.name; });
  tierMap = nextTier;
  const nextCat = Object.create(null);
  (data.categories || []).forEach(function (c) { nextCat[c.id] = c.name; });
  categoryMap = nextCat;
  listeners.forEach(function (fn) {
    try { fn(active); } catch (e) { /* ignore */ }
  });
  return true;
}

if (process.env.TARO_ENV !== 'weapp' && process.env.TARO_ENV !== 'xhs') {
  try {
    // H5 / 本地测试端直接同步读取，微信端走分包异步加载，小红书端保持精简不打入主包
    // eslint-disable-next-line global-require
    applyMarketCatalog(require('../market/data/market-catalog.json'));
  } catch (e) { /* ignore */ }
}

export function isMarketCatalogReady() {
  return !!(active && Array.isArray(active.items) && active.items.length > 0);
}

export function getMarketCatalog() {
  return active;
}

export function hydrateMarketCatalog(raw) {
  return applyMarketCatalog(raw);
}

export function subscribeMarketCatalog(fn) {
  listeners.add(fn);
  return function () { listeners.delete(fn); };
}

export function ensureMarketCatalog() {
  if (isMarketCatalogReady() || IS_XHS) return Promise.resolve(active);
  if (!IS_WEAPP) return Promise.resolve(active);
  if (loadPromise) return loadPromise;
  loadPromise = new Promise(function (resolve) {
    function done(mod) {
      applyMarketCatalog(mod);
      resolve(active);
    }
    try {
      // eslint-disable-next-line no-undef
      if (typeof __non_webpack_require__ !== 'undefined' && typeof __non_webpack_require__.async === 'function') {
        // eslint-disable-next-line no-undef
        __non_webpack_require__.async('../../market/market-catalog-bundled.js').then(done, function () {
          // eslint-disable-next-line no-undef
          __non_webpack_require__.async('./market/market-catalog-bundled.js').then(done, function () {
            // eslint-disable-next-line no-undef
            __non_webpack_require__.async('../../../market/market-catalog-bundled.js').then(done, function () { resolve(active); });
          });
        });
        return;
      }
    } catch (e) { /* ignore */ }
    resolve(active);
  }).then(function (res) {
    if (!isMarketCatalogReady()) loadPromise = null;
    return res;
  });
  return loadPromise;
}

export function dirCategoryName(id, cat) {
  if (categoryMap[id]) return categoryMap[id];
  const list = (cat && cat.categories) || (active && active.categories) || [];
  const hit = list.find(function (c) { return c.id === id; });
  return hit ? hit.name : '其他';
}

export function dirTierName(id, cat) {
  const n = Number(id);
  if (tierMap[n]) return tierMap[n];
  const list = (cat && cat.tiers) || (active && active.tiers) || [];
  const hit = list.find(function (t) { return Number(t.id) === n; });
  return hit ? hit.name : (n ? n + ' 品' : '');
}

export function dirPriceOf(state, item, serverId, cat) {
  if (!item) return { v: 0, user: false, seed: true, market: false, quote: false, missing: true };
  const sid = serverId || (state && state.serverId);
  const userBucket = state && state.prices && state.prices[sid];
  const stored = userBucket && userBucket[item.id];
  if (stored && Number.isFinite(Number(stored.v)) && Number(stored.v) >= 0) {
    const v = Number(stored.v);
    return { v: v, user: true, seed: false, market: false, quote: false, missing: false };
  }
  const mBucket = state && state.marketPrices && state.marketPrices[sid];
  const mVal = mBucket && mBucket[item.id];
  if (mVal != null && Number.isFinite(Number(mVal)) && Number(mVal) > 0 && isMarketFresh(state)) {
    return { v: Number(mVal), user: false, seed: false, market: true, quote: true, missing: false };
  }
  const c = cat || active;
  const baked = c && c.serverPrices && c.serverPrices[sid] && c.serverPrices[sid][item.id];
  if (Number(baked) > 0) {
    return { v: Number(baked), user: false, seed: true, market: false, quote: true, missing: false };
  }
  if (Number(item.base) > 0) {
    return { v: Number(item.base), user: false, seed: true, market: false, quote: false, missing: false };
  }
  return { v: 0, user: false, seed: true, market: false, quote: false, missing: true };
}

export function dirMetaOf(item, serverId, cat) {
  const c = cat || active;
  const baked = c && c.serverPrices && c.serverPrices[serverId] && c.serverPrices[serverId][item.id];
  return {
    id: item.id,
    name: item.name,
    categoryName: dirCategoryName(item.category, c),
    tierName: dirTierName(item.tier, c) || (item.tier + ' 品'),
    serverId: serverId || '',
    base: Number(item.base) || 0,
    quote: Number(baked) || 0
  };
}
