/* 区服趋势小程序数据层：TypedArray 采样回放 + 零临时对象统计 + 预构建原生热力图矩阵 + 多级记忆化。 */
import {
  trendItems, buildSampledQuoteMatrix, compileQuoteDay, TREND_ITEM_COUNT
} from './trends';
import { fmtPct } from './format';

const RANGE_DAYS = { today: 1, '3d': 3, '7d': 7 };
const MAX_DAYS = 7;
export const MAX_HEAT_COLS = 16;

const HIDDEN_CELL = { k: 'hide', t: '' };
const HIDDEN_COL = { h: true, t: '' };

/** 走势历史与 Web 端一致：最多最近 7 个自然日；旧 range 值按 7 日处理。 */
export function normalizeRangeDays(range) {
  if (range === '30d') return MAX_DAYS;
  return Math.min(MAX_DAYS, RANGE_DAYS[range] || 1);
}

function sortFloats(buf, len) {
  if (len <= 32) {
    for (let i = 1; i < len; i++) {
      const v = buf[i];
      let j = i - 1;
      while (j >= 0 && buf[j] > v) {
        buf[j + 1] = buf[j];
        j--;
      }
      buf[j + 1] = v;
    }
  } else {
    buf.subarray(0, len).sort();
  }
}

function medianFromBuf(buf, len) {
  if (!len) return null;
  sortFloats(buf, len);
  const mid = (len - 1) >> 1;
  return (len & 1) ? buf[mid] : (buf[mid] + buf[mid + 1]) * 0.5;
}

function heatTimeLabel(at, multiDay) {
  const text = String(at || '');
  if (text.length < 16) return text;
  return multiDay ? text.slice(5, 16).replace('T', ' ') : text.slice(11, 16);
}

export function heatCellOf(v) {
  if (v == null || !Number.isFinite(v)) return { k: 'm', t: '—' };
  const t = fmtPct(v, 1);
  if (v > 0.0005) {
    const lv = Math.min(6, Math.max(1, Math.round((Math.min(0.06, v) / 0.06) * 5) + 1));
    return { k: 'p' + lv, t: t };
  }
  if (v < -0.0005) {
    const lv = Math.min(6, Math.max(1, Math.round((Math.min(0.06, -v) / 0.06) * 5) + 1));
    return { k: 'n' + lv, t: t };
  }
  return { k: 'z', t: t };
}

export function serverItems() {
  return trendItems({ type: 'all' });
}

/* 模块级预计算物品对应的技艺槽位与不可变技艺列头，切换范围时跳过 columns setData。 */
let cachedSkillLayout = null;
function getSkillLayout(items) {
  if (cachedSkillLayout && cachedSkillLayout.items === items) return cachedSkillLayout;
  const skills = [];
  const skillCols = [];
  const skillIdxMap = Object.create(null);
  const itemSkillIdx = new Int16Array(items.length);
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    let sIdx = skillIdxMap[it.skillId];
    if (sIdx === undefined) {
      sIdx = skills.length;
      skillIdxMap[it.skillId] = sIdx;
      skills.push({ id: it.skillId, name: it.skillName });
      skillCols.push({ h: false, t: it.skillName });
    }
    itemSkillIdx[i] = sIdx;
  }
  cachedSkillLayout = { items: items, skills: skills, skillCols: skillCols, itemSkillIdx: itemSkillIdx };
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

/* 可复用的模块级工作缓冲，避免每服每轮分配 TypedArray。 */
let workValidIdx = new Int32Array(TREND_ITEM_COUNT);
let workValidP0 = new Float64Array(TREND_ITEM_COUNT);
let workRetBuf = new Float64Array(TREND_ITEM_COUNT);
const workTopUpIdx = new Int32Array(5);
const workTopUpRet = new Float64Array(5);
const workTopDownIdx = new Int32Array(5);
const workTopDownRet = new Float64Array(5);

function ensureWorkBuffers(n) {
  if (workValidIdx.length < n) {
    workValidIdx = new Int32Array(n);
    workValidP0 = new Float64Array(n);
    workRetBuf = new Float64Array(n);
  }
}

function serverRow(server, colVecs, pointRefs, heatPointRefs, items, layout) {
  if (!colVecs || !colVecs.length) return null;
  const colCount = colVecs.length;
  const q0 = colVecs[0];
  const q1 = colVecs[colCount - 1];
  const nItems = items.length;
  const nSkills = layout.skills.length;
  const itemSkillIdx = layout.itemSkillIdx;
  ensureWorkBuffers(nItems);

  const retVec = new Float64Array(TREND_ITEM_COUNT);
  retVec.fill(NaN);
  const p0Vec = new Float64Array(TREND_ITEM_COUNT);
  const p1Vec = new Float64Array(TREND_ITEM_COUNT);

  const skUp = new Int32Array(nSkills);
  const skDown = new Int32Array(nSkills);
  const skFlat = new Int32Array(nSkills);
  const skCount = new Int32Array(nSkills);

  let up = 0;
  let down = 0;
  let comparable = 0;
  let nValid = 0;
  let topUpLen = 0;
  let topDownLen = 0;

  for (let i = 0; i < nItems; i++) {
    const item = items[i];
    const idx = item._idx;
    const p0 = idx !== undefined ? q0[idx] : 0;
    if (p0 > 0) {
      workValidIdx[nValid] = idx;
      workValidP0[nValid] = p0;
      nValid++;
    }
    const p1 = idx !== undefined ? q1[idx] : 0;
    if (!(p0 > 0 && p1 > 0)) continue;

    const ret = p1 / p0 - 1;
    workRetBuf[comparable] = ret;
    comparable++;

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
      if (topUpLen < 5 || ret > workTopUpRet[topUpLen - 1]) {
        let pos = topUpLen < 5 ? topUpLen : 4;
        if (topUpLen < 5) topUpLen++;
        while (pos > 0 && ret > workTopUpRet[pos - 1]) {
          workTopUpRet[pos] = workTopUpRet[pos - 1];
          workTopUpIdx[pos] = workTopUpIdx[pos - 1];
          pos--;
        }
        workTopUpRet[pos] = ret;
        workTopUpIdx[pos] = i;
      }
    } else if (ret < -0.005) {
      down++;
      skDown[sIdx]++;
      if (topDownLen < 5 || ret < workTopDownRet[topDownLen - 1]) {
        let pos = topDownLen < 5 ? topDownLen : 4;
        if (topDownLen < 5) topDownLen++;
        while (pos > 0 && ret < workTopDownRet[pos - 1]) {
          workTopDownRet[pos] = workTopDownRet[pos - 1];
          workTopDownIdx[pos] = workTopDownIdx[pos - 1];
          pos--;
        }
        workTopDownRet[pos] = ret;
        workTopDownIdx[pos] = i;
      }
    } else {
      skFlat[sIdx]++;
    }
  }

  const skills = new Array(nSkills);
  const skillCells = new Array(nSkills);
  for (let s = 0; s < nSkills; s++) {
    const cnt = skCount[s];
    const net = cnt ? (skUp[s] - skDown[s]) / cnt : null;
    skills[s] = {
      id: layout.skills[s].id,
      name: layout.skills[s].name,
      up: skUp[s],
      down: skDown[s],
      flat: skFlat[s],
      count: cnt,
      net: net
    };
    skillCells[s] = heatCellOf(net);
  }

  const flat = comparable - up - down;
  const coverage = nItems ? comparable / nItems : 0;
  const score = comparable ? (up - down) / comparable : null;

  // 热力图各列净广度（保持 IEEE-754 逐位一致的 p1v / p0 - 1 判定）
  const heat = new Array(colCount);
  const heatCellsFixed = new Array(MAX_HEAT_COLS);
  for (let hp = 0; hp < colCount; hp++) {
    let val;
    if (hp === 0) {
      val = nValid > 0 ? 0 : null;
    } else if (hp === colCount - 1) {
      val = score;
    } else {
      const qp = colVecs[hp];
      let hUp = 0;
      let hDown = 0;
      let hCount = 0;
      for (let k = 0; k < nValid; k++) {
        const p1v = qp[workValidIdx[k]];
        if (!(p1v > 0)) continue;
        const r = p1v / workValidP0[k] - 1;
        hCount++;
        if (r > 0.005) hUp++;
        else if (r < -0.005) hDown++;
      }
      val = hCount ? (hUp - hDown) / hCount : null;
    }
    heat[hp] = val;
    heatCellsFixed[hp] = heatCellOf(val);
  }
  for (let c = colCount; c < MAX_HEAT_COLS; c++) {
    heatCellsFixed[c] = HIDDEN_CELL;
  }

  const topUp = new Array(topUpLen);
  for (let t = 0; t < topUpLen; t++) {
    const it = items[workTopUpIdx[t]];
    const ix = it._idx;
    topUp[t] = { item: it, p0: p0Vec[ix], p1: p1Vec[ix], ret: workTopUpRet[t] };
  }
  const topDown = new Array(topDownLen);
  for (let t = 0; t < topDownLen; t++) {
    const it = items[workTopDownIdx[t]];
    const ix = it._idx;
    topDown[t] = { item: it, p0: p0Vec[ix], p1: p1Vec[ix], ret: workTopDownRet[t] };
  }

  return {
    id: server.id,
    name: server.name,
    region: server.region || '',
    points: pointRefs,
    heatPoints: heatPointRefs,
    _retVec: retVec,
    _p0Vec: p0Vec,
    _p1Vec: p1Vec,
    median: medianFromBuf(workRetBuf, comparable),
    up: up,
    down: down,
    flat: flat,
    comparable: comparable,
    coverage: coverage,
    low: nItems >= 30 && (comparable < 30 || coverage < 0.3),
    score: score,
    heat: heat,
    heatCellsFixed: heatCellsFixed,
    skills: skills,
    skillCells: skillCells,
    topUp: topUp,
    topDown: topDown
  };
}

const serverTrendsCache = new WeakMap();
const itemRankingCache = new WeakMap();

export function buildServerTrends(state, trendData, selectedIds, range) {
  const items = serverItems();
  const stateServers = (state && state.servers) || [];
  const ids = Array.isArray(selectedIds) ? selectedIds : [];
  const rangeKey = String(range || 'today');
  const days = normalizeRangeDays(rangeKey);

  let cacheMap = null;
  let cacheKey = '';
  if (trendData && typeof trendData === 'object') {
    cacheMap = serverTrendsCache.get(trendData);
    const serverSig = stateServers.map(function (s) { return s.id; }).join(',');
    cacheKey = rangeKey + '|' + days + '|' + ids.join(',') + '|' + serverSig;
    if (cacheMap && cacheMap.has(cacheKey)) {
      return cacheMap.get(cacheKey);
    }
  }

  const selected = Object.create(null);
  const activeIds = [];
  for (let i = 0; i < ids.length; i++) {
    if (!selected[ids[i]]) {
      selected[ids[i]] = true;
      activeIds.push(ids[i]);
    }
  }
  const layout = getSkillLayout(items);
  const matrix = activeIds.length
    ? buildSampledQuoteMatrix(activeIds, trendData, days, MAX_HEAT_COLS)
    : { totalPoints: 0, pointRefs: [], heatPointRefs: [], columns: [], firstDate: '', lastDate: '', byServer: Object.create(null) };

  const servers = [];
  if (matrix.totalPoints > 0) {
    for (let i = 0; i < stateServers.length; i++) {
      const s = stateServers[i];
      if (!selected[s.id]) continue;
      const colVecs = matrix.byServer[s.id];
      const row = serverRow(s, colVecs, matrix.pointRefs, matrix.heatPointRefs, items, layout);
      if (row) servers.push(row);
    }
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
      skills: [],
      heatTable: { wide: false, columns: [], rows: [] },
      skillTable: { wide: false, columns: layout.skillCols, rows: [] }
    };
  } else {
    let globalUp = 0;
    let globalDown = 0;
    let globalTotal = 0;
    let positive = 0;
    let negative = 0;
    let lowCount = 0;
    const heatRows = new Array(servers.length);
    const skillRows = new Array(servers.length);

    for (let i = 0; i < servers.length; i++) {
      const s = servers[i];
      globalUp += s.up;
      globalDown += s.down;
      globalTotal += s.comparable;
      if (s.score > 0) positive++;
      else if (s.score < 0) negative++;
      if (s.low) lowCount++;
      heatRows[i] = { n: s.name, c: s.heatCellsFixed };
      skillRows[i] = { n: s.name, c: s.skillCells };
    }

    const first = servers[0];
    const cols = matrix.columns;
    const multiDay = rangeKey !== 'today' && cols.length > 1;
    const fixedCols = new Array(MAX_HEAT_COLS);
    for (let c = 0; c < cols.length; c++) {
      fixedCols[c] = { h: false, t: heatTimeLabel(cols[c], multiDay) };
    }
    for (let c = cols.length; c < MAX_HEAT_COLS; c++) {
      fixedCols[c] = HIDDEN_COL;
    }

    result = {
      servers: servers,
      rank: servers,
      items: items,
      columns: cols,
      totalPoints: matrix.totalPoints,
      skills: first.skills.map(function (sk) { return { id: sk.id, name: sk.name }; }),
      globalUp: globalUp,
      globalDown: globalDown,
      globalBreadth: globalTotal ? (globalUp - globalDown) / globalTotal : null,
      positive: positive,
      negative: negative,
      lowCount: lowCount,
      heatTable: { wide: multiDay, columns: fixedCols, rows: heatRows },
      skillTable: { wide: false, columns: layout.skillCols, rows: skillRows }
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

/**
 * 分帧空闲预热：逐天编译历史日 TypedArray 增量后，直接预算 3 日与 7 日结果（含原生热力图矩阵），
 * 让点击「近 3 日」「近 7 日」直接 O(1) 命中缓存。
 */
export function prewarmServerTrends(state, trendData, selectedIds) {
  const days = (trendData && trendData.days) || [];
  if (days.length <= 1 || !Array.isArray(selectedIds) || !selectedIds.length) {
    return function () {};
  }
  let cancelled = false;
  let timer = null;
  let stepIdx = 0;
  // 先逐天编译除最后一天外的历史日（最后一天已随「今日」首屏编译），再预算 3d 和 7d
  const compileCount = Math.max(0, days.length - 1);
  const totalSteps = compileCount + 2;

  function runStep() {
    if (cancelled || stepIdx >= totalSteps) return;
    const cur = stepIdx++;
    try {
      if (cur < compileCount) {
        const day = days[days.length - 2 - cur];
        if (day && day.base) compileQuoteDay(day);
      } else if (cur === compileCount) {
        buildServerTrends(state, trendData, selectedIds, '3d');
      } else {
        buildServerTrends(state, trendData, selectedIds, '7d');
      }
    } catch (e) { /* ignore prewarm error */ }
    if (!cancelled && stepIdx < totalSteps) {
      timer = setTimeout(runStep, 24);
    }
  }

  timer = setTimeout(runStep, 120);
  return function cancel() {
    cancelled = true;
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  };
}

/** 轻量跨服物品排行：直接扫描每服 retVec 并复用临时 Float64Array 缓冲，零临时数组分配。 */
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
  const valsBuf = new Float64Array(Math.max(32, activeServers.length));

  for (let i = 0; i < allItems.length; i++) {
    const item = allItems[i];
    const idx = item._idx;
    let up = 0;
    let down = 0;
    let flat = 0;
    let comparable = 0;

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
      valsBuf[comparable++] = ret;
    }

    if (!comparable) continue;
    ranking.push({
      item: item,
      comparable: comparable,
      up: up,
      down: down,
      flat: flat,
      missing: denom - comparable,
      median: medianFromBuf(valsBuf, comparable),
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

/** 仅对当前聚焦单品构建 17 服明细与极值统计（直接 O(1) 读取 TypedArray 向量，免 9,673 对象预分配）。 */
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
  const retBuf = new Float64Array(Math.max(32, selectedServers.length));
  let comparable = 0;
  const idx = item._idx;

  for (let i = 0; i < selectedServers.length; i++) {
    const server = selectedServers[i];
    const data = byId[server.id];
    let row = null;
    if (data) {
      if (data._retVec && idx !== undefined) {
        const retVal = data._retVec[idx];
        if (Number.isFinite(retVal)) {
          row = { item: item, p0: data._p0Vec[idx], p1: data._p1Vec[idx], ret: retVal };
        }
      } else if (data.byKey) {
        row = data.byKey[item.key] || null;
      }
    }
    if (!row) {
      missing++;
      rows.push({ server: server, data: data, row: null, status: 'missing' });
      continue;
    }
    const status = row.ret > 0.005 ? 'up' : row.ret < -0.005 ? 'down' : 'flat';
    if (status === 'up') { up++; upSum += row.ret; }
    else if (status === 'down') { down++; downSum += row.ret; }
    else flat++;
    retBuf[comparable++] = row.ret;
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
    comparable: comparable,
    up: up,
    down: down,
    flat: flat,
    missing: missing,
    median: medianFromBuf(retBuf, comparable),
    upAvg: up ? upSum / up : null,
    downAvg: down ? downSum / down : null,
    max: maxEntry,
    min: minEntry,
    coverage: selectedServers.length ? comparable / selectedServers.length : 0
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
