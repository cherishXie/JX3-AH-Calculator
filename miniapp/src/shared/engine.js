/* =========================================================================
   精力做什么 · 跨端计算内核（无 DOM / 无平台 API）
   微信小程序、小红书小程序、H5 共用
   ========================================================================= */
import catalog from './catalog.json';
import { num, round, compareZh } from './format';
import { circulationOf, isEmptyBookQuote } from './circulation';

export const DATA = catalog;
const CANON = {};
(DATA.items || []).forEach(function (i) { CANON[i.id] = i; });
export const SEED_TS = Date.parse(catalog.meta && catalog.meta.priceUpdatedAt) || Date.parse('2026-11-18T09:00:00+08:00');
export const SCHEMA = 4;

export function clone(v) {
  return v == null ? v : JSON.parse(JSON.stringify(v));
}

function cloneItems(list) {
  if (!Array.isArray(list)) return [];
  const out = new Array(list.length);
  for (let i = 0; i < list.length; i++) {
    out[i] = list[i] ? Object.assign({}, list[i]) : list[i];
  }
  return out;
}

function cloneRecipes(list) {
  if (!Array.isArray(list)) return [];
  const out = new Array(list.length);
  for (let i = 0; i < list.length; i++) {
    const r = list[i];
    if (!r) { out[i] = r; continue; }
    out[i] = Object.assign({}, r, {
      outputs: Array.isArray(r.outputs) ? r.outputs.map(function (o) { return o ? Object.assign({}, o) : o; }) : [],
      materials: Array.isArray(r.materials) ? r.materials.map(function (m) { return m ? Object.assign({}, m) : m; }) : []
    });
  }
  return out;
}

function cloneServers(list) {
  if (!Array.isArray(list)) return [];
  return list.map(function (s) { return s ? Object.assign({}, s) : s; });
}

const itemsIndexCache = new WeakMap();
const sameNameCache = new WeakMap();
const disambigCache = new WeakMap();
const recipesIndexCache = new WeakMap();
const serversIndexCache = new WeakMap();
const rowsCache = new WeakMap();
const statsCache = new WeakMap();
const spreadsCache = new WeakMap();

function itemsIndex(items) {
  if (!Array.isArray(items)) return Object.create(null);
  let map = itemsIndexCache.get(items);
  if (!map) {
    map = Object.create(null);
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      if (it && it.id) map[it.id] = it;
    }
    itemsIndexCache.set(items, map);
  }
  return map;
}

function recipesIndex(recipes) {
  if (!Array.isArray(recipes)) return { byId: Object.create(null), producersByItem: Object.create(null) };
  let idx = recipesIndexCache.get(recipes);
  if (!idx) {
    const byId = Object.create(null);
    const producersByItem = Object.create(null);
    for (let i = 0; i < recipes.length; i++) {
      const r = recipes[i];
      if (!r || !r.id) continue;
      byId[r.id] = r;
      if (r.kind === 'craft' && Array.isArray(r.outputs)) {
        for (let j = 0; j < r.outputs.length; j++) {
          const out = r.outputs[j];
          if (!out || !out.item) continue;
          if (!producersByItem[out.item]) producersByItem[out.item] = [];
          producersByItem[out.item].push(r);
        }
      }
    }
    idx = { byId: byId, producersByItem: producersByItem };
    recipesIndexCache.set(recipes, idx);
  }
  return idx;
}

function serversIndex(servers) {
  if (!Array.isArray(servers)) return Object.create(null);
  let map = serversIndexCache.get(servers);
  if (!map) {
    map = Object.create(null);
    for (let i = 0; i < servers.length; i++) {
      const s = servers[i];
      if (s && s.id) map[s.id] = s;
    }
    serversIndexCache.set(servers, map);
  }
  return map;
}

const OFFICIAL_SERVER_IDS = Object.create(null);
(DATA.servers || []).forEach(function (s) {
  if (s && s.id) OFFICIAL_SERVER_IDS[s.id] = true;
});

export function isOfficialServerId(id) {
  return !!(id && OFFICIAL_SERVER_IDS[id]);
}

export function findItem(state, id) {
  if (!state || !id) return null;
  return itemsIndex(state.items)[id] || null;
}

function sameNameMapOf(items) {
  if (!Array.isArray(items)) return Object.create(null);
  let map = sameNameCache.get(items);
  if (!map) {
    map = Object.create(null);
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      if (!it || !it.id || !it.name) continue;
      if (!map[it.name]) map[it.name] = [];
      map[it.name].push(it.id);
    }
    sameNameCache.set(items, map);
  }
  return map;
}

export function sameNameItemIds(state, itemId) {
  const it = findItem(state, itemId);
  if (!it || !it.name) return itemId ? [itemId] : [];
  const list = sameNameMapOf(state.items)[it.name];
  return list && list.length ? list.slice() : [itemId];
}

export function itemDisambigTag(state, itemId) {
  if (!state || !itemId) return '';
  const it = findItem(state, itemId);
  if (!it || !it.name) return '';
  const list = sameNameMapOf(state.items)[it.name];
  if (!list || list.length <= 1) return '';
  let map = disambigCache.get(state);
  if (!map) {
    map = Object.create(null);
    disambigCache.set(state, map);
  }
  if (map[itemId] !== undefined) return map[itemId];
  const shortId = '#' + String(itemId).replace(/^m_[a-z]+_\d+_/, '').replace(/_/g, '-');
  let hostRecipe = '';
  let hostChance = null;
  const recs = state.recipes || [];
  for (let i = 0; i < recs.length; i++) {
    const r = recs[i];
    if (!r) continue;
    const out = (r.outputs || []).find(function (o) { return o && o.item === itemId; });
    if (out) {
      hostRecipe = r.name || '';
      hostChance = out.chance == null ? 1 : Number(out.chance);
      break;
    }
  }
  let tag;
  if (hostRecipe) {
    const pct = hostChance != null && hostChance < 0.999 ? (' ' + (hostChance * 100).toFixed(1) + '%') : '';
    tag = hostRecipe + pct + ' · ' + shortId;
  } else {
    tag = '变体 ' + shortId;
  }
  map[itemId] = tag;
  return tag;
}
export function findRecipe(state, id) {
  if (!state || !id) return null;
  return recipesIndex(state.recipes).byId[id] || null;
}
export function findServer(state, id) {
  if (!state || !id) return null;
  return serversIndex(state.servers)[id] || null;
}
export function skillOf(id) {
  return DATA.skills.find(function (s) { return s.id === id; }) || { id: id, name: id, type: 'craft', color: '#1D6FE0', desc: '' };
}
export function tierOf(id) {
  return DATA.tiers.find(function (t) { return t.id === Number(id); }) || DATA.tiers[0];
}

export function cleanOriginPrefix(origin, fallbackBase) {
  const raw = String(origin || '').trim();
  const stripped = raw.replace(/^(?:用户编辑\s*·\s*原：)+/, '').trim();
  const fallback = String(fallbackBase || '示例').replace(/^(?:用户编辑\s*·\s*原：)+/, '').trim();
  return '用户编辑 · 原：' + (stripped || fallback || '示例');
}

export function shopPriceOf(itemOrId, state) {
  const item = (itemOrId && typeof itemOrId === 'object')
    ? itemOrId
    : (CANON[itemOrId] || findItem(state, itemOrId));
  if (!item || item.token) return null;
  const p = Number(item.shopPrice);
  if (!(p > 0)) return null;
  return { value: round(p, 2), source: item.vendorSource || '主城商店' };
}

export function defaultFixedPrices() {
  const out = {};
  const used = Object.create(null);
  (DATA.recipes || []).forEach(function (r) {
    if (!r || r.kind !== 'craft') return;
    (r.materials || []).forEach(function (m) {
      if (m && m.item) used[m.item] = true;
    });
  });
  Object.keys(used).forEach(function (id) {
    const shop = shopPriceOf(CANON[id]);
    if (shop) {
      out[id] = { v: shop.value, source: shop.source, default: true };
    }
  });
  return out;
}

export function fixedPriceOf(state, itemId) {
  const f = state && state.fixedPrices ? state.fixedPrices[itemId] : null;
  const v = Number(f && typeof f === 'object' ? f.v : f);
  if (!Number.isFinite(v) || !(v > 0)) return null;
  return {
    v: round(v, 2),
    source: String((f && f.source) || '固定'),
    default: !!(f && f.default),
    updatedAt: Number(f && f.updatedAt) || 0
  };
}

function normalizeRecipeEntry(r) {
  const outputs = (Array.isArray(r.outputs) ? r.outputs : [])
    .filter(function (o) { return o && o.item && num(o.qty) > 0; })
    .map(function (o) {
      const out = { item: o.item, qty: round(num(o.qty), 4) };
      if (o.qtyMin != null && Number.isFinite(Number(o.qtyMin))) out.qtyMin = Number(o.qtyMin);
      if (o.qtyMax != null && Number.isFinite(Number(o.qtyMax))) out.qtyMax = Number(o.qtyMax);
      if (o.chance != null && Number.isFinite(Number(o.chance))) {
        out.chance = round(Math.max(0, Math.min(1, Number(o.chance))), 6);
      }
      return out;
    });
  const materials = (Array.isArray(r.materials) ? r.materials : [])
    .filter(function (m) { return m && m.item && num(m.qty) > 0; })
    .map(function (m) { return { item: m.item, qty: round(num(m.qty), 4) }; });
  return Object.assign({}, r, {
    kind: r.kind === 'gather' ? 'gather' : 'craft',
    level: num(r.level) || 1,
    tier: num(r.tier) || 1,
    energy: num(r.energy) || 1,
    fee: num(r.fee),
    outputs: outputs,
    materials: materials
  });
}

export function seedState() {
  return {
    schema: SCHEMA,
    seedVersion: DATA.meta.seedVersion,
    serverId: DATA.servers[0].id,
    servers: cloneServers(DATA.servers),
    items: cloneItems(DATA.items),
    recipes: cloneRecipes(DATA.recipes),
    recipeEdits: {},
    prices: {},
    fixedPrices: defaultFixedPrices(),
    stonePrices: {},
    stoneChances: {},
    stoneRecipeEdits: {},
    stoneCustomRecipes: [],
    marketPrices: {},
    stoneMarketPrices: {},
    marketMeta: null,
    basket: {},
    checkedMats: {},
    stockMats: {},
    favorites: {},
    settings: {
      energyBudget: 3000,
      gatherEnergy: 40,
      craftEnergy: 100,
      basis: 'market',
      taxRate: 0.05,
      taxRateVersion: 1,
      outputQtyMultiplier: 1,
      critRate: 0.1,
      critRateVersion: 2,
      realizableMode: true,
      smartAvoidance: true,
      haptics: true,
      sealDate: '',
      theme: 'peach',
      themeVersion: 5,
      themePicked: false
    },
    seq: { item: 1, recipe: 1 }
  };
}

export function normalize(saved) {
  const base = seedState();
  const state = Object.assign(base, saved || {});
  state.settings = Object.assign({}, base.settings, state.settings || {});
  const validThemes = { peach: true, sticker: true, parchment: true, kawaii: true, jade: true, ink: true };
  if (!saved || !saved.settings || saved.settings.themeVersion !== 5 || !validThemes[state.settings.theme]) {
    state.settings.theme = validThemes[state.settings.theme] ? state.settings.theme : 'peach';
    state.settings.themeVersion = 5;
  }
  if (!saved || !saved.settings || saved.settings.taxRateVersion !== 1) {
    state.settings.taxRate = 0.05;
    state.settings.taxRateVersion = 1;
  }
  if (!saved || !saved.settings || saved.settings.critRateVersion !== 2) {
    if (!(Number(state.settings.critRate) > 0)) {
      state.settings.critRate = 0.1;
    }
    state.settings.critRateVersion = 2;
  }
  if (typeof state.settings.realizableMode !== 'boolean') {
    state.settings.realizableMode = true;
  }
  if (typeof state.settings.smartAvoidance !== 'boolean') {
    state.settings.smartAvoidance = true;
  }
  state.seq = Object.assign({}, base.seq, state.seq || {});
  state.prices = state.prices && typeof state.prices === 'object' ? state.prices : {};
  state.marketPrices = state.marketPrices && typeof state.marketPrices === 'object' ? state.marketPrices : {};
  state.stoneMarketPrices = state.stoneMarketPrices && typeof state.stoneMarketPrices === 'object' ? state.stoneMarketPrices : {};
  state.marketMeta = state.marketMeta && typeof state.marketMeta === 'object' ? state.marketMeta : null;
  state.stonePrices = state.stonePrices && typeof state.stonePrices === 'object' ? state.stonePrices : {};
  state.stoneChances = state.stoneChances && typeof state.stoneChances === 'object' ? state.stoneChances : {};
  state.stoneRecipeEdits = state.stoneRecipeEdits && typeof state.stoneRecipeEdits === 'object' ? state.stoneRecipeEdits : {};
  state.stoneCustomRecipes = Array.isArray(state.stoneCustomRecipes) ? state.stoneCustomRecipes : [];
  state.basket = state.basket && typeof state.basket === 'object' ? state.basket : {};
  state.checkedMats = state.checkedMats && typeof state.checkedMats === 'object' ? state.checkedMats : {};
  const rawStock = state.stockMats && typeof state.stockMats === 'object' ? state.stockMats : {};
  const cleanStock = {};
  Object.keys(rawStock).forEach(function (k) {
    const n = Math.floor(Number(rawStock[k]));
    if (k && Number.isFinite(n) && n > 0) cleanStock[k] = Math.min(999999, n);
  });
  state.stockMats = cleanStock;
  const rawFavs = state.favorites && typeof state.favorites === 'object' ? state.favorites : {};
  const cleanFavs = {};
  Object.keys(rawFavs).forEach(function (k) {
    const v = rawFavs[k];
    if (!k || !v || typeof v !== 'object') return;
    if (k.indexOf('item:') !== 0 && k.indexOf('stone:') !== 0 && k.indexOf('dir:') !== 0) return;
    const tl = Number(v.targetLow);
    const th = Number(v.targetHigh);
    cleanFavs[k] = {
      key: k,
      pinned: !!v.pinned,
      targetLow: Number.isFinite(tl) && tl > 0 ? round(tl, 2) : null,
      targetHigh: Number.isFinite(th) && th > 0 ? round(th, 2) : null,
      addedAt: Number(v.addedAt) || Date.now(),
      meta: v.meta && typeof v.meta === 'object' ? v.meta : null
    };
  });
  state.favorites = cleanFavs;
  if (state.settings.haptics == null) state.settings.haptics = true;
  if (typeof state.settings.sealDate !== 'string') state.settings.sealDate = '';
  if (!Array.isArray(state.servers) || !state.servers.length) state.servers = cloneServers(DATA.servers);
  if (!findServer(state, state.serverId)) state.serverId = state.servers[0].id;

  const rawEdits = saved && saved.recipeEdits && typeof saved.recipeEdits === 'object'
    ? clone(saved.recipeEdits)
    : {};
  if (saved && Array.isArray(saved.recipes)) {
    saved.recipes.forEach(function (r) {
      if (!r || !r.id || r.custom) return;
      if (String(r.origin || '').indexOf('用户编辑') === 0 && !rawEdits[r.id]) {
        rawEdits[r.id] = clone(r);
      }
    });
  }

  const customItems = saved && Array.isArray(saved.items)
    ? saved.items.filter(function (i) { return i && i.custom; })
    : [];
  const customRecipes = saved && Array.isArray(saved.recipes)
    ? saved.recipes.filter(function (r) { return r && r.custom; })
    : [];

  const canonRecipeById = Object.create(null);
  (DATA.recipes || []).forEach(function (r) {
    if (r && r.id) canonRecipeById[r.id] = r;
  });

  const cleanEdits = {};
  Object.keys(rawEdits).forEach(function (id) {
    const canon = canonRecipeById[id];
    const raw = rawEdits[id];
    if (!canon || !raw || typeof raw !== 'object') return;
    const merged = normalizeRecipeEntry(Object.assign({}, clone(canon), clone(raw), {
      id: canon.id,
      custom: false,
      origin: cleanOriginPrefix(raw.origin, canon.origin)
    }));
    if (merged.name && merged.outputs.length > 0) {
      cleanEdits[id] = merged;
    }
  });
  state.recipeEdits = cleanEdits;

  if (saved && (saved.schema !== SCHEMA || saved.seedVersion !== DATA.meta.seedVersion)) {
    if (state.settings && state.settings.gatherEnergy === 20) state.settings.gatherEnergy = 40;
  }
  state.schema = SCHEMA;
  state.seedVersion = DATA.meta.seedVersion;

  state.items = cloneItems(DATA.items).concat(cloneItems(customItems))
    .filter(function (i) { return i && i.id && i.name; });

  state.recipes = cloneRecipes(DATA.recipes).map(function (canon) {
    return cleanEdits[canon.id] ? clone(cleanEdits[canon.id]) : canon;
  }).concat(cloneRecipes(customRecipes)).filter(function (r) {
    return r && r.id && r.name && Array.isArray(r.outputs) && r.outputs.length;
  }).map(normalizeRecipeEntry).filter(function (r) { return r.outputs.length > 0; });

  // 固定价是用户数据：首次缺失时写入默认 40 种金币商店材料，之后不因目录升级重新写回用户删除项。
  if (!saved || saved.fixedPrices == null || typeof saved.fixedPrices !== 'object') {
    state.fixedPrices = defaultFixedPrices();
  } else {
    const validItemIds = Object.create(null);
    state.items.forEach(function (i) { validItemIds[i.id] = true; });
    const cleanFixed = {};
    Object.keys(saved.fixedPrices).forEach(function (id) {
      const f = saved.fixedPrices[id];
      const v = round(f && typeof f === 'object' ? f.v : f, 2);
      if (!Number.isFinite(v) || !(v > 0)) return;
      if (!CANON[id] && !validItemIds[id]) return;
      cleanFixed[id] = {
        v: v,
        source: String((f && f.source) || '手动'),
        default: !!(f && f.default),
        updatedAt: Number(f && f.updatedAt) || 0
      };
    });
    state.fixedPrices = cleanFixed;
  }

  return state;
}

export function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function seedPrice(serverId, item) {
  if (!item) return 0;
  const canonical = (!item.custom && CANON[item.id]) ? CANON[item.id] : item;
  const bucket = !item.custom && DATA.serverPrices && DATA.serverPrices[serverId];
  const actual = bucket && Number(bucket[canonical.id]);
  if (actual > 0) return round(actual, 2);
  if (!(canonical.base > 0)) return 0;
  const known = DATA.servers.some(function (s) { return s.id === serverId; });
  if (serverId === 's_mengjiangnan' || known) return round(canonical.base, 2);
  const h = hash(serverId + '|' + canonical.id);
  const jitter = 0.96 + (h % 800) / 10000;
  const skillFactor = 0.96 + (hash(serverId + '|' + canonical.skillId) % 700) / 10000;
  return round(canonical.base * jitter * skillFactor, 2);
}

/**
 * 云端行情是否比包内目录新。
 *
 * 小程序升级后，本地 storage 里可能还留着上一版云端的 marketPrices；
 * 如果只更新包内 catalog，旧云端价会继续覆盖新包内价。这里统一按
 * marketMeta.priceUpdatedAt 与包内 priceUpdatedAt 比较，旧的直接忽略。
 */
export function isMarketFresh(state) {
  const catalogAt = Number.isFinite(SEED_TS) ? SEED_TS : 0;
  const marketAt = state && state.marketMeta ? Date.parse(state.marketMeta.priceUpdatedAt || '') : NaN;
  if (!catalogAt) return Number.isFinite(marketAt);
  return Number.isFinite(marketAt) && marketAt >= catalogAt;
}

export function priceOf(state, itemId, serverId) {
  serverId = serverId || state.serverId;
  const item = findItem(state, itemId);
  const bucket = state.prices[serverId] || {};
  const stored = bucket[itemId];
  if (stored && Number.isFinite(Number(stored.v))) {
    return { v: Number(stored.v), t: stored.t || SEED_TS, user: true, seed: false, missing: false };
  }
  const marketBucket = state.marketPrices && state.marketPrices[serverId];
  const market = marketBucket && marketBucket[itemId];
  if (market != null && Number.isFinite(Number(market)) && isMarketFresh(state)) {
    const mt = Date.parse(state.marketMeta.priceUpdatedAt || '');
    return {
      v: Number(market), t: Number.isFinite(mt) ? mt : SEED_TS,
      user: false, seed: false, market: true, quote: true, missing: false
    };
  }
  const v = seedPrice(serverId, item);
  const q = item && DATA.serverPrices && DATA.serverPrices[serverId] && DATA.serverPrices[serverId][item.id];
  return { v: v, t: SEED_TS, user: false, seed: true, quote: q != null, missing: !(v > 0) };
}

export function priceForCalc(state, itemId, serverId) {
  const f = fixedPriceOf(state, itemId);
  if (f) {
    return {
      v: f.v, t: f.updatedAt || SEED_TS, user: false, seed: false,
      missing: false, fixed: true, fixedSource: f.source, quote: false
    };
  }
  return priceOf(state, itemId, serverId);
}

function outputQuantity(o, state, applyModifiers, critOverride) {
  const min = Number(o.qtyMin), max = Number(o.qtyMax);
  const base = min > 0 && max > min ? (min + max) / 2 : num(o.qty);
  const chance = o.chance == null ? 1 : Math.max(0, Math.min(1, num(o.chance)));
  const s = (state && state.settings) || {};
  const mult = Number(s.outputQtyMultiplier);
  const rawCrit = critOverride != null ? Number(critOverride) : Number(s.critRate);
  const m = applyModifiers === false ? 1 : Number.isFinite(mult) && mult > 0 ? Math.min(5, mult) : 1;
  const c = applyModifiers === false ? 0 : Number.isFinite(rawCrit) && rawCrit > 0 ? Math.min(1, rawCrit) : 0;
  const adjusted = base * m * (1 + c);
  return { qty: base, effectiveQty: adjusted, chance: chance, expectedQty: adjusted * chance };
}

export function unitCost(state, itemId, opts, stack) {
  opts = opts || {};
  const serverId = opts.serverId || state.serverId;
  const market = priceOf(state, itemId, serverId);
  const fixed = fixedPriceOf(state, itemId);
  if (fixed) {
    return {
      value: fixed.v, market: market.v, source: 'fixed', recipeId: null,
      missing: false, seed: false, fixed: true, fixedSource: fixed.source
    };
  }
  const marketBase = {
    value: market.v, market: market.v, source: 'market', recipeId: null,
    missing: !!market.missing, seed: market.seed, manual: !!market.user
  };
  const shop = shopPriceOf(itemId, state);
  let base = marketBase;
  if (shop && !market.user && (opts.basis !== 'min' || shop.value <= market.v || !(market.v > 0))) {
    base = {
      value: shop.value, market: market.v, source: 'vendor', recipeId: null,
      missing: false, seed: false, vendor: true, vendorSource: shop.source,
      shop: shop.value, manual: false
    };
  }
  if (opts.basis !== 'min') return base;
  stack = stack || [];
  if (stack.indexOf(itemId) !== -1) return base;
  const producers = recipesIndex(state.recipes).producersByItem[itemId];
  if (!producers || !producers.length) return base;
  const nextStack = stack.concat(itemId);
  const subOpts = Object.assign({}, opts, { forMaterialCost: true });
  let best = null;
  producers.forEach(function (r) {
    const c = calcRecipe(state, r, subOpts, nextStack);
    if (c.missingMaterials) return;
    const outQty = r.outputs.reduce(function (sum, o) { return sum + (o.item === itemId ? outputQuantity(o, state, true, opts.critRate).expectedQty : 0); }, 0);
    if (!(outQty > 0)) return;
    const unit = c.totalCost / outQty;
    if (!best || unit < best.value) {
      best = { value: unit, market: market.v, source: 'craft', recipeId: r.id, missing: false, seed: false };
    }
  });
  if (best && (base.missing || best.value < base.value - 1e-9)) return best;
  return base;
}

export function calcRecipe(state, recipe, opts, stack) {
  opts = opts || {};
  const serverId = opts.serverId || state.serverId;
  const isGather = recipe.kind === 'gather';
  const materials = [];
  let materialCost = 0;
  let missingMaterials = 0;
  if (!isGather) {
    (recipe.materials || []).forEach(function (m) {
      const item = findItem(state, m.item);
      const uc = unitCost(state, m.item, opts, stack);
      const sub = uc.value * m.qty;
      materialCost += sub;
      if (uc.missing) missingMaterials++;
      materials.push({
        itemId: m.item, name: item ? item.name : m.item, qty: m.qty,
        unit: uc.value, sub: sub, market: uc.market,
        source: uc.source, recipeId: uc.recipeId, missing: uc.missing, seed: uc.seed,
        vendor: !!uc.vendor, vendorSource: uc.vendorSource || null,
        token: !!(item && item.token),
        fixed: !!uc.fixed, fixedSource: uc.fixedSource || null,
        shop: uc.shop != null ? uc.shop : null, manual: !!uc.manual
      });
    });
  }
  const fee = num(recipe.fee);
  const totalCost = materialCost + fee;
  const circ = circulationOf(recipe, serverId);
  const outputs = [];
  let outputValueGross = 0;
  let outputValueGross0 = 0;
  let missingOutputs = 0;
  let emptyBook = false;
  (recipe.outputs || []).forEach(function (o, idx) {
    const item = findItem(state, o.item);
    const p = priceForCalc(state, o.item, serverId);
    const output = outputQuantity(o, state, !isGather, opts.critRate);
    const output0 = outputQuantity(o, state, !isGather, 0);
    const sub = p.v * output.expectedQty;
    const sub0 = p.v * output0.expectedQty;
    const missing = p.missing && output.expectedQty > 0;
    outputValueGross += sub;
    outputValueGross0 += sub0;
    if (missing) missingOutputs++;
    if (!isGather && idx === 0 && !p.fixed && isEmptyBookQuote(p, circ)) emptyBook = true;
    outputs.push({
      itemId: o.item, name: item ? item.name : o.item, ...output,
      qtyMin: o.qtyMin, qtyMax: o.qtyMax, unit: p.v, sub: sub,
      missing: missing, seed: p.seed,
      fixed: !!p.fixed, fixedSource: p.fixedSource || null, manual: !!p.user
    });
  });
  const energy = num(recipe.energy);
  const rawTaxRate = Number(state.settings && state.settings.taxRate);
  const taxRate = Number.isFinite(rawTaxRate) ? Math.max(0, Math.min(1, rawTaxRate)) : 0.05;
  const tax = outputValueGross * taxRate;
  const paperOutputValue = outputValueGross - tax;
  const paperProfit = paperOutputValue - totalCost;
  const paperPerEnergy = energy > 0 ? paperProfit / energy : null;

  const slipRate = (!isGather && !opts.forMaterialCost) ? (circ.slip || 0) : 0;
  const realOutputValue = paperOutputValue * (1 + slipRate);
  const slippageCost = paperOutputValue - realOutputValue;
  const realProfit = realOutputValue - totalCost;
  const realPerEnergy = energy > 0 ? realProfit / energy : null;

  const paperOutputValue0 = outputValueGross0 * (1 - taxRate);
  const realOutputValue0 = paperOutputValue0 * (1 + slipRate);
  const paperBreakEvenCrit = (!isGather && paperOutputValue0 > 0)
    ? Math.max(0, totalCost / paperOutputValue0 - 1)
    : null;
  const realBreakEvenCrit = (!isGather && realOutputValue0 > 0)
    ? Math.max(0, totalCost / realOutputValue0 - 1)
    : null;

  const useRealizable = opts.forMaterialCost
    ? false
    : (opts.realizableMode != null
        ? !!opts.realizableMode
        : (state.settings && state.settings.realizableMode !== false));

  const outputValue = useRealizable ? realOutputValue : paperOutputValue;
  const profit = useRealizable ? realProfit : paperProfit;
  const perEnergy = useRealizable ? realPerEnergy : paperPerEnergy;
  const breakEvenCrit = useRealizable ? realBreakEvenCrit : paperBreakEvenCrit;

  return {
    materials: materials, materialCost: materialCost, missingMaterials: missingMaterials,
    fee: fee, totalCost: totalCost, outputs: outputs, outputValueGross: outputValueGross,
    taxRate: taxRate, tax: tax, outputValue: outputValue,
    missingOutputs: missingOutputs, missing: missingMaterials + missingOutputs > 0,
    profit: profit, energy: energy, perEnergy: perEnergy,
    margin: totalCost > 0 && outputValue > 0 ? profit / outputValue : null,
    roi: totalCost > 0 ? profit / totalCost : null,
    circ: circ,
    emptyBook: emptyBook,
    slipRate: slipRate,
    slippageCost: slippageCost,
    realizableMode: useRealizable,
    paperOutputValue: paperOutputValue,
    paperProfit: paperProfit,
    paperPerEnergy: paperPerEnergy,
    realOutputValue: realOutputValue,
    realProfit: realProfit,
    realPerEnergy: realPerEnergy,
    paperBreakEvenCrit: paperBreakEvenCrit,
    realBreakEvenCrit: realBreakEvenCrit,
    breakEvenCrit: breakEvenCrit
  };
}

export function rowsOf(state, opts) {
  opts = opts || {};
  const serverId = opts.serverId || state.serverId;
  const basis = opts.basis || 'market';
  const critKey = opts.critRate != null ? String(opts.critRate) : 's';
  const realKey = opts.realizableMode != null ? (opts.realizableMode ? '1' : '0') : 's';
  let bucket = state && typeof state === 'object' ? rowsCache.get(state) : null;
  const key = serverId + '|' + basis + '|' + critKey + '|' + realKey;
  if (bucket && bucket[key]) return bucket[key];
  const calcOpts = {
    serverId: serverId,
    basis: basis,
    critRate: opts.critRate,
    realizableMode: opts.realizableMode
  };
  const res = state.recipes.map(function (recipe) {
    const calc = calcRecipe(state, recipe, calcOpts);
    const skill = skillOf(recipe.skillId);
    const tier = tierOf(recipe.tier);
    const outputNames = recipe.outputs.map(function (o) {
      const item = findItem(state, o.item);
      const isRange = o.qtyMin != null && o.qtyMax != null && o.qtyMax > o.qtyMin;
      const avg = isRange ? (Number(o.qtyMin) + Number(o.qtyMax)) / 2 : Number(o.qty);
      const avgText = Number.isInteger(avg) ? String(avg) : avg.toFixed(1);
      const q = isRange
        ? o.qtyMin + '~' + o.qtyMax + '（均 ' + avgText + '）'
        : (o.qty > 1 ? String(o.qty) : '');
      const chance = o.chance == null ? 1 : Number(o.chance);
      const c = chance < 0.999 ? '（' + (chance * 100).toFixed(chance < 0.1 ? 1 : 0) + '%）' : '';
      return (item ? item.name : o.item) + (q ? ' ×' + q : '') + c;
    }).join(' + ');
    return {
      recipe: recipe, calc: calc, skill: skill, tier: tier,
      outputNames: outputNames, type: recipe.kind === 'gather' ? 'gather' : 'craft'
    };
  });
  if (state && typeof state === 'object') {
    if (!bucket) { bucket = Object.create(null); rowsCache.set(state, bucket); }
    bucket[key] = res;
  }
  return res;
}

export function statsOf(state, serverId) {
  serverId = serverId || state.serverId;
  let bucket = state && typeof state === 'object' ? statsCache.get(state) : null;
  if (bucket && bucket[serverId]) return bucket[serverId];
  let user = 0, fixed = 0, market = 0, quote = 0, seed = 0, missing = 0;
  state.items.forEach(function (i) {
    const p = priceForCalc(state, i.id, serverId);
    if (p.user) user++;
    else if (p.fixed) fixed++;
    else if (p.market) market++;
    // 包内 serverPrices 是 JX3BOX 本服报价；不能再算成「示例价」。
    else if (p.quote) quote++;
    else if (p.v > 0) seed++;
    else missing++;
  });
  const res = {
    total: state.items.length, user: user, fixed: fixed, market: market, quote: quote,
    quoted: market + quote + fixed, seed: seed, missing: missing,
    calibrated: state.items.length ? user / state.items.length : 0
  };
  if (state && typeof state === 'object') {
    if (!bucket) { bucket = Object.create(null); statsCache.set(state, bucket); }
    bucket[serverId] = res;
  }
  return res;
}

export function median(values) {
  const arr = values.filter(function (v) { return Number.isFinite(v); }).sort(function (a, b) { return a - b; });
  if (!arr.length) return null;
  const mid = Math.floor(arr.length / 2);
  return arr.length % 2 ? arr[mid] : (arr[mid - 1] + arr[mid]) / 2;
}

export function avg(values) {
  const arr = values.filter(function (v) { return Number.isFinite(v); });
  if (!arr.length) return null;
  return arr.reduce(function (s, v) { return s + v; }, 0) / arr.length;
}

export function simulate(rows, budget) {
  const totalBudget = Math.max(0, num(budget));
  const rawPool = rows.filter(function (r) {
    return !r.calc.missing && !r.calc.emptyBook && r.calc.perEnergy > 0 && r.calc.energy > 0;
  });
  const liquidPool = rawPool.filter(function (r) {
    const tier = r.calc.circ && r.calc.circ.tier;
    return !tier || tier === 'A' || tier === 'B' || tier === 'S' || tier === 'Z' || tier === 'G' || tier === 'U';
  });
  const pool = (liquidPool.length ? liquidPool : rawPool).slice().sort(function (a, b) {
    return b.calc.perEnergy - a.calc.perEnergy;
  });
  let remaining = totalBudget;
  let profit = 0, used = 0;
  const allocations = [];
  pool.forEach(function (r) {
    if (remaining < r.calc.energy) return;
    const tier = r.calc.circ && r.calc.circ.tier;
    const capEnergy = tier === 'B' ? Math.max(r.calc.energy, Math.floor(totalBudget * 0.15)) : remaining;
    const n = Math.floor(Math.min(remaining, capEnergy) / r.calc.energy);
    if (n <= 0) return;
    const e = n * r.calc.energy;
    const p = n * r.calc.profit;
    allocations.push({ row: r, count: n, energy: e, profit: p });
    remaining -= e;
    profit += p;
    used += e;
  });
  return { budget: totalBudget, profit: profit, used: used, remaining: remaining, allocations: allocations };
}

export function filterRows(rows, p) {
  p = p || {};
  const type = p.type || 'all';
  const skillId = p.skillId || '';
  const tierId = p.tier || '';
  const q = (p.q || '').trim();
  return rows.filter(function (r) {
    if (type !== 'all' && r.type !== type) return false;
    if (skillId && r.recipe.skillId !== skillId) return false;
    if (tierId && String(r.recipe.tier) !== String(tierId)) return false;
    if (p.onlyProfit && !(r.calc.profit > 0 && !r.calc.missing)) return false;
    if (p.complete && r.calc.missing) return false;
    if (q) {
      const hay = r.recipe.name + ' ' + r.outputNames + ' ' + r.skill.name;
      if (hay.toLowerCase().indexOf(q.toLowerCase()) === -1) return false;
    }
    return true;
  });
}

export function sortRows(rows, sort, dir) {
  const key = sort || 'perEnergy';
  const mul = dir === 'asc' ? 1 : -1;
  return rows.slice().sort(function (a, b) {
    let av, bv;
    if (key === 'name') { av = a.recipe.name; bv = b.recipe.name; }
    else if (key === 'cost') { av = a.calc.totalCost; bv = b.calc.totalCost; }
    else if (key === 'output') { av = a.calc.outputValue; bv = b.calc.outputValue; }
    else if (key === 'profit') { av = a.calc.profit; bv = b.calc.profit; }
    else { av = a.calc.missing ? null : a.calc.perEnergy; bv = b.calc.missing ? null : b.calc.perEnergy; }
    if (av == null && bv == null) return 0;
    if (av == null) return 1;
    if (bv == null) return -1;
    if (typeof av === 'string') return compareZh(av, bv) * mul;
    return (av - bv) * mul;
  });
}

export function serverSpreads(state) {
  if (state && typeof state === 'object') {
    const cached = spreadsCache.get(state);
    if (cached) return cached;
  }
  const out = [];
  state.items.forEach(function (it) {
    const ps = state.servers.map(function (s) { return { server: s, price: priceOf(state, it.id, s.id).v }; })
      .filter(function (x) { return x.price > 0; });
    if (ps.length < 2) return;
    ps.sort(function (a, b) { return a.price - b.price; });
    const min = ps[0], max = ps[ps.length - 1];
    if (min.price <= 0) return;
    const ratio = (max.price - min.price) / min.price;
    if (ratio >= 0.12) out.push({ item: it, min: min, max: max, ratio: ratio });
  });
  const sorted = out.sort(function (a, b) { return b.ratio - a.ratio; });
  if (state && typeof state === 'object') spreadsCache.set(state, sorted);
  return sorted;
}

export function spreadBySkill(state, skillId) {
  const rows = rowsOf(state, {});
  return rows.filter(function (r) { return r.recipe.skillId === skillId; });
}
