/* 区服趋势小程序数据层：复用按日 Float64Array 报价缓存 + 热力图列采样 + 多级记忆化。 */
import {
  trendItems, buildQuotePoints, quoteOfPoint, TREND_ITEM_COUNT
} from './trends';

const RANGE_DAYS = { today: 1, '3d': 3, '7d': 7 };
const MAX_DAYS = 7;
export const MAX_HEAT_COLS = 24;

/** 走势历史与 Web 端一致：最多最近 7 个自然日；旧 range 值按 7 日处理。 */
export function normalizeRangeDays(range) {
  if (range === '30d') return MAX_DAYS;
  return Math.min(MAX_DAYS, RANGE_DAYS[range] || 1);
}

function median(values) {
  if (!values || !values.length) return null;
  const list = [];
  for (let i = 0; i < values.length; i++) {
    if (Number.isFinite(values[i])) list.push(values[i]);
  }
  if (!list.length) return null;
  list.sort(function (a, b) { return a - b; });
  const mid = Math.floor((list.length - 1) / 2);
  return list.length % 2 ? list[mid] : (list[mid] + list[mid + 1]) / 2;
}

function samplePoints(points, maxCols) {
  if (!points || points.length <= maxCols) return points || [];
  const out = new Array(maxCols);
  const last = points.length - 1;
  const denom = maxCols - 1;
  for (let i = 0; i < maxCols; i++) {
    out[i] = points[Math.round((i * last) / denom)];
  }
  return out;
}

export function serverItems() {
  return trendItems({ type: 'all' });
}

/* 模块级预计算物品对应的技艺槽位，避免在 17 服循环里重复建 skillMap 哈希对象。 */
let cachedSkillLayout = null;
function getSkillLayout(items) {
  if (cachedSkillLayout && cachedSkillLayout.items === items) return cachedSkillLayout;
  const skills = [];
  const skillIdxMap = Object.create(null);
  const itemSkillIdx = new Int16Array(items.length);
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    let sIdx = skillIdxMap[it.skillId];
    if (sIdx === undefined) {
      sIdx = skills.length;
      skillIdxMap[it.skillId] = sIdx;
      skills.push({ id: it.skillId, name: it.skillName });
    }
    itemSkillIdx[i] = sIdx;
  }
  cachedSkillLayout = { items: items, skills: skills, itemSkillIdx: itemSkillIdx };
  return cachedSkillLayout;
}

export function rangePoints(points, range) {
  if (!points || !points.length) return [];
  const dates = [];
  const seen = Object.create(null);
  for (let i = 0; i < points.length; i++) {
    const d = points[i].date;
    if (d && !seen[d]) { seen[d] = true; dates.push(d); }
  }
  dates.sort();
  const days = normalizeRangeDays(range);
  if (dates.length <= days) return points;
  const keep = Object.create(null);
  for (let i = dates.length - days; i < dates.length; i++) keep[dates[i]] = true;
  const out = [];
  for (let i = 0; i < points.length; i++) {
    if (keep[points[i].date]) out.push(points[i]);
  }
  return out;
}

function serverRow(server, points, items, layout) {
  if (!points || !points.length) return null;
  const start = points[0];
  const end = points[points.length - 1];
  const q0 = start._q || null;
  const q1 = end._q || null;
  const nItems = items.length;
  const nSkills = layout.skills.length;
  const itemSkillIdx = layout.itemSkillIdx;

  const retVec = new Float64Array(TREND_ITEM_COUNT);
  retVec.fill(NaN);
  const p0Vec = new Float64Array(TREND_ITEM_COUNT);
  const p1Vec = new Float64Array(TREND_ITEM_COUNT);

  const returns = [];
  const byKey = Object.create(null);
  const retVals = [];
  const skUp = new Int32Array(nSkills);
  const skDown = new Int32Array(nSkills);
  const skFlat = new Int32Array(nSkills);
  const skCount = new Int32Array(nSkills);

  let up = 0;
  let down = 0;
  const validStartIdx = [];
  const validStartPrice = [];

  for (let i = 0; i < nItems; i++) {
    const item = items[i];
    const idx = item._idx;
    const p0 = q0 && idx !== undefined ? q0[idx] : (quoteOfPoint(start, item) || 0);
    if (p0 > 0) {
      validStartIdx.push(idx !== undefined ? idx : i);
      validStartPrice.push(p0);
    }
    const p1 = q1 && idx !== undefined ? q1[idx] : (quoteOfPoint(end, item) || 0);
    if (!(p0 > 0 && p1 > 0)) continue;

    const ret = p1 / p0 - 1;
    const row = { item: item, p0: p0, p1: p1, ret: ret };
    returns.push(row);
    byKey[item.key] = row;
    retVals.push(ret);
    if (idx !== undefined) {
      retVec[idx] = ret;
      p0Vec[idx] = p0;
      p1Vec[idx] = p1;
    }

    const sIdx = itemSkillIdx[i];
    skCount[sIdx]++;
    if (ret > 0.005) {
      up++;
      skUp[sIdx]++;
    } else if (ret < -0.005) {
      down++;
      skDown[sIdx]++;
    } else {
      skFlat[sIdx]++;
    }
  }

  const skills = new Array(nSkills);
  for (let s = 0; s < nSkills; s++) {
    const cnt = skCount[s];
    skills[s] = {
      id: layout.skills[s].id,
      name: layout.skills[s].name,
      up: skUp[s],
      down: skDown[s],
      flat: skFlat[s],
      count: cnt,
      net: cnt ? (skUp[s] - skDown[s]) / cnt : null
    };
  }

  const comparable = returns.length;
  const flat = comparable - up - down;
  const coverage = nItems ? comparable / nItems : 0;

  // 热力图列最多均匀采样 MAX_HEAT_COLS 列（保留首尾），兼顾 3日/7日 趋势辨识度与真机流畅度
  const heatPoints = samplePoints(points, MAX_HEAT_COLS);
  const heat = new Array(heatPoints.length);
  const nValid = validStartIdx.length;
  for (let hp = 0; hp < heatPoints.length; hp++) {
    const point = heatPoints[hp];
    const qp = point._q;
    let hUp = 0;
    let hDown = 0;
    let hCount = 0;
    if (qp) {
      for (let k = 0; k < nValid; k++) {
        const p1v = qp[validStartIdx[k]];
        if (!(p1v > 0)) continue;
        const ret = p1v / validStartPrice[k] - 1;
        hCount++;
        if (ret > 0.005) hUp++;
        else if (ret < -0.005) hDown++;
      }
    } else {
      for (let k = 0; k < nItems; k++) {
        const item = items[k];
        const p0v = quoteOfPoint(start, item);
        const p1v = quoteOfPoint(point, item);
        if (!(p0v > 0 && p1v > 0)) continue;
        const ret = p1v / p0v - 1;
        hCount++;
        if (ret > 0.005) hUp++;
        else if (ret < -0.005) hDown++;
      }
    }
    heat[hp] = hCount ? (hUp - hDown) / hCount : null;
  }

  const upList = [];
  const downList = [];
  for (let i = 0; i < comparable; i++) {
    const r = returns[i];
    if (r.ret > 0.005) upList.push(r);
    else if (r.ret < -0.005) downList.push(r);
  }
  upList.sort(function (a, b) { return b.ret - a.ret; });
  downList.sort(function (a, b) { return a.ret - b.ret; });

  return {
    id: server.id,
    name: server.name,
    region: server.region || '',
    points: points,
    heatPoints: heatPoints,
    byKey: byKey,
    returns: returns,
    _retVec: retVec,
    _p0Vec: p0Vec,
    _p1Vec: p1Vec,
    median: median(retVals),
    up: up,
    down: down,
    flat: flat,
    comparable: comparable,
    coverage: coverage,
    low: nItems >= 30 && (comparable < 30 || coverage < 0.3),
    score: comparable ? (up - down) / comparable : null,
    heat: heat,
    skills: skills,
    topUp: upList.slice(0, 5),
    topDown: downList.slice(0, 5)
  };
}

const serverTrendsCache = new WeakMap();
const itemRankingCache = new WeakMap();

export function buildServerTrends(state, trendData, selectedIds, range) {
  const items = serverItems();
  const stateServers = (state && state.servers) || [];
  const ids = Array.isArray(selectedIds) ? selectedIds : [];
  const days = normalizeRangeDays(range);

  let cacheMap = null;
  let cacheKey = '';
  if (trendData && typeof trendData === 'object') {
    cacheMap = serverTrendsCache.get(trendData);
    const serverSig = stateServers.map(function (s) { return s.id; }).join(',');
    cacheKey = days + '|' + ids.join(',') + '|' + serverSig;
    if (cacheMap && cacheMap.has(cacheKey)) {
      return cacheMap.get(cacheKey);
    }
  }

  const selected = Object.create(null);
  for (let i = 0; i < ids.length; i++) selected[ids[i]] = true;
  const layout = getSkillLayout(items);

  const servers = [];
  for (let i = 0; i < stateServers.length; i++) {
    const s = stateServers[i];
    if (!selected[s.id]) continue;
    const pts = buildQuotePoints(s.id, trendData, days);
    const row = serverRow(s, pts, items, layout);
    if (row) servers.push(row);
  }
  servers.sort(function (a, b) {
    if (a.score == null) return 1;
    if (b.score == null) return -1;
    return b.score - a.score;
  });

  let result;
  if (!servers.length) {
    result = {
      servers: [],
      rank: [],
      items: items,
      globalUp: 0,
      globalDown: 0,
      globalBreadth: null,
      positive: 0,
      negative: 0,
      lowCount: 0,
      columns: [],
      totalPoints: 0,
      skills: []
    };
  } else {
    let globalUp = 0;
    let globalDown = 0;
    let globalTotal = 0;
    let positive = 0;
    let negative = 0;
    let lowCount = 0;
    for (let i = 0; i < servers.length; i++) {
      const s = servers[i];
      globalUp += s.up;
      globalDown += s.down;
      globalTotal += s.comparable;
      if (s.score > 0) positive++;
      else if (s.score < 0) negative++;
      if (s.low) lowCount++;
    }
    const first = servers[0];
    result = {
      servers: servers,
      rank: servers,
      items: items,
      columns: first.heatPoints.map(function (p) { return p.at; }),
      totalPoints: first.points.length,
      skills: first.skills.map(function (sk) { return { id: sk.id, name: sk.name }; }),
      globalUp: globalUp,
      globalDown: globalDown,
      globalBreadth: globalTotal ? (globalUp - globalDown) / globalTotal : null,
      positive: positive,
      negative: negative,
      lowCount: lowCount
    };
  }

  if (trendData && typeof trendData === 'object') {
    if (!cacheMap) {
      cacheMap = new Map();
      serverTrendsCache.set(trendData, cacheMap);
    }
    if (cacheMap.size >= 12) {
      const oldest = cacheMap.keys().next().value;
      cacheMap.delete(oldest);
    }
    cacheMap.set(cacheKey, result);
  }
  return result;
}

/** 轻量跨服物品排行：直接扫描每服 retVec，不为未选中物品分配 17 服明细数组。 */
export function buildItemRanking(serverCtx, selectedServers) {
  if (!serverCtx || !serverCtx.servers || !serverCtx.servers.length) return [];
  const srvSig = selectedServers.map(function (s) { return s.id; }).join(',');
  let cacheMap = itemRankingCache.get(serverCtx);
  if (cacheMap && cacheMap.has(srvSig)) return cacheMap.get(srvSig);

  const byId = Object.create(null);
  for (let i = 0; i < serverCtx.servers.length; i++) {
    byId[serverCtx.servers[i].id] = serverCtx.servers[i];
  }
  const activeServers = [];
  for (let i = 0; i < selectedServers.length; i++) {
    const data = byId[selectedServers[i].id];
    if (data) activeServers.push(data);
  }
  const denom = selectedServers.length || 1;
  const allItems = serverCtx.items || [];
  const ranking = [];

  for (let i = 0; i < allItems.length; i++) {
    const item = allItems[i];
    const idx = item._idx;
    let up = 0;
    let down = 0;
    let flat = 0;
    const vals = [];

    for (let s = 0; s < activeServers.length; s++) {
      const srv = activeServers[s];
      let ret = NaN;
      if (srv._retVec && idx !== undefined) {
        ret = srv._retVec[idx];
      } else {
        const hit = srv.byKey && srv.byKey[item.key];
        if (hit) ret = hit.ret;
      }
      if (!Number.isFinite(ret)) continue;
      if (ret > 0.005) up++;
      else if (ret < -0.005) down++;
      else flat++;
      vals.push(ret);
    }

    const comparable = vals.length;
    if (!comparable) continue;
    ranking.push({
      item: item,
      comparable: comparable,
      up: up,
      down: down,
      flat: flat,
      missing: denom - comparable,
      median: median(vals),
      coverage: comparable / denom
    });
  }

  ranking.sort(function (a, b) {
    if (b.up !== a.up) return b.up - a.up;
    if ((b.median || 0) !== (a.median || 0)) return (b.median || 0) - (a.median || 0);
    return b.coverage - a.coverage;
  });

  if (!cacheMap) {
    cacheMap = new Map();
    itemRankingCache.set(serverCtx, cacheMap);
  }
  cacheMap.set(srvSig, ranking);
  return ranking;
}

/** 仅对当前聚焦单品构建 17 服明细与极值统计（单趟极值，免额外排序）。 */
export function buildFocusItemStats(item, servers, selectedServers) {
  if (!item) return null;
  const byId = Object.create(null);
  for (let i = 0; i < servers.length; i++) byId[servers[i].id] = servers[i];

  const rows = [];
  let up = 0;
  let down = 0;
  let flat = 0;
  let missing = 0;
  let upSum = 0;
  let downSum = 0;
  let maxEntry = null;
  let minEntry = null;
  const returns = [];

  for (let i = 0; i < selectedServers.length; i++) {
    const server = selectedServers[i];
    const data = byId[server.id];
    const row = data && data.byKey[item.key];
    if (!row) {
      missing++;
      rows.push({ server: server, data: data, row: null, status: 'missing' });
      continue;
    }
    const status = row.ret > 0.005 ? 'up' : row.ret < -0.005 ? 'down' : 'flat';
    if (status === 'up') { up++; upSum += row.ret; }
    else if (status === 'down') { down++; downSum += row.ret; }
    else flat++;
    returns.push(row.ret);
    const entry = { server: server, data: data, row: row, status: status };
    rows.push(entry);
    if (!maxEntry || row.ret > maxEntry.row.ret) maxEntry = entry;
    if (!minEntry || row.ret < minEntry.row.ret) minEntry = entry;
  }

  rows.sort(function (a, b) {
    if (!a.row && !b.row) return 0;
    if (!a.row) return 1;
    if (!b.row) return -1;
    return b.row.ret - a.row.ret;
  });

  return {
    item: item,
    rows: rows,
    comparable: returns.length,
    up: up,
    down: down,
    flat: flat,
    missing: missing,
    median: median(returns),
    upAvg: up ? upSum / up : null,
    downAvg: down ? downSum / down : null,
    max: maxEntry,
    min: minEntry,
    coverage: selectedServers.length ? returns.length / selectedServers.length : 0
  };
}

export function buildItemTrends(state, trendData, itemKey, selectedIds, range, base) {
  const serverCtx = base || buildServerTrends(state, trendData, selectedIds, range);
  if (!serverCtx.servers.length) return { item: null, stats: null, ranking: [], servers: [], selectedServers: [] };
  const allItems = serverCtx.items;
  const selectedIdsSet = Object.create(null);
  (selectedIds || []).forEach(function (id) { selectedIdsSet[id] = true; });
  const selectedServers = (state.servers || []).filter(function (s) { return selectedIdsSet[s.id]; });
  const ranking = buildItemRanking(serverCtx, selectedServers);

  let focus = null;
  if (itemKey) {
    for (let i = 0; i < allItems.length; i++) {
      if (allItems[i].key === itemKey) { focus = allItems[i]; break; }
    }
  }
  if (!focus) {
    let sheep = null;
    for (let i = 0; i < allItems.length; i++) {
      if (allItems[i].name === '羊皮') { sheep = allItems[i]; break; }
    }
    focus = (sheep && ranking.some(function (r) { return r.item.key === sheep.key; }))
      ? sheep
      : (ranking[0] ? ranking[0].item : allItems[0]);
  }
  const stats = focus ? buildFocusItemStats(focus, serverCtx.servers, selectedServers) : null;
  return { item: focus, stats: stats, ranking: ranking, servers: serverCtx.servers, selectedServers: selectedServers };
}
