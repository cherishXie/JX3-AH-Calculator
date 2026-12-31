import { createContext, useContext, useEffect, useRef } from 'react';
import { computeBasket } from './basket';
import { findItem, findRecipe, findServer, priceOf, priceForCalc } from './engine';
import { findDirItem, dirPriceOf } from './marketCatalog';
import { stonePrice } from './stones';
import { fmt, fmtWan } from './format';

export const ShareContext = createContext(null);

/**
 * 在页面内声明当前页的动态分享配置（转发给好友 & 分享到朋友圈）。
 * 由外层 withTheme 统一注册唯一的 Taro 分享生命周期，避免同页多 hook 覆盖。
 */
export function usePageShare(getter) {
  const shareRef = useContext(ShareContext);
  const latestRef = useRef(getter);
  latestRef.current = getter;

  useEffect(function () {
    if (!shareRef) return;
    const wrapper = function (payload) {
      return typeof latestRef.current === 'function' ? latestRef.current(payload) : null;
    };
    shareRef.current = wrapper;
    return function () {
      if (shareRef.current === wrapper) shareRef.current = null;
    };
  }, [shareRef]);
}

export function buildQuery(params) {
  if (!params || typeof params !== 'object') return '';
  const parts = [];
  Object.keys(params).forEach(function (key) {
    const val = params[key];
    if (val === undefined || val === null || val === '') return;
    parts.push(encodeURIComponent(key) + '=' + encodeURIComponent(String(val)));
  });
  return parts.join('&');
}

export function buildPath(route, params) {
  const clean = String(route || '/pages/overview/index');
  const normalized = clean.charAt(0) === '/' ? clean : '/' + clean;
  const q = buildQuery(params);
  if (!q) return normalized;
  return normalized + (normalized.indexOf('?') === -1 ? '?' : '&') + q;
}

export function encodeSharedBasket(state) {
  const basket = (state && state.basket) || {};
  const parts = [];
  const keys = Object.keys(basket);
  for (let i = 0; i < keys.length; i++) {
    const rid = keys[i];
    const count = Math.round(Number(basket[rid]) || 0);
    if (count <= 0) continue;
    const recipe = findRecipe(state, rid);
    if (!recipe || recipe.custom) continue;
    parts.push(rid + ':' + Math.min(999, count));
    if (parts.length >= 10) break;
  }
  return parts.join(',');
}

export function parseSharedBasket(raw, state) {
  const map = {};
  const items = [];
  if (!raw || !state) return { map: map, items: items };

  let text = String(raw || '').trim();
  try {
    text = decodeURIComponent(text);
  } catch (e) { /* 原样解析 */ }
  if (!text) return { map: map, items: items };

  const segs = text.split(',');
  for (let i = 0; i < segs.length; i++) {
    if (items.length >= 12) break;
    const seg = segs[i].trim();
    if (!seg) continue;
    const idx = seg.lastIndexOf(':');
    if (idx <= 0) continue;
    const rid = seg.slice(0, idx).trim();
    const rawCount = Number(seg.slice(idx + 1).trim());
    if (!rid || !Number.isFinite(rawCount) || rawCount <= 0) continue;
    const recipe = findRecipe(state, rid);
    if (!recipe) continue;
    const count = Math.max(1, Math.min(999, Math.round(rawCount)));
    if (!map[rid]) items.push({ recipe: recipe, count: count });
    map[rid] = count;
  }
  return { map: map, items: items };
}

export function buildBasketSharePayload(state) {
  const server = findServer(state, state && state.serverId) || { name: '本服' };
  const summary = computeBasket(state);
  const encoded = encodeSharedBasket(state);
  const entries = summary.entries || [];
  let title;

  if (entries.length) {
    const firstName = entries[0].recipe.name;
    const tail = entries.length > 1 ? '等 ' + entries.length + ' 项' : '';
    const profitStr = summary.totalProfit >= 0
      ? '预计净赚 +' + fmtWan(summary.totalProfit, 2) + '金'
      : '预计盈亏 ' + fmtWan(summary.totalProfit, 2) + '金';
    title = '【' + server.name + '】今日备料单：' + firstName + tail + ' · ' + profitStr;
  } else {
    title = '【' + server.name + '】精力做什么 · 今日备料单与交易行采购清单';
  }

  const params = { server: state && state.serverId };
  if (encoded) params.basket = encoded;
  return {
    title: title,
    path: buildPath('/pages/overview/index', params)
  };
}

export function encodeSharedWatchlist(state) {
  const favs = (state && state.favorites) || {};
  const keys = Object.keys(favs).filter(function (k) {
    if (k.indexOf('item:') === 0) {
      const it = findItem(state, k.slice(5));
      return !!(it && !it.custom);
    }
    if (k.indexOf('stone:') === 0) {
      const lvl = Number(k.slice(6));
      return Number.isInteger(lvl) && lvl >= 1 && lvl <= 8;
    }
    if (k.indexOf('dir:') === 0) {
      return /^[A-Za-z0-9_-]{1,64}$/.test(k.slice(4));
    }
    return false;
  });
  return keys.slice(0, 12).join(',');
}

export function parseSharedWatchlist(raw, state) {
  const keys = [];
  if (!raw || !state) return { keys: keys };
  let text = String(raw || '').trim();
  try { text = decodeURIComponent(text); } catch (e) { /* 原样解析 */ }
  if (!text) return { keys: keys };
  const segs = text.split(',');
  for (let i = 0; i < segs.length; i++) {
    if (keys.length >= 12) break;
    const k = segs[i].trim();
    if (!k || keys.indexOf(k) !== -1) continue;
    if (k.indexOf('item:') === 0 && findItem(state, k.slice(5))) keys.push(k);
    else if (k.indexOf('stone:') === 0) {
      const lvl = Number(k.slice(6));
      if (Number.isInteger(lvl) && lvl >= 1 && lvl <= 8) keys.push('stone:' + lvl);
    } else if (k.indexOf('dir:') === 0 && /^[A-Za-z0-9_-]{1,64}$/.test(k.slice(4))) {
      keys.push(k);
    }
  }
  return { keys: keys };
}

export function buildWatchlistSharePayload(state) {
  const server = findServer(state, state && state.serverId) || { name: '本服' };
  const encoded = encodeSharedWatchlist(state);
  const keys = encoded ? encoded.split(',') : [];
  const favs = (state && state.favorites) || {};
  let title;
  if (keys.length) {
    const previews = keys.slice(0, 2).map(function (k) {
      if (k.indexOf('stone:') === 0) {
        const lvl = Number(k.slice(6));
        const sp = stonePrice(state, state.serverId, lvl);
        return lvl + '级石' + (sp.missing ? '' : ' ' + fmt(sp.v, 0) + '金');
      }
      if (k.indexOf('dir:') === 0) {
        const rawId = k.slice(4);
        const dirIt = findDirItem(rawId);
        const meta = favs[k] && favs[k].meta;
        const nm = (dirIt && dirIt.name) || (meta && meta.name) || rawId;
        const p = dirIt ? dirPriceOf(state, dirIt, state.serverId) : null;
        return nm + (p && !p.missing ? ' ' + fmt(p.v, p.v >= 100 ? 0 : 1) + '金' : '');
      }
      const it = findItem(state, k.slice(5));
      const p = priceForCalc(state, k.slice(5), state.serverId);
      return (it ? it.name : '') + (p.missing ? '' : ' ' + fmt(p.v, p.v >= 100 ? 0 : 1) + '金');
    }).filter(Boolean).join('、');
    const tail = keys.length > 2 ? ' 等 ' + keys.length + ' 项' : '';
    title = '【' + server.name + '】我的关注物价：' + previews + tail;
  } else {
    title = '【' + server.name + '】精力做什么 · 物品收藏关注看板';
  }
  const params = { server: state && state.serverId, tab: 'fav' };
  if (encoded) params.watch = encoded;
  return {
    title: title,
    path: buildPath('/pages/prices/index', params)
  };
}

function normalizeRoute(route) {
  const clean = String(route || '').split('?')[0].replace(/^\/+/, '');
  if (!clean || clean === 'pages/guide/index' || clean === 'pages/settings/index') {
    return '/pages/overview/index';
  }
  return '/' + clean;
}

export function buildDefaultSharePayload(state, router) {
  const server = findServer(state, state && state.serverId) || { name: '本服' };
  const route = normalizeRoute(router && router.path);
  const serverId = state && state.serverId;
  return {
    title: '【' + server.name + '】精力做什么 · 剑网3 苍生铸世生活技艺与五行石收益计算器',
    path: buildPath(route, { server: serverId }),
    query: buildQuery({ server: serverId })
  };
}

export function resolveShareAppMessage(getter, res, router, state) {
  const target = res && res.target;
  const targetId = target && target.id ? String(target.id) : '';
  const targetShare = target && target.dataset ? target.dataset.share : '';
  if (res && res.from === 'button' && (targetId.indexOf('share-basket') === 0 || targetShare === 'basket')) {
    return buildBasketSharePayload(state);
  }
  if (res && res.from === 'button' && (targetId.indexOf('share-watchlist') === 0 || targetShare === 'watchlist')) {
    return buildWatchlistSharePayload(state);
  }

  const fallback = buildDefaultSharePayload(state, router);
  const custom = typeof getter === 'function' ? getter(res || { from: 'menu' }) : null;
  if (!custom || typeof custom !== 'object') {
    return { title: fallback.title, path: fallback.path };
  }

  const title = custom.title ? String(custom.title) : fallback.title;
  const rawPath = custom.path ? String(custom.path) : fallback.path;
  const path = rawPath.charAt(0) === '/' ? rawPath : '/' + rawPath;
  const out = { title: title, path: path };
  if (custom.imageUrl) out.imageUrl = custom.imageUrl;
  return out;
}

export function resolveShareTimeline(getter, router, state) {
  const fallback = buildDefaultSharePayload(state, router);
  const custom = typeof getter === 'function' ? getter({ from: 'timeline' }) : null;
  if (!custom || typeof custom !== 'object') {
    return { title: fallback.title, query: fallback.query };
  }

  const title = custom.title ? String(custom.title) : fallback.title;
  let query = '';
  if (custom.query != null) {
    query = String(custom.query).replace(/^\?+/, '');
  } else if (custom.path) {
    const idx = String(custom.path).indexOf('?');
    query = idx >= 0 ? String(custom.path).slice(idx + 1) : '';
  } else {
    query = fallback.query;
  }

  const out = { title: title, query: query };
  if (custom.imageUrl) out.imageUrl = custom.imageUrl;
  return out;
}
