/* =========================================================================
   精力做什么 · 物品收藏与自选物价看板计算引擎
   覆盖：561 核心物品 (item:*) + 1–8 级五行石 (stone:*) + 556 分包行情目录 (dir:*)
   ========================================================================= */
import { findItem, priceOf, priceForCalc, rowsOf, skillOf, isMarketFresh } from './engine';
import { getMarketCatalog, dirPriceOf, findDirItem, dirMetaOf } from './marketCatalog';
import { stoneLevelInfo, stonePrice } from './stones';
import { buildPoints, filterPoints, seriesOf, summarizeItemPoints, trendItem } from './trends';
import { getSparklineUri } from './icons';
import { fmt } from './format';

export function favKeyOf(kind, id) {
  if (kind === 'stone') return 'stone:' + Number(id);
  if (kind === 'dir') return 'dir:' + String(id);
  return 'item:' + String(id);
}

export function isFavorited(state, key) {
  return !!(state && state.favorites && key && state.favorites[key]);
}

export function getFavoriteEntry(state, key) {
  return (state && state.favorites && key && state.favorites[key]) || null;
}

export function fmtCompact(v) {
  const n = Number(v);
  if (!Number.isFinite(n)) return '—';
  if (n >= 1000) return fmt(n, 0);
  if (n >= 100) return fmt(n, 1);
  return fmt(n, 2);
}

export function buildTrendContext(serverId, trendData) {
  if (!trendData || !Array.isArray(trendData.days) || !trendData.days.length) {
    return { points7d: [], points24h: [], hasServerQuotes: false };
  }
  const points7d = buildPoints(serverId, trendData);
  const points24h = filterPoints(points7d, '24h');
  let hasServerQuotes = false;
  for (let i = 0; i < points7d.length; i++) {
    if (points7d[i].quoteCount > 0 || points7d[i].stoneCount > 0) {
      hasServerQuotes = true;
      break;
    }
  }
  return { points7d: points7d, points24h: points24h, hasServerQuotes: hasServerQuotes };
}

function downsample(values, maxPts) {
  if (values.length <= maxPts) return values;
  const out = [];
  const step = (values.length - 1) / (maxPts - 1);
  for (let i = 0; i < maxPts; i++) {
    out.push(values[Math.round(i * step)]);
  }
  return out;
}

function sourceInfo(p, isStone, isDir) {
  if (p.missing) return { text: '缺价', cls: 'neg' };
  if (p.user) return { text: '已核', cls: 'stamp' };
  if (p.fixed) return { text: '固定', cls: 'gold' };
  if (p.market) return { text: '云端', cls: 'info' };
  if (isStone) return { text: '五行石', cls: 'info' };
  if (isDir) return { text: '目录', cls: 'info' };
  if (p.quote) return { text: '报价', cls: 'info' };
  return { text: '示例', cls: 'warn' };
}

function resolveDirPrice(state, rawId, meta) {
  const serverId = state.serverId;
  const cat = getMarketCatalog();
  const dirItem = findDirItem(rawId, cat);
  if (dirItem) {
    return dirPriceOf(state, dirItem, serverId, cat);
  }
  const userBucket = (state.prices && state.prices[serverId]) || {};
  const stored = userBucket[rawId];
  if (stored && Number.isFinite(Number(stored.v)) && Number(stored.v) >= 0) {
    const v = Number(stored.v);
    return { v: v, user: true, missing: false };
  }
  const mBucket = state.marketPrices && state.marketPrices[serverId];
  const mVal = mBucket && mBucket[rawId];
  if (mVal != null && Number.isFinite(Number(mVal)) && Number(mVal) > 0 && isMarketFresh(state)) {
    return { v: Number(mVal), market: true, quote: true, missing: false };
  }
  // 仅当缓存 meta 与当前区服一致时才使用其 quote，防止切服后串用旧区服价格
  const quote = meta && meta.serverId === serverId && Number(meta.quote);
  if (Number.isFinite(quote) && quote > 0) {
    return { v: quote, quote: true, missing: false };
  }
  const base = meta && Number(meta.base);
  if (Number.isFinite(base) && base > 0) {
    return { v: base, seed: true, missing: false };
  }
  return { v: 0, missing: true };
}

function resolveEntry(state, entry, trendCtx, themeMeta, opts) {
  if (!entry || !entry.key) return null;
  const withSpark = !(opts && opts.withSpark === false);
  const key = entry.key;
  let kind = 'item';
  let rawId = '';
  let name = '';
  let sub = '';
  let group = 'material';
  let badgeChar = '材';
  let candyIdx = 1;
  let p = null;
  let trendKey = '';
  let kpTarget = null;

  if (key.indexOf('stone:') === 0) {
    const lvl = Number(key.slice(6));
    if (!Number.isInteger(lvl) || lvl < 1 || lvl > 8) return null;
    kind = 'stone';
    rawId = String(lvl);
    const info = stoneLevelInfo(lvl);
    p = stonePrice(state, state.serverId, lvl);
    name = lvl + '级五行石';
    sub = '五行石 · ' + (p.user ? '本服已校' : p.market ? '云端报价' : '本服报价');
    group = 'other';
    badgeChar = '石';
    candyIdx = 5;
    trendKey = 'stone:' + lvl;
    kpTarget = { kind: 'stone', id: lvl, name: info.name || name };
  } else if (key.indexOf('dir:') === 0) {
    rawId = key.slice(4);
    const coreHit = findItem(state, rawId);
    if (coreHit) {
      kind = 'item';
      p = priceForCalc(state, rawId, state.serverId);
      const sk = skillOf(coreHit.skillId);
      const isProd = coreHit.kind === 'product';
      name = coreHit.name;
      sub = sk.name + ' · ' + (isProd ? '成品' : '材料');
      group = isProd ? 'product' : 'material';
      badgeChar = isProd ? '品' : '材';
      candyIdx = isProd ? 2 : 1;
      trendKey = 'item:' + rawId;
      kpTarget = { kind: 'item', id: rawId, name: name };
    } else {
      kind = 'dir';
      const cat = getMarketCatalog();
      const dirItem = findDirItem(rawId, cat);
      const liveMeta = dirItem ? dirMetaOf(dirItem, state.serverId, cat) : (entry.meta || {});
      const meta = Object.assign({}, entry.meta || {}, liveMeta);
      p = resolveDirPrice(state, rawId, meta);
      name = meta.name || rawId;
      sub = (meta.categoryName || '行情目录') + (meta.tierName ? ' · ' + meta.tierName : '');
      group = 'other';
      badgeChar = '目';
      candyIdx = 3;
      trendKey = '';
      const refBase = Number(meta.quote) > 0 && (!meta.serverId || meta.serverId === state.serverId)
        ? Number(meta.quote)
        : (Number(meta.base) > 0 ? Number(meta.base) : 10);
      kpTarget = { kind: 'dir', id: rawId, name: name, base: refBase, meta: meta };
    }
  } else {
    rawId = key.indexOf('item:') === 0 ? key.slice(5) : key;
    const item = findItem(state, rawId);
    if (!item) return null;
    kind = 'item';
    p = priceForCalc(state, rawId, state.serverId);
    const sk = skillOf(item.skillId);
    const isProd = item.kind === 'product';
    name = item.name;
    sub = sk.name + ' · ' + (isProd ? '成品' : '材料');
    group = isProd ? 'product' : 'material';
    badgeChar = isProd ? '品' : '材';
    candyIdx = isProd ? 2 : 1;
    trendKey = 'item:' + rawId;
    kpTarget = { kind: 'item', id: rawId, name: name };
  }

  // 24h 走势折线 + 7 日高低分位游标
  let change24Pct = null;
  let low7d = null;
  let high7d = null;
  let pos7dPct = null;
  let targetThresholdPct = null;
  let targetThresholdLabel = '';
  let sparkUri = '';

  if (trendKey && trendCtx && trendCtx.points7d && trendCtx.points7d.length) {
    const tItem = trendItem(trendKey);
    if (tItem) {
      const sumOpts = trendCtx.hasServerQuotes ? { quotesOnly: true } : undefined;
      const sum24 = summarizeItemPoints(trendCtx.points24h, tItem, sumOpts);
      const sum7d = summarizeItemPoints(trendCtx.points7d, tItem, sumOpts);
      const hasLiveCurrent = !p.missing && p.v > 0 && (!trendCtx.hasServerQuotes || p.user || p.market || p.quote || kind === 'stone');

      if (sum24.count >= 1 && sum24.first > 0) {
        const endVal = (hasLiveCurrent && Math.abs(sum24.last - p.v) > 1e-4) ? p.v : sum24.last;
        if (sum24.count >= 2 || (hasLiveCurrent && Math.abs(sum24.first - p.v) > 1e-4)) {
          change24Pct = ((endVal / sum24.first) - 1) * 100;
        }
      } else if (sum24.changePct != null) {
        change24Pct = sum24.changePct;
      }

      if (withSpark) {
        const s24 = seriesOf(trendCtx.points24h, tItem);
        const vals24 = (trendCtx.hasServerQuotes ? s24.filter(function (x) { return x.quote != null; }) : s24).map(function (x) { return x.price; });
        if (hasLiveCurrent && vals24.length >= 1) {
          const lastHist = vals24[vals24.length - 1];
          if (Math.abs(lastHist - p.v) > 1e-4) vals24.push(p.v);
        }
        const s7dAll = vals24.length >= 2 ? null : seriesOf(trendCtx.points7d, tItem);
        const sparkPool = vals24.length >= 2
          ? vals24
          : (trendCtx.hasServerQuotes ? s7dAll.filter(function (x) { return x.quote != null; }) : s7dAll).map(function (x) { return x.price; });
        if (sparkPool.length >= 2) {
          const down = downsample(sparkPool, 9);
          const upColor = (themeMeta && (themeMeta.up || themeMeta.dangerInk)) || '#b52b46';
          const dnColor = (themeMeta && themeMeta.down) || '#12664e';
          const flatColor = (themeMeta && themeMeta.primaryInk) || '#9c3c1a';
          const c = change24Pct != null && change24Pct > 0.05
            ? upColor
            : change24Pct != null && change24Pct < -0.05
              ? dnColor
              : flatColor;
          sparkUri = getSparklineUri(down, c);
        }
      }

      if (sum7d.min != null && sum7d.max != null) {
        low7d = hasLiveCurrent ? Math.min(sum7d.min, p.v) : sum7d.min;
        high7d = hasLiveCurrent ? Math.max(sum7d.max, p.v) : sum7d.max;
        if (!p.missing && high7d > low7d) {
          pos7dPct = Math.max(4, Math.min(96, Math.round(((p.v - low7d) / (high7d - low7d)) * 100)));
        } else if (!p.missing) {
          pos7dPct = 50;
        }
        const refTarget = entry.targetLow != null ? entry.targetLow : entry.targetHigh;
        if (refTarget != null && high7d > low7d && refTarget >= low7d && refTarget <= high7d) {
          targetThresholdPct = Math.max(4, Math.min(96, Math.round(((refTarget - low7d) / (high7d - low7d)) * 100)));
          targetThresholdLabel = entry.targetLow != null ? ('低价线 ' + fmtCompact(entry.targetLow)) : ('出货线 ' + fmtCompact(entry.targetHigh));
        }
      }
    }
  }

  // 心理目标价好价印签
  let alert = null;
  if (!p.missing && entry.targetLow != null && p.v <= entry.targetLow) {
    alert = {
      type: 'low',
      cls: 'pos',
      short: '好价',
      label: '好价可入 ≤' + fmtCompact(entry.targetLow)
    };
  } else if (!p.missing && entry.targetHigh != null && p.v >= entry.targetHigh) {
    alert = {
      type: 'high',
      cls: 'gold',
      short: '可出',
      label: '达标可出 ≥' + fmtCompact(entry.targetHigh)
    };
  }

  return {
    key: key,
    kind: kind,
    rawId: rawId,
    name: name,
    sub: sub,
    group: group,
    badgeChar: badgeChar,
    candyIdx: candyIdx,
    pinned: !!entry.pinned,
    addedAt: entry.addedAt || 0,
    targetLow: entry.targetLow != null ? entry.targetLow : null,
    targetHigh: entry.targetHigh != null ? entry.targetHigh : null,
    price: p,
    source: sourceInfo(p, kind === 'stone', kind === 'dir'),
    trendKey: trendKey,
    kpTarget: kpTarget,
    change24Pct: change24Pct,
    low7d: low7d,
    high7d: high7d,
    pos7dPct: pos7dPct,
    targetThresholdPct: targetThresholdPct,
    targetThresholdLabel: targetThresholdLabel,
    sparkUri: sparkUri,
    alert: alert
  };
}

export function resolveWatchItem(state, favKey, trendData, themeMeta, fallbackMeta, opts) {
  if (!state || !favKey) return null;
  const k = String(favKey).trim();
  if (!k) return null;
  const stored = (state.favorites && state.favorites[k]) || null;
  const entry = stored
    ? Object.assign({}, stored, { meta: stored.meta || fallbackMeta || null })
    : { key: k, pinned: false, targetLow: null, targetHigh: null, addedAt: 0, meta: fallbackMeta || null };
  const trendCtx = buildTrendContext(state.serverId, trendData);
  return resolveEntry(state, entry, trendCtx, themeMeta, opts);
}

export function buildWatchlist(state, trendData, themeMeta, opts) {
  const favs = (state && state.favorites) || {};
  const keys = Object.keys(favs);
  if (!keys.length) {
    return {
      items: [],
      summary: { total: 0, hitCount: 0, upCount: 0, downCount: 0, flatCount: 0, matCount: 0, prodCount: 0, otherCount: 0 }
    };
  }
  const trendCtx = buildTrendContext(state.serverId, trendData);
  const items = [];
  let hitCount = 0;
  let upCount = 0;
  let downCount = 0;
  let flatCount = 0;
  let matCount = 0;
  let prodCount = 0;
  let otherCount = 0;

  for (let i = 0; i < keys.length; i++) {
    const resolved = resolveEntry(state, favs[keys[i]], trendCtx, themeMeta, opts);
    if (!resolved) continue;
    items.push(resolved);
    if (resolved.alert) hitCount++;
    if (resolved.change24Pct != null && resolved.change24Pct > 0.05) upCount++;
    else if (resolved.change24Pct != null && resolved.change24Pct < -0.05) downCount++;
    else flatCount++;
    if (resolved.group === 'material') matCount++;
    else if (resolved.group === 'product') prodCount++;
    else otherCount++;
  }

  items.sort(function (a, b) {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    const aHit = a.alert ? 1 : 0;
    const bHit = b.alert ? 1 : 0;
    if (aHit !== bHit) return bHit - aHit;
    return (b.addedAt || 0) - (a.addedAt || 0);
  });

  return {
    items: items,
    summary: {
      total: items.length,
      hitCount: hitCount,
      upCount: upCount,
      downCount: downCount,
      flatCount: flatCount,
      matCount: matCount,
      prodCount: prodCount,
      otherCount: otherCount
    }
  };
}

export function buildWatchDetail(state, watchItem) {
  if (!state || !watchItem) return { servers: null, relatedRecipes: [], totalRelated: 0 };

  // 17 服实时比价
  let serverStats = null;
  if (watchItem.kind === 'item' || watchItem.kind === 'stone') {
    const rows = [];
    (state.servers || []).forEach(function (sv) {
      const p = watchItem.kind === 'stone'
        ? stonePrice(state, sv.id, Number(watchItem.rawId))
        : priceOf(state, watchItem.rawId, sv.id);
      if (p && !p.missing && p.v > 0) {
        rows.push({ server: sv, price: p.v });
      }
    });
    if (rows.length >= 2) {
      rows.sort(function (a, b) { return a.price - b.price; });
      const curIdx = rows.findIndex(function (r) { return r.server.id === state.serverId; });
      serverStats = {
        min: rows[0],
        max: rows[rows.length - 1],
        rankAsc: curIdx >= 0 ? curIdx + 1 : null,
        total: rows.length
      };
    }
  } else if (watchItem.kind === 'dir') {
    const cat = getMarketCatalog();
    const dirItem = cat && Array.isArray(cat.items)
      ? cat.items.find(function (x) { return String(x.id) === String(watchItem.rawId); })
      : null;
    if (dirItem) {
      const rows = [];
      (state.servers || []).forEach(function (sv) {
        const p = dirPriceOf(state, dirItem, sv.id, cat);
        if (p && !p.missing && p.v > 0) {
          rows.push({ server: sv, price: p.v });
        }
      });
      if (rows.length >= 2) {
        rows.sort(function (a, b) { return a.price - b.price; });
        const curIdx = rows.findIndex(function (r) { return r.server.id === state.serverId; });
        serverStats = {
          min: rows[0],
          max: rows[rows.length - 1],
          rankAsc: curIdx >= 0 ? curIdx + 1 : null,
          total: rows.length
        };
      }
    }
  }

  // 关联高收益配方直达
  let relatedRecipes = [];
  let totalRelated = 0;
  if (watchItem.kind === 'item') {
    const allRows = rowsOf(state, { serverId: state.serverId, basis: state.settings && state.settings.basis });
    const hits = [];
    for (let i = 0; i < allRows.length; i++) {
      const r = allRows[i];
      const mat = (r.recipe.materials || []).find(function (m) { return m.item === watchItem.rawId; });
      const out = (r.recipe.outputs || []).find(function (o) { return o.item === watchItem.rawId; });
      if (!mat && !out) continue;
      hits.push({
        row: r,
        role: mat ? ('耗材 ×' + mat.qty) : ('产出 ×' + out.qty)
      });
    }
    totalRelated = hits.length;
    hits.sort(function (a, b) {
      if (a.row.calc.missing !== b.row.calc.missing) return a.row.calc.missing ? 1 : -1;
      return (b.row.calc.perEnergy || -1e9) - (a.row.calc.perEnergy || -1e9);
    });
    relatedRecipes = hits.slice(0, 3);
  }

  return {
    servers: serverStats,
    relatedRecipes: relatedRecipes,
    totalRelated: totalRelated
  };
}
