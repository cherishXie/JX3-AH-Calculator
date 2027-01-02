/* 全局状态：Taro storage + 订阅式 React hook（微信 / 小红书共用） */
import Taro from '@tarojs/taro';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  DATA, SCHEMA, seedState, normalize, priceOf, priceForCalc, fixedPriceOf,
  shopPriceOf, defaultFixedPrices, cleanOriginPrefix, rowsOf, statsOf, simulate,
  median, avg, filterRows, sortRows, serverSpreads, findServer, findRecipe, findItem,
  sameNameItemIds, itemDisambigTag, isOfficialServerId, clone
} from './shared/engine';
import { ensureMarketCatalog, findDirItem, dirMetaOf } from './shared/marketCatalog';
import { num, round } from './shared/format';
import { isDefaultStoneRecipe, sanitizeStoneRecipe } from './shared/stones';
import { normalizeThemeId, currentRoute } from './shared/theme';

const KEY = 'jx3-ledger-mp-v1';
const DATA_ITEMS = DATA.items;
const DATA_RECIPES = DATA.recipes;
const listeners = new Set();
const uiListeners = new Set();

export const PageActiveContext = createContext(null);

function normalizeRouteKey(route) {
  const clean = String(route || '').split('?')[0].replace(/^\/+/, '');
  return clean || 'pages/overview/index';
}

const uiState = {
  activeTabIndex: 0,
  activeRoute: 'pages/overview/index',
  openSheetsByRoute: Object.create(null),
  openSheets: Object.create(null),
  tabBarHidden: false,
  pricesSubTab: '',
  pendingWatchKey: ''
};

function emitUi() {
  const routeKey = normalizeRouteKey(uiState.activeRoute || currentRoute());
  const activeMap = (routeKey && uiState.openSheetsByRoute[routeKey]) || Object.create(null);
  uiState.openSheets = activeMap;
  uiState.tabBarHidden = Object.keys(activeMap).some(function (k) { return !!activeMap[k]; });
  uiListeners.forEach(function (fn) {
    try { fn(uiState); } catch (e) { /* ignore */ }
  });
}

export function getUiState() {
  return uiState;
}

export function subscribeUi(fn) {
  uiListeners.add(fn);
  return function () { uiListeners.delete(fn); };
}

function read() {
  try {
    const raw = Taro.getStorageSync(KEY);
    if (!raw) return normalize(seedState());
    if (typeof raw === 'string') return normalize(JSON.parse(raw));
    return normalize(raw);
  } catch (e) {
    return normalize(seedState());
  }
}

let state = read();
let persistTimer = null;

function shallowCopyBuckets(map) {
  const out = Object.assign({}, map || {});
  Object.keys(out).forEach(function (k) {
    if (out[k] && typeof out[k] === 'object') out[k] = Object.assign({}, out[k]);
  });
  return out;
}

function shallowCloneState(s) {
  return Object.assign({}, s, {
    settings: Object.assign({}, s.settings || {}),
    basket: Object.assign({}, s.basket || {}),
    checkedMats: Object.assign({}, s.checkedMats || {}),
    stockMats: Object.assign({}, s.stockMats || {}),
    favorites: shallowCopyBuckets(s.favorites),
    prices: shallowCopyBuckets(s.prices),
    fixedPrices: shallowCopyBuckets(s.fixedPrices),
    recipeEdits: shallowCopyBuckets(s.recipeEdits),
    stonePrices: shallowCopyBuckets(s.stonePrices),
    stoneChances: shallowCopyBuckets(s.stoneChances),
    stoneRecipeEdits: Object.assign({}, s.stoneRecipeEdits || {}),
    stoneCustomRecipes: Array.isArray(s.stoneCustomRecipes) ? s.stoneCustomRecipes.slice() : [],
    servers: Array.isArray(s.servers) ? s.servers.slice() : [],
    seq: Object.assign({}, s.seq || {})
  });
}

export function buildPersistedState(s) {
  if (!s || typeof s !== 'object') return s;
  const copy = Object.assign({}, s);
  const customItems = Array.isArray(s.items) ? s.items.filter(function (i) { return i && i.custom; }) : [];
  const customRecipes = Array.isArray(s.recipes) ? s.recipes.filter(function (r) { return r && r.custom; }) : [];
  if (customItems.length) copy.items = customItems;
  else delete copy.items;
  if (customRecipes.length) copy.recipes = customRecipes;
  else delete copy.recipes;
  return copy;
}

function writeStorageNow() {
  const payload = buildPersistedState(state);
  if (Taro.setStorage) {
    try {
      const res = Taro.setStorage({ key: KEY, data: payload });
      if (res && typeof res.catch === 'function') res.catch(function () {});
      return;
    } catch (e) { /* 回退同步写入 */ }
  }
  try {
    Taro.setStorageSync(KEY, payload);
  } catch (e) {
    // 小程序存储空间/权限异常时保持内存态
  }
}

export function flushPersist() {
  if (!persistTimer) return false;
  clearTimeout(persistTimer);
  persistTimer = null;
  try {
    Taro.setStorageSync(KEY, buildPersistedState(state));
  } catch (e) {
    // 小程序存储空间/权限异常时保持内存态
  }
  return true;
}

function persist() {
  clearTimeout(persistTimer);
  persistTimer = setTimeout(writeStorageNow, 320);
}

function emit() {
  listeners.forEach(function (fn) {
    try { fn(state); } catch (e) { /* ignore */ }
  });
}

function cloneSlice(s, key) {
  switch (key) {
    case 'settings':
      return Object.assign({}, s.settings || {});
    case 'basket':
      return Object.assign({}, s.basket || {});
    case 'checkedMats':
      return Object.assign({}, s.checkedMats || {});
    case 'stockMats':
      return Object.assign({}, s.stockMats || {});
    case 'favorites':
      return Object.assign({}, s.favorites || {});
    case 'prices':
      return shallowCopyBuckets(s.prices);
    case 'fixedPrices':
      return shallowCopyBuckets(s.fixedPrices);
    case 'recipeEdits':
      return shallowCopyBuckets(s.recipeEdits);
    case 'stonePrices':
      return shallowCopyBuckets(s.stonePrices);
    case 'stoneChances':
      return shallowCopyBuckets(s.stoneChances);
    case 'stoneRecipeEdits':
      return Object.assign({}, s.stoneRecipeEdits || {});
    case 'stoneCustomRecipes':
      return Array.isArray(s.stoneCustomRecipes) ? s.stoneCustomRecipes.slice() : [];
    case 'servers':
      return Array.isArray(s.servers) ? s.servers.slice() : [];
    case 'items':
      return Array.isArray(s.items) ? s.items.slice() : [];
    case 'recipes':
      return Array.isArray(s.recipes) ? s.recipes.slice() : [];
    case 'seq':
      return Object.assign({}, s.seq || {});
    case 'marketPrices':
      return Object.assign({}, s.marketPrices || {});
    case 'stoneMarketPrices':
      return Object.assign({}, s.stoneMarketPrices || {});
    case 'marketMeta':
      return s.marketMeta ? Object.assign({}, s.marketMeta) : null;
    default:
      return s[key];
  }
}

function commit(mutator, slicesOrFull) {
  let next;
  if (Array.isArray(slicesOrFull)) {
    next = Object.assign({}, state);
    for (let i = 0; i < slicesOrFull.length; i++) {
      const k = slicesOrFull[i];
      next[k] = cloneSlice(state, k);
    }
  } else {
    next = slicesOrFull === true ? clone(state) : shallowCloneState(state);
  }
  mutator(next);
  state = next;
  persist();
  emit();
  return state;
}

export function getState() {
  return state;
}

export function useStore(ctrlOverride) {
  const ctxCtrl = useContext(PageActiveContext);
  const pageCtrl = ctrlOverride || ctxCtrl;
  const [snap, setSnap] = useState(state);
  const dirtyRef = useRef(false);

  useEffect(function () {
    const onState = function (s) {
      if (pageCtrl && !pageCtrl.current) {
        dirtyRef.current = true;
        return;
      }
      dirtyRef.current = false;
      setSnap(s);
    };
    const onShow = function () {
      if (dirtyRef.current) {
        dirtyRef.current = false;
        setSnap(state);
      }
    };
    listeners.add(onState);
    if (pageCtrl && pageCtrl.subs) pageCtrl.subs.add(onShow);
    if (!pageCtrl || pageCtrl.current) {
      setSnap(function (prev) { return prev === state ? prev : state; });
    } else if (snap !== state) {
      dirtyRef.current = true;
    }
    return function () {
      listeners.delete(onState);
      if (pageCtrl && pageCtrl.subs) pageCtrl.subs.delete(onShow);
    };
  }, [pageCtrl]);

  return [snap, actions];
}

export const actions = {
  setServer: function (id) {
    if (!findServer(state, id)) return;
    commit(function (s) { s.serverId = id; }, []);
  },

  setSetting: function (key, value) {
    commit(function (s) {
      s.settings = s.settings || {};
      s.settings[key] = value;
    }, ['settings']);
  },

  addBasket: function (recipeId, delta) {
    const d = Number(delta) || 0;
    if (!recipeId || !d) return;
    commit(function (s) {
      s.basket = s.basket && typeof s.basket === 'object' ? s.basket : {};
      const next = Math.max(0, (Number(s.basket[recipeId]) || 0) + d);
      if (next <= 0) delete s.basket[recipeId];
      else s.basket[recipeId] = next;
    }, ['basket']);
  },

  setBasket: function (recipeId, count) {
    const n = Math.max(0, Math.round(Number(count) || 0));
    commit(function (s) {
      s.basket = s.basket && typeof s.basket === 'object' ? s.basket : {};
      if (n <= 0) delete s.basket[recipeId];
      else s.basket[recipeId] = n;
    }, ['basket']);
  },

  clearBasket: function () {
    commit(function (s) {
      s.basket = {};
      s.checkedMats = {};
    }, ['basket', 'checkedMats']);
  },

  replaceBasket: function (map) {
    commit(function (s) {
      const next = {};
      if (map && typeof map === 'object') {
        Object.keys(map).forEach(function (rid) {
          const n = Math.round(Number(map[rid]) || 0);
          if (n > 0 && findRecipe(s, rid)) next[rid] = Math.min(999, n);
        });
      }
      s.basket = next;
      s.checkedMats = {};
    }, ['basket', 'checkedMats']);
  },

  toggleCheckMat: function (itemId) {
    if (!itemId) return;
    commit(function (s) {
      s.checkedMats = s.checkedMats && typeof s.checkedMats === 'object' ? s.checkedMats : {};
      if (s.checkedMats[itemId]) delete s.checkedMats[itemId];
      else s.checkedMats[itemId] = true;
    }, ['checkedMats']);
  },

  setStockMat: function (itemId, qty) {
    if (!itemId) return;
    const n = Math.max(0, Math.min(999999, Math.floor(Number(qty) || 0)));
    commit(function (s) {
      s.stockMats = s.stockMats && typeof s.stockMats === 'object' ? s.stockMats : {};
      if (n <= 0) delete s.stockMats[itemId];
      else s.stockMats[itemId] = n;
    }, ['stockMats']);
  },

  clearStockMats: function () {
    commit(function (s) {
      s.stockMats = {};
    }, ['stockMats']);
  },

  setHaptics: function (on) {
    commit(function (s) {
      s.settings = s.settings || {};
      s.settings.haptics = !!on;
    }, ['settings']);
    emitUi();
  },

  setSealDate: function (dateStr) {
    commit(function (s) {
      s.settings = s.settings || {};
      s.settings.sealDate = String(dateStr || '');
    }, ['settings']);
  },

  setActiveTab: function (idx) {
    const n = Number(idx);
    if (!Number.isInteger(n) || n < 0 || n > 4) return;
    if (uiState.activeTabIndex === n) return;
    uiState.activeTabIndex = n;
    emitUi();
  },

  setActiveRoute: function (route) {
    const r = normalizeRouteKey(route || currentRoute());
    if (uiState.activeRoute === r) return;
    uiState.activeRoute = r;
    emitUi();
  },

  setSheetOpen: function (key, open, route) {
    if (!key) return;
    const r = normalizeRouteKey(route || currentRoute() || uiState.activeRoute);
    if (open) {
      if (!uiState.openSheetsByRoute[r]) uiState.openSheetsByRoute[r] = Object.create(null);
      uiState.openSheetsByRoute[r][key] = true;
    } else if (uiState.openSheetsByRoute[r]) {
      delete uiState.openSheetsByRoute[r][key];
      if (!Object.keys(uiState.openSheetsByRoute[r]).length) {
        delete uiState.openSheetsByRoute[r];
      }
    }
    emitUi();
  },

  clearRouteSheets: function (route) {
    const r = normalizeRouteKey(route || currentRoute());
    if (!uiState.openSheetsByRoute[r]) return;
    delete uiState.openSheetsByRoute[r];
    emitUi();
  },

  setPricesSubTab: function (tab) {
    const next = tab === 'fav' ? 'fav' : (tab === 'all' ? 'all' : '');
    uiState.pricesSubTab = next;
    emitUi();
  },

  openWatchlist: function (favKey) {
    uiState.pricesSubTab = 'fav';
    uiState.pendingWatchKey = favKey ? String(favKey) : '';
    emitUi();
  },

  consumePendingWatchKey: function () {
    const key = uiState.pendingWatchKey || '';
    if (key) {
      uiState.pendingWatchKey = '';
      emitUi();
    }
    return key;
  },

  toggleFavorite: function (key, meta) {
    const k = String(key || '').trim();
    if (!k) return false;
    let added = false;
    commit(function (s) {
      s.favorites = s.favorites && typeof s.favorites === 'object' ? s.favorites : {};
      if (s.favorites[k]) {
        delete s.favorites[k];
        added = false;
      } else {
        s.favorites[k] = {
          key: k,
          pinned: false,
          targetLow: null,
          targetHigh: null,
          addedAt: Date.now(),
          meta: meta && typeof meta === 'object' ? Object.assign({}, meta) : null
        };
        added = true;
      }
    }, ['favorites']);
    return added;
  },

  togglePinFavorite: function (key) {
    const k = String(key || '').trim();
    if (!k || !state.favorites || !state.favorites[k]) return false;
    let pinned = false;
    commit(function (s) {
      if (!s.favorites || !s.favorites[k]) return;
      pinned = !s.favorites[k].pinned;
      s.favorites[k] = Object.assign({}, s.favorites[k], { pinned: pinned });
    }, ['favorites']);
    return pinned;
  },

  setFavoriteTargets: function (key, patch, meta) {
    const k = String(key || '').trim();
    if (!k) return false;
    const p = patch || {};
    commit(function (s) {
      s.favorites = s.favorites && typeof s.favorites === 'object' ? s.favorites : {};
      const cur = s.favorites[k] || {
        key: k,
        pinned: false,
        targetLow: null,
        targetHigh: null,
        addedAt: Date.now(),
        meta: meta && typeof meta === 'object' ? Object.assign({}, meta) : null
      };
      const next = Object.assign({}, cur);
      if (Object.prototype.hasOwnProperty.call(p, 'targetLow')) {
        const tl = Number(p.targetLow);
        next.targetLow = p.targetLow === '' || p.targetLow == null || !Number.isFinite(tl) || tl <= 0 ? null : round(tl, 2);
      }
      if (Object.prototype.hasOwnProperty.call(p, 'targetHigh')) {
        const th = Number(p.targetHigh);
        next.targetHigh = p.targetHigh === '' || p.targetHigh == null || !Number.isFinite(th) || th <= 0 ? null : round(th, 2);
      }
      s.favorites[k] = next;
    }, ['favorites']);
    return true;
  },

  importFavorites: function (keys) {
    if (!Array.isArray(keys) || !keys.length) return 0;
    let addedCount = 0;
    const missingDirIds = [];
    commit(function (s) {
      s.favorites = s.favorites && typeof s.favorites === 'object' ? s.favorites : {};
      const now = Date.now();
      keys.forEach(function (raw, idx) {
        const k = String(raw || '').trim();
        if (!k || s.favorites[k]) return;
        let meta = null;
        if (k.indexOf('item:') === 0) {
          if (!findItem(s, k.slice(5))) return;
        } else if (k.indexOf('stone:') === 0) {
          const lvl = Number(k.slice(6));
          if (!Number.isInteger(lvl) || lvl < 1 || lvl > 8) return;
        } else if (k.indexOf('dir:') === 0) {
          const rawId = k.slice(4);
          if (!/^[A-Za-z0-9_-]{1,64}$/.test(rawId)) return;
          const hit = findDirItem(rawId);
          if (hit) {
            meta = dirMetaOf(hit, s.serverId);
          } else {
            meta = { id: rawId, name: rawId };
            missingDirIds.push(rawId);
          }
        } else {
          return;
        }
        s.favorites[k] = {
          key: k,
          pinned: false,
          targetLow: null,
          targetHigh: null,
          addedAt: now - idx,
          meta: meta
        };
        addedCount++;
      });
    }, ['favorites']);
    if (missingDirIds.length) {
      ensureMarketCatalog().then(function (cat) {
        if (!cat || !Array.isArray(cat.items) || !cat.items.length) return;
        let changed = false;
        commit(function (s) {
          if (!s.favorites) return;
          missingDirIds.forEach(function (rawId) {
            const key = 'dir:' + rawId;
            if (!s.favorites[key]) return;
            const hit = findDirItem(rawId, cat);
            if (!hit) return;
            s.favorites[key] = Object.assign({}, s.favorites[key], {
              meta: dirMetaOf(hit, s.serverId, cat)
            });
            changed = true;
          });
        }, ['favorites']);
        return changed;
      });
    }
    return addedCount;
  },

  setTheme: function (theme) {
    const next = normalizeThemeId(theme);
    commit(function (s) {
      s.settings = s.settings || {};
      s.settings.theme = next;
      s.settings.themePicked = true;
      s.settings.themeVersion = 5;
    }, ['settings']);
    emitUi();
    return next;
  },

  setTaxRate: function (pct) {
    const n = Number(pct);
    if (!Number.isFinite(n) || n < 0 || n > 100) return false;
    commit(function (s) {
      s.settings = s.settings || {};
      s.settings.taxRate = Math.round(n * 100) / 10000;
      s.settings.taxRateVersion = 1;
    }, ['settings']);
    return true;
  },

  setCritRate: function (rate) {
    const n = Number(rate);
    if (!Number.isFinite(n) || n < 0 || n > 1) return false;
    commit(function (s) {
      s.settings = s.settings || {};
      s.settings.critRate = Math.round(n * 1000) / 1000;
      s.settings.critRateVersion = 2;
    }, ['settings']);
    return true;
  },

  setRealizableMode: function (on) {
    commit(function (s) {
      s.settings = s.settings || {};
      s.settings.realizableMode = !!on;
    }, ['settings']);
    return !!on;
  },

  setSmartAvoidance: function (on) {
    commit(function (s) {
      s.settings = s.settings || {};
      s.settings.smartAvoidance = !!on;
    }, ['settings']);
    return !!on;
  },

  setFixedPrice: function (itemId, value, source) {
    if (!findItem(state, itemId)) return false;
    const n = round(Number(value), 2);
    if (!Number.isFinite(n) || !(n > 0)) return false;
    commit(function (s) {
      if (!s.fixedPrices || typeof s.fixedPrices !== 'object') s.fixedPrices = {};
      s.fixedPrices[itemId] = {
        v: n,
        source: String(source || '手动'),
        default: false,
        updatedAt: Date.now()
      };
    }, ['fixedPrices']);
    return true;
  },

  removeFixedPrice: function (itemId) {
    if (!state.fixedPrices || !state.fixedPrices[itemId]) return false;
    commit(function (s) {
      if (s.fixedPrices) delete s.fixedPrices[itemId];
    }, ['fixedPrices']);
    return true;
  },

  toggleFixedPrice: function (itemId, enabled) {
    if (!enabled) return actions.removeFixedPrice(itemId);
    if (fixedPriceOf(state, itemId)) return true;
    if (!findItem(state, itemId)) return false;
    const p = priceOf(state, itemId, state.serverId);
    const shop = p.user ? null : shopPriceOf(itemId, state);
    const v = shop ? shop.value : p.v;
    return actions.setFixedPrice(itemId, v, shop ? shop.source : '手动');
  },

  resetFixedPrices: function () {
    commit(function (s) {
      s.fixedPrices = defaultFixedPrices();
    }, ['fixedPrices']);
    return true;
  },

  restoreItemPrice: function (itemId, serverId) {
    serverId = serverId || state.serverId;
    const defaults = defaultFixedPrices();
    commit(function (s) {
      if (s.prices && s.prices[serverId]) delete s.prices[serverId][itemId];
      if (!s.fixedPrices || typeof s.fixedPrices !== 'object') s.fixedPrices = {};
      if (defaults[itemId]) s.fixedPrices[itemId] = Object.assign({}, defaults[itemId]);
      else delete s.fixedPrices[itemId];
    }, ['prices', 'fixedPrices']);
    return true;
  },

  setPrice: function (itemId, value, serverId) {
    serverId = serverId || state.serverId;
    // 固定价物品的手动校正写回固定价表，不动本服行情价。
    if (fixedPriceOf(state, itemId)) {
      if (value === '' || value == null) return actions.removeFixedPrice(itemId);
      return actions.setFixedPrice(itemId, value, '手动');
    }
    if (value === '' || value == null) {
      commit(function (s) {
        if (s.prices[serverId]) delete s.prices[serverId][itemId];
      }, ['prices']);
      return true;
    }
    const n = Number(value);
    if (!Number.isFinite(n) || n < 0) return false;
    commit(function (s) {
      if (!s.prices[serverId]) s.prices[serverId] = {};
      s.prices[serverId][itemId] = { v: round(n, 2), t: Date.now() };
    }, ['prices']);
    return true;
  },

  setSameNamePrices: function (itemId, value, serverId) {
    serverId = serverId || state.serverId;
    const ids = sameNameItemIds(state, itemId);
    if (!ids.length) return false;
    if (value === '' || value == null) {
      commit(function (s) {
        if (!s.prices[serverId]) return;
        ids.forEach(function (id) {
          if (!fixedPriceOf(s, id)) delete s.prices[serverId][id];
        });
      }, ['prices']);
      return true;
    }
    const n = Number(value);
    if (!Number.isFinite(n) || n < 0) return false;
    const rounded = round(n, 2);
    const now = Date.now();
    commit(function (s) {
      if (!s.prices[serverId]) s.prices[serverId] = {};
      ids.forEach(function (id) {
        if (fixedPriceOf(s, id)) return;
        s.prices[serverId][id] = { v: rounded, t: now };
      });
    }, ['prices']);
    return true;
  },

  clearPrice: function (itemId, serverId) {
    serverId = serverId || state.serverId;
    if (fixedPriceOf(state, itemId)) {
      actions.removeFixedPrice(itemId);
      return;
    }
    commit(function (s) {
      if (s.prices[serverId]) delete s.prices[serverId][itemId];
    }, ['prices']);
  },

  setStonePrice: function (level, value, serverId) {
    serverId = serverId || state.serverId;
    commit(function (s) {
      if (!s.stonePrices[serverId]) s.stonePrices[serverId] = {};
      if (value === '' || value == null) {
        delete s.stonePrices[serverId][String(level)];
        return;
      }
      const n = Number(value);
      if (!Number.isFinite(n) || n < 0) return;
      s.stonePrices[serverId][String(level)] = { v: round(n, 2), t: Date.now() };
    }, ['stonePrices']);
    return value === '' || value == null || (Number.isFinite(Number(value)) && Number(value) >= 0);
  },

  setStoneChance: function (recipeId, level, chance) {
    const n = Number(chance);
    if (!Number.isFinite(n) || n < 0 || n > 1) return false;
    commit(function (s) {
      if (!s.stoneChances[recipeId]) s.stoneChances[recipeId] = {};
      s.stoneChances[recipeId][String(level)] = n;
    }, ['stoneChances']);
    return true;
  },

  applyMarketPrices: function (payload) {
    if (!payload) return false;
    const nextPriceAt = payload.priceUpdatedAt || '';
    const nextStoneAt = payload.stonePriceUpdatedAt || nextPriceAt || '';
    const nextVer = payload.catalogVersion || '';
    const curMeta = state.marketMeta;
    if (
      curMeta &&
      nextPriceAt &&
      curMeta.priceUpdatedAt === nextPriceAt &&
      curMeta.stonePriceUpdatedAt === nextStoneAt &&
      curMeta.catalogVersion === nextVer &&
      state.marketPrices && Object.keys(state.marketPrices).length > 0
    ) {
      curMeta.fetchedAt = Date.now();
      return false;
    }
    commit(function (s) {
      s.marketPrices = payload.serverPrices || {};
      s.stoneMarketPrices = payload.stonePrices || {};
      s.marketMeta = {
        schema: payload.schema || 1,
        catalogVersion: nextVer,
        priceUpdatedAt: nextPriceAt || new Date().toISOString(),
        stonePriceUpdatedAt: nextStoneAt || new Date().toISOString(),
        fetchedAt: Date.now()
      };
    }, ['marketPrices', 'stoneMarketPrices', 'marketMeta']);
    return true;
  },

  resetStone: function () {
    commit(function (s) {
      s.stonePrices = {};
      s.stoneChances = {};
    }, ['stonePrices', 'stoneChances']);
    return true;
  },

  saveStoneRecipe: function (input) {
    const recipe = sanitizeStoneRecipe(input);
    let saved = null;
    commit(function (s) {
      if (recipe.id && isDefaultStoneRecipe(recipe.id)) {
        if (!s.stoneRecipeEdits) s.stoneRecipeEdits = {};
        s.stoneRecipeEdits[recipe.id] = Object.assign({}, recipe, { id: recipe.id, custom: false, edited: true });
        if (s.stoneChances) delete s.stoneChances[recipe.id];
        saved = s.stoneRecipeEdits[recipe.id];
        return;
      }
      const id = recipe.id && recipe.id.indexOf('stone_custom_') === 0 ? recipe.id : 'stone_custom_' + Date.now().toString(36);
      const next = Object.assign({}, recipe, { id: id, custom: true, edited: true });
      if (!Array.isArray(s.stoneCustomRecipes)) s.stoneCustomRecipes = [];
      const idx = s.stoneCustomRecipes.findIndex(function (x) { return x.id === id; });
      if (idx >= 0) s.stoneCustomRecipes[idx] = next;
      else s.stoneCustomRecipes.push(next);
      if (s.stoneChances) delete s.stoneChances[id];
      saved = next;
    }, ['stoneRecipeEdits', 'stoneCustomRecipes', 'stoneChances']);
    return saved;
  },

  deleteStoneRecipe: function (id) {
    if (!id || isDefaultStoneRecipe(id)) return false;
    commit(function (s) {
      s.stoneCustomRecipes = (s.stoneCustomRecipes || []).filter(function (r) { return r.id !== id; });
      if (s.stoneChances) delete s.stoneChances[id];
    }, ['stoneCustomRecipes', 'stoneChances']);
    return true;
  },

  resetStoneRecipe: function (id) {
    if (!id || !isDefaultStoneRecipe(id)) return false;
    commit(function (s) {
      if (s.stoneRecipeEdits) delete s.stoneRecipeEdits[id];
      if (s.stoneChances) delete s.stoneChances[id];
    }, ['stoneRecipeEdits', 'stoneChances']);
    return true;
  },

  resetAllStoneFormulas: function () {
    commit(function (s) {
      s.stoneRecipeEdits = {};
      s.stoneCustomRecipes = [];
      s.stoneChances = {};
    }, ['stoneRecipeEdits', 'stoneCustomRecipes', 'stoneChances']);
    return true;
  },

  clearServerPrices: function (serverId) {
    serverId = serverId || state.serverId;
    commit(function (s) { delete s.prices[serverId]; }, ['prices']);
  },

  addServer: function (name, region) {
    let id = null;
    name = String(name || '').trim();
    if (!name) return null;
    if (state.servers.some(function (s) { return s.name === name; })) return null;
    commit(function (s) {
      id = 's_mp_' + Date.now().toString(36);
      s.servers.push({ id: id, name: name, region: region || '自定义', custom: true });
    }, ['servers']);
    return id;
  },

  removeServer: function (id) {
    if (state.servers.length <= 1) return false;
    if (isOfficialServerId(id)) return false;
    const sv = findServer(state, id);
    if (!sv) return false;
    commit(function (s) {
      s.servers = s.servers.filter(function (x) { return x.id !== id; });
      delete s.prices[id];
      if (s.stonePrices) delete s.stonePrices[id];
      if (s.marketPrices) delete s.marketPrices[id];
      if (s.stoneMarketPrices) delete s.stoneMarketPrices[id];
      if (s.serverId === id) s.serverId = s.servers[0].id;
    }, ['servers', 'prices', 'stonePrices', 'marketPrices', 'stoneMarketPrices']);
    return true;
  },

  restoreOfficialServers: function () {
    const existing = Object.create(null);
    (state.servers || []).forEach(function (sv) { if (sv && sv.id) existing[sv.id] = sv; });
    const missing = (DATA.servers || []).filter(function (sv) { return sv && sv.id && !existing[sv.id]; });
    if (!missing.length) return 0;
    commit(function (s) {
      const customOnly = (s.servers || []).filter(function (sv) { return sv && !isOfficialServerId(sv.id); });
      const officials = (DATA.servers || []).map(function (sv) { return Object.assign({}, sv); });
      s.servers = officials.concat(customOnly);
    }, ['servers']);
    return missing.length;
  },

  createItem: function (data) {
    let id = null;
    commit(function (s) {
      id = 'c_item_' + (s.seq.item++);
      s.items.push({
        id: id,
        name: String(data.name || '').trim(),
        skillId: data.skillId,
        kind: data.kind || 'material',
        tier: num(data.tier) || 1,
        source: data.source || '自定义',
        base: 0,
        origin: '自定义物品 · 请填写本服价格',
        verified: false,
        custom: true
      });
    }, ['items', 'seq']);
    return id;
  },

  saveRecipe: function (recipe) {
    let saved = null;
    commit(function (s) {
      const idx = recipe.id ? s.recipes.findIndex(function (r) { return r.id === recipe.id; }) : -1;
      if (idx >= 0) {
        const old = s.recipes[idx];
        const canon = !old.custom ? DATA_RECIPES.find(function (r) { return r.id === old.id; }) : null;
        const origin = old.custom
          ? (old.origin || '自定义配方')
          : cleanOriginPrefix(old.origin, canon && canon.origin);
        saved = Object.assign({}, recipe, {
          id: old.id,
          custom: !!old.custom,
          verified: false,
          origin: origin
        });
        s.recipes[idx] = saved;
        if (!old.custom) {
          if (!s.recipeEdits || typeof s.recipeEdits !== 'object') s.recipeEdits = {};
          s.recipeEdits[saved.id] = clone(saved);
        }
      } else {
        const id = 'c_recipe_' + (s.seq.recipe++);
        saved = Object.assign({}, recipe, {
          id: id,
          custom: true,
          verified: false,
          origin: '自定义配方'
        });
        s.recipes.unshift(saved);
      }
    }, ['recipes', 'recipeEdits', 'seq']);
    return saved;
  },

  deleteRecipe: function (id) {
    const r = findRecipe(state, id);
    if (!r || !r.custom) return false;
    commit(function (s) {
      s.recipes = s.recipes.filter(function (x) { return x.id !== id; });
      if (s.basket) delete s.basket[id];
      const used = new Set();
      s.recipes.forEach(function (x) {
        x.outputs.forEach(function (o) { used.add(o.item); });
        (x.materials || []).forEach(function (m) { used.add(m.item); });
      });
      s.items = s.items.filter(function (it) { return !it.custom || used.has(it.id); });
    }, ['recipes', 'basket', 'items']);
    return true;
  },

  resetRecipe: function (id) {
    const original = DATA_RECIPES.find(function (r) { return r.id === id; });
    if (!original) return false;
    commit(function (s) {
      const idx = s.recipes.findIndex(function (r) { return r.id === id; });
      if (idx >= 0) s.recipes[idx] = clone(original);
      if (s.recipeEdits) delete s.recipeEdits[id];
    }, ['recipes', 'recipeEdits']);
    return true;
  },

  resetCatalog: function () {
    commit(function (s) {
      s.items = clone(DATA_ITEMS);
      s.recipes = clone(DATA_RECIPES);
      s.recipeEdits = {};
      if (s.basket) {
        const validIds = Object.create(null);
        DATA_RECIPES.forEach(function (r) { validIds[r.id] = true; });
        Object.keys(s.basket).forEach(function (rid) {
          if (!validIds[rid]) delete s.basket[rid];
        });
      }
    }, ['items', 'recipes', 'recipeEdits', 'basket']);
  },

  resetAll: function () {
    state = normalize(seedState());
    try { Taro.removeStorageSync('jx3-mp-price-checked-at'); } catch (e) { /* ignore */ }
    persist();
    emit();
    emitUi();
  },

  importPrices: function (text, serverId, extraItems) {
    serverId = serverId || state.serverId;
    const result = { applied: 0, unmatched: [], invalid: [] };
    const idsByName = Object.create(null);
    const idMap = Object.create(null);
    function register(it) {
      if (!it || !it.id) return;
      idMap[it.id] = it.id;
      if (it.name) {
        if (!idsByName[it.name]) idsByName[it.name] = [];
        if (idsByName[it.name].indexOf(it.id) === -1) idsByName[it.name].push(it.id);
      }
    }
    state.items.forEach(register);
    (extraItems || []).forEach(register);
    const updates = {};
    String(text || '').split(/\r?\n/).forEach(function (raw, lineIdx) {
      const line = raw.trim();
      if (!line || (lineIdx === 0 && /物品|价格|name|price/i.test(line))) return;
      const parts = line.split(/[,，\t]+|\s{2,}|[:：]/).map(function (p) { return p.trim(); }).filter(Boolean);
      let name, value;
      if (parts.length >= 2) {
        name = parts[0];
        value = parts[1];
      } else {
        const m = line.match(/^(.+?)[\s]+([0-9]+(?:\.[0-9]+)?)\s*金?$/);
        if (!m) { result.invalid.push(line); return; }
        name = m[1].trim();
        value = m[2];
      }
      const targetIds = idMap[name] ? [idMap[name]] : (idsByName[name] || []);
      if (!targetIds.length) { result.unmatched.push(name); return; }
      const n = Number(String(value).replace(/[^\d.-]/g, ''));
      if (!Number.isFinite(n) || n < 0) { result.invalid.push(line); return; }
      const rounded = round(n, 2);
      targetIds.forEach(function (id) {
        if (fixedPriceOf(state, id)) return;
        updates[id] = rounded;
      });
      result.applied++;
    });
    if (Object.keys(updates).length > 0) {
      commit(function (s) {
        if (!s.prices[serverId]) s.prices[serverId] = {};
        Object.keys(updates).forEach(function (id) {
          s.prices[serverId][id] = { v: updates[id], t: Date.now() };
        });
      }, ['prices']);
    }
    return result;
  },

  exportJSON: function () {
    return JSON.stringify({
      app: 'JX3-Ledger-Mini',
      format: 2,
      exportedAt: new Date().toISOString(),
      seedVersion: DATA.meta && DATA.meta.seedVersion,
      diff: {
        schema: state.schema,
        serverId: state.serverId,
        settings: state.settings,
        prices: state.prices,
        fixedPrices: state.fixedPrices,
        stonePrices: state.stonePrices,
        stoneChances: state.stoneChances,
        stoneRecipeEdits: state.stoneRecipeEdits,
        stoneCustomRecipes: state.stoneCustomRecipes,
        favorites: state.favorites,
        basket: state.basket,
        checkedMats: state.checkedMats,
        stockMats: state.stockMats,
        customServers: (state.servers || []).filter(function (sv) { return sv && sv.custom; }),
        customItems: (state.items || []).filter(function (it) { return it && it.custom; }),
        customRecipes: (state.recipes || []).filter(function (r) { return r && r.custom; }),
        recipeEdits: state.recipeEdits || {},
        seq: state.seq
      }
    });
  },

  importJSON: function (text) {
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (err) {
      throw new Error('JSON 解析失败：' + (err && err.message ? err.message : '格式无效'));
    }

    function mergeServers(customList) {
      const seen = Object.create(null);
      const out = [];
      (DATA.servers || []).forEach(function (sv) {
        if (!sv || !sv.id || seen[sv.id]) return;
        seen[sv.id] = true;
        out.push(Object.assign({}, sv));
      });
      (Array.isArray(customList) ? customList : []).forEach(function (sv) {
        if (!sv || !sv.id || !sv.name || seen[sv.id]) return;
        seen[sv.id] = true;
        out.push(Object.assign({}, sv, { custom: true }));
      });
      return out;
    }

    let hydrated = null;
    if (parsed && parsed.format === 2 && parsed.diff && typeof parsed.diff === 'object') {
      const d = parsed.diff;
      hydrated = {
        schema: SCHEMA,
        seedVersion: DATA.meta && DATA.meta.seedVersion,
        serverId: d.serverId,
        servers: mergeServers(d.customServers),
        items: Array.isArray(d.customItems) ? d.customItems : [],
        recipes: Array.isArray(d.customRecipes) ? d.customRecipes : [],
        recipeEdits: d.recipeEdits && typeof d.recipeEdits === 'object' ? d.recipeEdits : {},
        prices: d.prices,
        fixedPrices: d.fixedPrices,
        stonePrices: d.stonePrices,
        stoneChances: d.stoneChances,
        stoneRecipeEdits: d.stoneRecipeEdits,
        stoneCustomRecipes: d.stoneCustomRecipes,
        favorites: d.favorites,
        basket: d.basket,
        checkedMats: d.checkedMats,
        stockMats: d.stockMats,
        settings: d.settings,
        seq: d.seq
      };
    } else {
      const incoming = parsed && parsed.state ? parsed.state : parsed;
      if (!incoming || !Array.isArray(incoming.items) || !Array.isArray(incoming.recipes)) {
        throw new Error('备份格式不正确');
      }
      const builtInServerIds = Object.create(null);
      (DATA.servers || []).forEach(function (sv) { builtInServerIds[sv.id] = true; });
      const customServers = Array.isArray(incoming.servers)
        ? incoming.servers.filter(function (sv) { return sv && sv.id && (sv.custom || !builtInServerIds[sv.id]); })
        : [];
      const customItems = incoming.items.filter(function (it) { return it && it.custom; });
      const customRecipes = incoming.recipes.filter(function (r) { return r && r.custom; });
      const recipeEdits = incoming.recipeEdits && typeof incoming.recipeEdits === 'object'
        ? clone(incoming.recipeEdits)
        : {};
      const canonById = Object.create(null);
      DATA_RECIPES.forEach(function (r) { canonById[r.id] = r; });
      const sameBaseSeed = String(incoming.seedVersion || '').replace(/-core$/, '') ===
        String((DATA.meta && DATA.meta.seedVersion) || '').replace(/-core$/, '');
      const sig = function (r) {
        return JSON.stringify({
          name: r.name,
          kind: r.kind || 'craft',
          skillId: r.skillId,
          level: Number(r.level) || 1,
          tier: Number(r.tier) || 1,
          energy: Number(r.energy) || 1,
          fee: Number(r.fee) || 0,
          outputs: (r.outputs || []).map(function (o) {
            return { item: o.item, qty: Number(o.qty), qtyMin: o.qtyMin, qtyMax: o.qtyMax, chance: o.chance == null ? 1 : Number(o.chance) };
          }),
          materials: (r.materials || []).map(function (m) {
            return { item: m.item, qty: Number(m.qty) };
          })
        });
      };
      incoming.recipes.forEach(function (r) {
        if (!r || !r.id || r.custom || recipeEdits[r.id]) return;
        const canon = canonById[r.id];
        if (!canon) return;
        if (String(r.origin || '').indexOf('用户编辑') === 0 || (sameBaseSeed && sig(r) !== sig(canon))) {
          recipeEdits[r.id] = clone(r);
        }
      });
      hydrated = {
        schema: SCHEMA,
        seedVersion: DATA.meta && DATA.meta.seedVersion,
        serverId: incoming.serverId,
        servers: mergeServers(customServers),
        items: customItems,
        recipes: customRecipes,
        recipeEdits: recipeEdits,
        prices: incoming.prices,
        fixedPrices: incoming.fixedPrices,
        stonePrices: incoming.stonePrices,
        stoneChances: incoming.stoneChances,
        stoneRecipeEdits: incoming.stoneRecipeEdits,
        stoneCustomRecipes: incoming.stoneCustomRecipes,
        favorites: incoming.favorites,
        basket: incoming.basket,
        checkedMats: incoming.checkedMats,
        stockMats: incoming.stockMats,
        settings: incoming.settings,
        seq: incoming.seq
      };
    }

    state = normalize(hydrated);
    clearTimeout(persistTimer);
    persistTimer = null;
    writeStorageNow();
    emit();
    emitUi();
  }
};

export {
  priceOf, priceForCalc, fixedPriceOf, shopPriceOf, defaultFixedPrices,
  rowsOf, statsOf, simulate, median, avg, filterRows, sortRows,
  serverSpreads, findServer, findRecipe, findItem, sameNameItemIds, itemDisambigTag,
  isOfficialServerId, num, round
};
