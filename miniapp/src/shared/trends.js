/* 物价走势小程序适配：按日分键云缓存 + 核心目录裁剪 + Float64Array 按日增量回放缓存。 */
import Taro from '@tarojs/taro';
import catalog from './catalog.json';
import { CLOUD_ENV, isCloudConfigured } from './cloudConfig';
import { compareZh } from './format';

const IS_WEAPP = process.env.TARO_ENV === 'weapp';
const LEGACY_CACHE_KEY = 'jx3-trends-cloud-v1';
const META_CACHE_KEY = 'jx3-trends-meta-v2';
const DAY_CACHE_PREFIX = 'jx3-trends-day-v2:';
// 行情每 30 分钟更新；趋势缓存 5 分钟，配合页面刷新按钮兼顾及时性与云读次数。
const CACHE_TTL = 5 * 60 * 1000;
const EMPTY_TRENDS = { schema: 1, updatedAt: '', generatedAt: '', catalogVersion: '', servers: [], days: [] };

let active = EMPTY_TRENDS;
let activeKind = 'bundled';
let cloudInited = false;
let bundledPromise = null;
let hydratePromise = null;
let hydrated = false;
let inflightLoad = null;
let memMeta = null;
const memDaysByDate = Object.create(null);
const trendListeners = new Set();

function notifyTrends() {
  trendListeners.forEach(function (fn) {
    try { fn(active); } catch (e) { /* ignore */ }
  });
}

export function subscribeTrends(fn) {
  trendListeners.add(fn);
  return function () { trendListeners.delete(fn); };
}

function loadSyncBundled() {
  if (process.env.TARO_ENV !== 'weapp') {
    try {
      // 非微信端（H5 / XHS）直接同步读取
      // eslint-disable-next-line global-require
      return require('./trends.json');
    } catch (e) {
      return null;
    }
  }
  return null;
}

function ensureBundledTrends() {
  if (!IS_WEAPP) {
    if (!active.days || !active.days.length) {
      const mod = loadSyncBundled();
      if (mod && Array.isArray(mod.days) && mod.days.length) applyTrendData(mod, 'bundled');
    }
    return Promise.resolve(active);
  }
  if (active && Array.isArray(active.days) && active.days.length) return Promise.resolve(active);
  if (bundledPromise) return bundledPromise;
  bundledPromise = new Promise(function (resolve) {
    function accept(mod) {
      const data = mod && mod.default ? mod.default : mod;
      if (data && Array.isArray(data.days) && data.days.length && activeKind !== 'cloud') {
        applyTrendData(data, 'bundled');
      }
      resolve(active);
    }
    try {
      // eslint-disable-next-line no-undef
      if (typeof __non_webpack_require__ !== 'undefined' && typeof __non_webpack_require__.async === 'function') {
        const fail = function () {
          if (!(active && Array.isArray(active.days) && active.days.length)) bundledPromise = null;
          resolve(active);
        };
        // eslint-disable-next-line no-undef
        __non_webpack_require__.async('./market/trends-bundled.js').then(accept, function () {
          // eslint-disable-next-line no-undef
          __non_webpack_require__.async('../../market/trends-bundled.js').then(accept, function () {
            // eslint-disable-next-line no-undef
            __non_webpack_require__.async('../../../market/trends-bundled.js').then(accept, fail);
          });
        });
        return;
      }
    } catch (e) { /* ignore */ }
    if (!(active && Array.isArray(active.days) && active.days.length)) bundledPromise = null;
    resolve(active);
  });
  return bundledPromise;
}

const skillMap = Object.create(null);
const skillOrder = Object.create(null);
(catalog.skills || []).forEach(function (s, i) {
  skillMap[s.id] = s;
  skillOrder[s.id] = i;
});
const tierMap = Object.create(null);
(catalog.tiers || []).forEach(function (t) { tierMap[t.id] = t; });

const knownServerIds = [];
const serverIdToIdx = Object.create(null);
const knownServerSet = Object.create(null);
(catalog.servers || []).forEach(function (s) {
  if (s && s.id && serverIdToIdx[s.id] === undefined) {
    serverIdToIdx[s.id] = knownServerIds.length;
    knownServerIds.push(s.id);
    knownServerSet[s.id] = true;
  }
});

/* 材料可能被多个技艺使用；走势筛选按「使用它的技艺」归类。 */
const usageSkills = Object.create(null);
(catalog.recipes || []).forEach(function (recipe) {
  (recipe.materials || []).forEach(function (mat) {
    if (!mat || !mat.item) return;
    const list = usageSkills[mat.item] || (usageSkills[mat.item] = []);
    if (recipe.skillId && list.indexOf(recipe.skillId) === -1) list.push(recipe.skillId);
  });
});

function skillName(id) {
  return skillMap[id] ? skillMap[id].name : (id || '其他');
}
function skillColor(id) {
  return skillMap[id] && skillMap[id].color ? skillMap[id].color : '#64748B';
}

const items = [];
const coreIdToIdx = Object.create(null);
const stoneLvToIdx = Object.create(null);

(catalog.items || []).forEach(function (item) {
  if (!item || !item.id) return;
  const idx = items.length;
  coreIdToIdx[item.id] = idx;
  const used = (usageSkills[item.id] || []).slice();
  if (item.skillId && used.indexOf(item.skillId) === -1) used.unshift(item.skillId);
  const skillIds = used.length ? used : (item.skillId ? [item.skillId] : []);
  items.push({
    _idx: idx,
    key: 'item:' + item.id,
    id: item.id,
    name: item.name || item.id,
    kind: item.kind === 'product' ? 'product' : 'material',
    skillId: item.skillId || '',
    skillIds: skillIds,
    skillName: skillIds.length ? skillName(skillIds[0]) : (skillName(item.skillId) || '其他'),
    skillNames: skillIds.map(skillName).join(' / '),
    color: skillColor(item.skillId),
    skillOrder: skillOrder[item.skillId] == null ? 99 : skillOrder[item.skillId],
    tier: Number(item.tier) || 0,
    tierName: (tierMap[item.tier] || {}).name || '其他',
    tierColor: (tierMap[item.tier] || {}).color || '#64748B'
  });
});

const N_CORE = items.length;

(catalog.stones || []).forEach(function (stone) {
  if (!stone || stone.level === undefined) return;
  const idx = items.length;
  const lv = String(stone.level);
  stoneLvToIdx[lv] = idx;
  items.push({
    _idx: idx,
    key: 'stone:' + lv,
    id: 'stone:' + lv,
    level: lv,
    name: stone.name || ('五行石（' + lv + '级）'),
    kind: 'stone',
    skillId: 'stone',
    skillIds: ['stone'],
    skillName: '五行石',
    skillNames: '五行石',
    color: '#C084FC',
    skillOrder: 100,
    tier: 0,
    tierName: '五行石',
    tierColor: '#C084FC'
  });
});

export const TREND_ITEM_COUNT = items.length;

const itemMap = Object.create(null);
items.forEach(function (item) { itemMap[item.key] = item; });

const trendItemsCache = Object.create(null);

function isPrice(v) {
  return typeof v === 'number' && Number.isFinite(v) && v > 0;
}

function slimBucket(bucket, indexMap) {
  if (!bucket || typeof bucket !== 'object') return undefined;
  let out = null;
  for (const id in bucket) {
    if (indexMap[id] === undefined) continue;
    const v = bucket[id];
    if (v === null || isPrice(v)) {
      if (!out) out = {};
      out[id] = v;
    }
  }
  return out || undefined;
}

function slimServerBuckets(buckets, indexMap) {
  if (!buckets || typeof buckets !== 'object') return undefined;
  let out = null;
  for (const sid in buckets) {
    const b = slimBucket(buckets[sid], indexMap);
    if (b) {
      if (!out) out = {};
      out[sid] = b;
    }
  }
  return out || undefined;
}

/** 裁剪单日历史：只保留小程序核心目录与五行石，剔除 556 项非核心目录与无用日志字段。 */
export function slimDay(day) {
  if (!day || !day.base) return null;
  if (day.slim === 1 || day._slim) return day;
  const base = day.base;
  const nextBase = {
    at: base.at,
    source: base.source || 'seed'
  };
  const baseCat = slimBucket(base.catalogPrices, coreIdToIdx);
  const baseSCat = slimBucket(base.stoneCatalogPrices, stoneLvToIdx);
  const baseP = slimServerBuckets(base.prices, coreIdToIdx);
  const baseS = slimServerBuckets(base.stones, stoneLvToIdx);
  if (baseCat) nextBase.catalogPrices = baseCat;
  if (baseSCat) nextBase.stoneCatalogPrices = baseSCat;
  if (baseP) nextBase.prices = baseP;
  if (baseS) nextBase.stones = baseS;

  const rawSamples = Array.isArray(day.samples) ? day.samples : [];
  const nextSamples = new Array(rawSamples.length);
  for (let i = 0; i < rawSamples.length; i++) {
    const s = rawSamples[i];
    if (!s) continue;
    const ns = { at: s.at, source: s.source || 'update' };
    const sCat = slimBucket(s.catalogPrices, coreIdToIdx);
    const sSCat = slimBucket(s.stoneCatalogPrices, stoneLvToIdx);
    const sP = slimServerBuckets(s.prices, coreIdToIdx);
    const sS = slimServerBuckets(s.stones, stoneLvToIdx);
    if (sCat) ns.catalogPrices = sCat;
    if (sSCat) ns.stoneCatalogPrices = sSCat;
    if (sP) ns.prices = sP;
    if (sS) ns.stones = sS;
    nextSamples[i] = ns;
  }

  return {
    slim: 1,
    date: day.date,
    itemCount: N_CORE,
    base: nextBase,
    samples: nextSamples.filter(Boolean)
  };
}

const dayTimeCache = new WeakMap();
const dayFullCache = new WeakMap();
const dayQuoteCache = new WeakMap();
const dayCompiledQuoteCache = new WeakMap();
const fullPointsCache = new WeakMap();
const quotePointsCache = new WeakMap();
const filterPointsCache = new WeakMap();

function getDayTimes(day) {
  let entry = dayTimeCache.get(day);
  if (!entry) {
    const samples = Array.isArray(day.samples) ? day.samples : [];
    const sampleMs = new Array(samples.length);
    for (let i = 0; i < samples.length; i++) {
      sampleMs[i] = Date.parse(samples[i].at);
    }
    entry = { baseMs: Date.parse(day.base.at), sampleMs: sampleMs };
    dayTimeCache.set(day, entry);
  }
  return entry;
}

function replayDay(day, serverId, quotesOnly) {
  if (!day || !day.base) return [];
  const isKnown = !!knownServerSet[serverId];
  const cacheKey = isKnown ? serverId : '__custom__';

  // 若已有 full 缓存（同时包含 _p 与 _q），quotesOnly 模式直接复用
  let fullMap = dayFullCache.get(day);
  if (fullMap && fullMap[cacheKey]) return fullMap[cacheKey];

  if (quotesOnly) {
    let qMap = dayQuoteCache.get(day);
    if (qMap && qMap[cacheKey]) return qMap[cacheKey];
  }

  const times = getDayTimes(day);
  const base = day.base;
  const samples = Array.isArray(day.samples) ? day.samples : [];
  const nTotal = TREND_ITEM_COUNT;
  const curQ = new Float64Array(nTotal);
  const curCat = quotesOnly ? null : new Float64Array(nTotal);
  const curEff = quotesOnly ? null : new Float64Array(nTotal);
  let quoteCount = 0;
  let stoneCount = 0;
  let pricedCount = 0;

  if (!quotesOnly) {
    const bCat = base.catalogPrices;
    if (bCat) {
      for (const id in bCat) {
        const ix = coreIdToIdx[id];
        if (ix !== undefined && isPrice(bCat[id])) curCat[ix] = bCat[id];
      }
    }
    const bSCat = base.stoneCatalogPrices;
    if (bSCat) {
      for (const lv in bSCat) {
        const ix = stoneLvToIdx[lv];
        if (ix !== undefined && isPrice(bSCat[lv])) curCat[ix] = bSCat[lv];
      }
    }
  }

  if (isKnown) {
    const bp = base.prices && base.prices[serverId];
    if (bp) {
      for (const id in bp) {
        const ix = coreIdToIdx[id];
        if (ix !== undefined && isPrice(bp[id])) {
          curQ[ix] = bp[id];
          quoteCount++;
        }
      }
    }
    const bs = base.stones && base.stones[serverId];
    if (bs) {
      for (const lv in bs) {
        const ix = stoneLvToIdx[lv];
        if (ix !== undefined && isPrice(bs[lv])) {
          curQ[ix] = bs[lv];
          stoneCount++;
        }
      }
    }
  }

  if (!quotesOnly) {
    for (let i = 0; i < nTotal; i++) {
      const v = curQ[i] > 0 ? curQ[i] : curCat[i];
      curEff[i] = v;
      if (v > 0 && i < N_CORE) pricedCount++;
    }
  }

  const points = new Array(1 + samples.length);
  const itemCount = Number(day.itemCount) || N_CORE;
  let prevMs = times.baseMs;
  let ordered = true;

  points[0] = {
    at: base.at,
    ms: times.baseMs,
    date: day.date,
    kind: 'base',
    source: base.source || 'seed',
    changed: 0,
    quoteCount: quoteCount,
    stoneCount: stoneCount,
    pricedCount: pricedCount,
    itemCount: itemCount,
    _q: curQ.slice(),
    _p: quotesOnly ? null : curEff.slice()
  };

  for (let si = 0; si < samples.length; si++) {
    const sample = samples[si];
    let changed = 0;

    if (isKnown) {
      const sp = sample.prices && sample.prices[serverId];
      if (sp) {
        for (const id in sp) {
          const ix = coreIdToIdx[id];
          if (ix === undefined) continue;
          const val = sp[id];
          if (val === null) {
            changed++;
            if (curQ[ix] > 0) {
              curQ[ix] = 0;
              quoteCount--;
              if (!quotesOnly) {
                const nextEff = curCat[ix];
                if (curEff[ix] > 0 && !(nextEff > 0)) pricedCount--;
                curEff[ix] = nextEff;
              }
            }
          } else if (isPrice(val)) {
            changed++;
            if (!(curQ[ix] > 0)) quoteCount++;
            curQ[ix] = val;
            if (!quotesOnly) {
              if (!(curEff[ix] > 0)) pricedCount++;
              curEff[ix] = val;
            }
          }
        }
      }
      const ss = sample.stones && sample.stones[serverId];
      if (ss) {
        for (const lv in ss) {
          const ix = stoneLvToIdx[lv];
          if (ix === undefined) continue;
          const val = ss[lv];
          if (val === null) {
            changed++;
            if (curQ[ix] > 0) {
              curQ[ix] = 0;
              stoneCount--;
              if (!quotesOnly) curEff[ix] = curCat[ix];
            }
          } else if (isPrice(val)) {
            changed++;
            if (!(curQ[ix] > 0)) stoneCount++;
            curQ[ix] = val;
            if (!quotesOnly) curEff[ix] = val;
          }
        }
      }
    }

    if (!quotesOnly) {
      const sc = sample.catalogPrices;
      if (sc) {
        for (const id in sc) {
          const ix = coreIdToIdx[id];
          if (ix === undefined) continue;
          const val = sc[id];
          if (val === null) {
            changed++;
            curCat[ix] = 0;
            if (!(curQ[ix] > 0) && curEff[ix] > 0) {
              curEff[ix] = 0;
              pricedCount--;
            }
          } else if (isPrice(val)) {
            changed++;
            curCat[ix] = val;
            if (!(curQ[ix] > 0)) {
              if (!(curEff[ix] > 0)) pricedCount++;
              curEff[ix] = val;
            }
          }
        }
      }
      const ssc = sample.stoneCatalogPrices;
      if (ssc) {
        for (const lv in ssc) {
          const ix = stoneLvToIdx[lv];
          if (ix === undefined) continue;
          const val = ssc[lv];
          if (val === null) {
            changed++;
            curCat[ix] = 0;
            if (!(curQ[ix] > 0)) curEff[ix] = 0;
          } else if (isPrice(val)) {
            changed++;
            curCat[ix] = val;
            if (!(curQ[ix] > 0)) curEff[ix] = val;
          }
        }
      }
    }

    const ms = times.sampleMs[si];
    if (ms < prevMs) ordered = false;
    prevMs = ms;

    points[si + 1] = {
      at: sample.at,
      ms: ms,
      date: day.date,
      kind: 'update',
      source: sample.source || 'update',
      changed: changed,
      quoteCount: quoteCount,
      stoneCount: stoneCount,
      pricedCount: pricedCount,
      itemCount: itemCount,
      _q: curQ.slice(),
      _p: quotesOnly ? null : curEff.slice()
    };
  }

  if (!ordered) {
    points.sort(function (a, b) { return a.ms - b.ms; });
  }

  if (quotesOnly) {
    let qMap = dayQuoteCache.get(day);
    if (!qMap) { qMap = Object.create(null); dayQuoteCache.set(day, qMap); }
    qMap[cacheKey] = points;
  } else {
    if (!fullMap) { fullMap = Object.create(null); dayFullCache.set(day, fullMap); }
    fullMap[cacheKey] = points;
  }
  return points;
}

function concatDayPoints(days, serverId, quotesOnly) {
  const out = [];
  let prevMs = -Infinity;
  let ordered = true;
  for (let i = 0; i < days.length; i++) {
    const dayPts = replayDay(days[i], serverId, quotesOnly);
    for (let j = 0; j < dayPts.length; j++) {
      const pt = dayPts[j];
      if (pt.ms < prevMs) ordered = false;
      prevMs = pt.ms;
      out.push(pt);
    }
  }
  if (!ordered) out.sort(function (a, b) { return a.ms - b.ms; });
  return out;
}

/** 把某服的历史日文件还原成时间节点（带按日 + 按数据集多级 WeakMap 缓存）。 */
export function buildPoints(serverId, data) {
  const src = data || active;
  const days = (src && src.days) || [];
  if (!days.length) return [];
  const cacheKey = knownServerSet[serverId] ? serverId : '__custom__';
  let map = fullPointsCache.get(src);
  if (map && map[cacheKey]) return map[cacheKey];
  const points = concatDayPoints(days, serverId, false);
  if (src && typeof src === 'object') {
    if (!map) { map = Object.create(null); fullPointsCache.set(src, map); }
    map[cacheKey] = points;
  }
  return points;
}

/**
 * 仅供跨服趋势使用：只回放最近 maxDays 个自然日的本服真实报价向量 _q，
 * 跳过全目录基准价合并，且按日缓存供今日/3日/7日复用。
 */
export function buildQuotePoints(serverId, data, maxDays) {
  const src = data || active;
  const allDays = (src && src.days) || [];
  if (!allDays.length) return [];
  const take = maxDays > 0 && maxDays < allDays.length ? maxDays : allDays.length;
  const cacheKey = take + '|' + (knownServerSet[serverId] ? serverId : '__custom__');
  let map = quotePointsCache.get(src);
  if (map && map[cacheKey]) return map[cacheKey];
  const slice = take < allDays.length ? allDays.slice(-take) : allDays;
  const points = concatDayPoints(slice, serverId, true);
  if (src && typeof src === 'object') {
    if (!map) { map = Object.create(null); quotePointsCache.set(src, map); }
    map[cacheKey] = points;
  }
  return points;
}

/**
 * 将单日历史编译为按服索引的 TypedArray 基准与紧凑增量（按 day 对象 WeakMap 缓存）。
 * 今日增量刷新时，前 6 天历史编译结果永久复用，零重复字符串哈希查找。
 */
export function compileQuoteDay(day) {
  if (!day || !day.base) return null;
  let cached = dayCompiledQuoteCache.get(day);
  if (cached) return cached;

  const d = slimDay(day);
  if (d && d !== day) {
    cached = dayCompiledQuoteCache.get(d);
    if (cached) {
      dayCompiledQuoteCache.set(day, cached);
      return cached;
    }
  }
  const src = d || day;
  const nSrv = knownServerIds.length;
  const baseVecs = new Array(nSrv);
  const bpAll = (src.base && src.base.prices) || {};
  const bsAll = (src.base && src.base.stones) || {};

  for (let s = 0; s < nSrv; s++) {
    const sid = knownServerIds[s];
    const vec = new Float64Array(TREND_ITEM_COUNT);
    const bp = bpAll[sid];
    if (bp) {
      for (const id in bp) {
        const ix = coreIdToIdx[id];
        const v = bp[id];
        if (ix !== undefined && isPrice(v)) vec[ix] = v;
      }
    }
    const bs = bsAll[sid];
    if (bs) {
      for (const lv in bs) {
        const ix = stoneLvToIdx[lv];
        const v = bs[lv];
        if (ix !== undefined && isPrice(v)) vec[ix] = v;
      }
    }
    baseVecs[s] = vec;
  }

  const samples = Array.isArray(src.samples) ? src.samples : [];
  const pointRefs = new Array(1 + samples.length);
  pointRefs[0] = { at: src.base.at, date: src.date };
  const sampleDeltas = new Array(samples.length);

  for (let si = 0; si < samples.length; si++) {
    const smp = samples[si];
    pointRefs[si + 1] = { at: smp.at, date: src.date };
    const perSrv = new Array(nSrv);
    const spAll = smp.prices || null;
    const ssAll = smp.stones || null;
    for (let s = 0; s < nSrv; s++) {
      const sid = knownServerIds[s];
      const sp = spAll ? spAll[sid] : null;
      const ss = ssAll ? ssAll[sid] : null;
      if (!sp && !ss) {
        perSrv[s] = null;
        continue;
      }
      const idxs = [];
      const vals = [];
      if (sp) {
        for (const id in sp) {
          const ix = coreIdToIdx[id];
          if (ix === undefined) continue;
          const v = sp[id];
          if (v === null) {
            idxs.push(ix);
            vals.push(0);
          } else if (isPrice(v)) {
            idxs.push(ix);
            vals.push(v);
          }
        }
      }
      if (ss) {
        for (const lv in ss) {
          const ix = stoneLvToIdx[lv];
          if (ix === undefined) continue;
          const v = ss[lv];
          if (v === null) {
            idxs.push(ix);
            vals.push(0);
          } else if (isPrice(v)) {
            idxs.push(ix);
            vals.push(v);
          }
        }
      }
      perSrv[s] = idxs.length ? { idx: new Uint16Array(idxs), val: new Float64Array(vals) } : null;
    }
    sampleDeltas[si] = { at: smp.at, perSrv: perSrv };
  }

  cached = {
    date: src.date,
    baseAt: src.base.at,
    pointsCount: 1 + samples.length,
    pointRefs: pointRefs,
    baseVecs: baseVecs,
    sampleDeltas: sampleDeltas
  };
  dayCompiledQuoteCache.set(day, cached);
  if (d && d !== day) dayCompiledQuoteCache.set(d, cached);
  return cached;
}

/**
 * 17 服跨服趋势专用采样回放：只克隆最多 maxCols（含严格首尾）个采样节点向量，
 * 跳过不含采样点的整天与尾段样本，减少 91%+ Float64Array 分配。
 */
export function buildSampledQuoteMatrix(serverIds, data, maxDays, maxCols) {
  const src = data || active;
  const allDays = (src && src.days) || [];
  if (!allDays.length) {
    return { totalPoints: 0, pointRefs: [], heatPointRefs: [], columns: [], firstDate: '', lastDate: '', byServer: Object.create(null) };
  }
  const take = maxDays > 0 && maxDays < allDays.length ? maxDays : allDays.length;
  const slice = take < allDays.length ? allDays.slice(-take) : allDays;

  const compiledDays = [];
  let totalPoints = 0;
  for (let i = 0; i < slice.length; i++) {
    const cd = compileQuoteDay(slice[i]);
    if (!cd) continue;
    compiledDays.push(cd);
    totalPoints += cd.pointsCount;
  }
  if (!totalPoints) {
    return { totalPoints: 0, pointRefs: [], heatPointRefs: [], columns: [], firstDate: '', lastDate: '', byServer: Object.create(null) };
  }

  const pointRefs = new Array(totalPoints);
  let pPos = 0;
  for (let i = 0; i < compiledDays.length; i++) {
    const refs = compiledDays[i].pointRefs;
    for (let j = 0; j < refs.length; j++) pointRefs[pPos++] = refs[j];
  }

  const colCount = maxCols > 0 && totalPoints > maxCols ? maxCols : totalPoints;
  const wanted = new Int32Array(colCount);
  const last = totalPoints - 1;
  const denom = Math.max(1, colCount - 1);
  for (let c = 0; c < colCount; c++) {
    wanted[c] = colCount <= 1 ? 0 : Math.round((c * last) / denom);
  }

  const columns = new Array(colCount);
  const heatPointRefs = new Array(colCount);
  for (let c = 0; c < colCount; c++) {
    const ref = pointRefs[wanted[c]];
    heatPointRefs[c] = ref;
    columns[c] = ref.at;
  }

  const byServer = Object.create(null);
  const scratch = new Float64Array(TREND_ITEM_COUNT);
  let emptyZeroVec = null;
  const ids = Array.isArray(serverIds) ? serverIds : [];

  for (let i = 0; i < ids.length; i++) {
    const sid = ids[i];
    if (!sid || byServer[sid]) continue;
    const sIdx = serverIdToIdx[sid];
    if (sIdx === undefined) {
      if (!emptyZeroVec) emptyZeroVec = new Float64Array(TREND_ITEM_COUNT);
      const emptySnaps = new Array(colCount);
      for (let c = 0; c < colCount; c++) emptySnaps[c] = emptyZeroVec;
      byServer[sid] = emptySnaps;
      continue;
    }

    const snaps = new Array(colCount);
    let gIdx = 0;
    let wPtr = 0;
    for (let di = 0; di < compiledDays.length && wPtr < colCount; di++) {
      const cd = compiledDays[di];
      const dayEnd = gIdx + cd.pointsCount;
      if (wanted[wPtr] >= dayEnd) {
        gIdx = dayEnd;
        continue;
      }
      scratch.set(cd.baseVecs[sIdx]);
      while (wPtr < colCount && wanted[wPtr] === gIdx) {
        snaps[wPtr] = scratch.slice();
        wPtr++;
      }
      gIdx++;
      const deltas = cd.sampleDeltas;
      for (let si = 0; si < deltas.length && wPtr < colCount && wanted[wPtr] < dayEnd; si++) {
        const dl = deltas[si].perSrv[sIdx];
        if (dl) {
          const ix = dl.idx;
          const vl = dl.val;
          for (let k = 0; k < ix.length; k++) scratch[ix[k]] = vl[k];
        }
        while (wPtr < colCount && wanted[wPtr] === gIdx) {
          snaps[wPtr] = scratch.slice();
          wPtr++;
        }
        gIdx++;
      }
      gIdx = dayEnd;
    }
    byServer[sid] = snaps;
  }

  return {
    totalPoints: totalPoints,
    pointRefs: pointRefs,
    heatPointRefs: heatPointRefs,
    columns: columns,
    firstDate: compiledDays[0].date || '',
    lastDate: compiledDays[compiledDays.length - 1].date || '',
    byServer: byServer
  };
}

/** 分帧空闲预热各日 _q 缓存，避免点击 3 日 / 7 日时冷计算阻塞。 */
export function prewarmQuoteDays(serverIds, data) {
  const src = data || active;
  const days = (src && src.days) || [];
  if (days.length <= 1 || !Array.isArray(serverIds) || !serverIds.length) return function () {};
  let cancelled = false;
  let timer = null;
  // 从倒数第 2 天往更早预热（最后 1 天通常已随「今日」预热完毕）
  let dayIdx = days.length - 2;

  function step() {
    if (cancelled || dayIdx < 0) return;
    const day = days[dayIdx];
    dayIdx--;
    if (day && day.base) {
      for (let i = 0; i < serverIds.length; i++) {
        if (cancelled) return;
        replayDay(day, serverIds[i], true);
      }
    }
    if (!cancelled && dayIdx >= 0) {
      timer = setTimeout(step, 20);
    }
  }

  timer = setTimeout(step, 120);
  return function cancel() {
    cancelled = true;
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  };
}

export function filterPoints(points, range) {
  if (!points || !points.length) return [];
  const r = range || '24h';
  let cache = filterPointsCache.get(points);
  if (cache && cache[r]) return cache[r];

  let result = points;
  if (r === '24h') {
    const lastPt = points[points.length - 1];
    const last = lastPt.ms != null ? lastPt.ms : Date.parse(lastPt.at);
    if (Number.isFinite(last)) {
      const from = last - 24 * 3600000;
      const list = [];
      for (let i = 0; i < points.length; i++) {
        const pt = points[i];
        const ms = pt.ms != null ? pt.ms : Date.parse(pt.at);
        if (Number.isFinite(ms) && ms >= from) list.push(pt);
      }
      result = list.length ? list : points;
    }
  } else if (r === 'today' || r === '1d' || r === '3d') {
    const maxDays = r === '3d' ? 3 : 1;
    const dates = [];
    const seen = Object.create(null);
    for (let i = 0; i < points.length; i++) {
      const d = points[i].date;
      if (d && !seen[d]) {
        seen[d] = true;
        dates.push(d);
      }
    }
    if (dates.length > maxDays) {
      dates.sort();
      const keep = Object.create(null);
      for (let i = dates.length - maxDays; i < dates.length; i++) keep[dates[i]] = true;
      const list = [];
      for (let i = 0; i < points.length; i++) {
        if (keep[points[i].date]) list.push(points[i]);
      }
      result = list.length ? list : points;
    }
  }
  // '7d' / 'all' 返回全量（云端最多保留 7 天）

  if (!cache) {
    cache = Object.create(null);
    filterPointsCache.set(points, cache);
  }
  cache[r] = result;
  return result;
}

export function trendItems(opts) {
  opts = opts || {};
  const type = opts.type === 'material' || opts.type === 'product' || opts.type === 'stone' ? opts.type : 'all';
  const skillId = opts.skillId || '';
  const cacheKey = type + '|' + skillId;
  if (trendItemsCache[cacheKey]) return trendItemsCache[cacheKey];

  let list = items.slice();
  if (type !== 'all') {
    list = list.filter(function (i) { return i.kind === type; });
  }
  if (skillId === 'stone') {
    list = list.filter(function (i) { return i.kind === 'stone'; });
  } else if (skillId) {
    list = list.filter(function (i) {
      return i.kind !== 'stone' && (i.skillIds || [i.skillId]).indexOf(skillId) !== -1;
    });
  }
  list.sort(function (a, b) {
    if (a.skillOrder !== b.skillOrder) return a.skillOrder - b.skillOrder;
    if (a.kind !== b.kind) return a.kind === 'product' ? -1 : 1;
    if (a.tier !== b.tier) return b.tier - a.tier;
    return compareZh(a.name, b.name);
  });
  trendItemsCache[cacheKey] = list;
  return list;
}

export function trendItem(key) {
  return itemMap[key] || null;
}

export function priceOfPoint(point, item) {
  if (!point || !item) return null;
  if (point._p && item._idx !== undefined) {
    const v = point._p[item._idx];
    return v > 0 ? v : null;
  }
  if (item.kind === 'stone') {
    const v = point.stonePrices && point.stonePrices[item.level];
    return isPrice(v) ? v : null;
  }
  const v = point.prices && point.prices[item.id];
  return isPrice(v) ? v : null;
}

export function quoteOfPoint(point, item) {
  if (!point || !item) return null;
  if (point._q && item._idx !== undefined) {
    const v = point._q[item._idx];
    return v > 0 ? v : null;
  }
  if (item.kind === 'stone') {
    const v = point.stones && point.stones[item.level];
    return isPrice(v) ? v : null;
  }
  const v = point.quotes && point.quotes[item.id];
  return isPrice(v) ? v : null;
}

export function seriesOf(points, item) {
  if (!item || !points || !points.length) return [];
  const out = [];
  const idx = item._idx;
  const isStone = item.kind === 'stone';
  for (let i = 0; i < points.length; i++) {
    const point = points[i];
    let price = null;
    let quote = null;
    if (point._p && idx !== undefined) {
      const pv = point._p[idx];
      if (!(pv > 0)) continue;
      price = pv;
      const qv = point._q ? point._q[idx] : 0;
      quote = qv > 0 ? qv : null;
    } else {
      price = priceOfPoint(point, item);
      if (price == null) continue;
      const rawQ = isStone ? (point.stones && point.stones[item.level]) : (point.quotes && point.quotes[item.id]);
      quote = isPrice(rawQ) ? rawQ : null;
    }
    out.push({
      at: point.at,
      date: point.date,
      price: price,
      quote: quote,
      source: quote != null ? '本服报价' : '基准价'
    });
  }
  return out;
}

/** 零分配汇总单物品在区间节点内的首末价、涨跌幅、极值。 */
export function summarizeItemPoints(points, item, opts) {
  if (!item || !points || !points.length) {
    return { count: 0, first: null, last: null, changePct: null, min: null, max: null, source: '—' };
  }
  const quotesOnly = !!(opts && opts.quotesOnly);
  const idx = item._idx;
  const len = points.length;
  let count = 0;
  let first = 0;
  let last = 0;
  let min = Infinity;
  let max = -Infinity;
  let firstAt = '';
  let lastAt = '';
  let lastHasQuote = false;

  for (let i = 0; i < len; i++) {
    const pt = points[i];
    let v;
    let hasQ;
    if (quotesOnly) {
      if (pt._q && idx !== undefined) {
        v = pt._q[idx];
        if (!(v > 0)) continue;
      } else {
        v = quoteOfPoint(pt, item);
        if (v == null) continue;
      }
      hasQ = true;
    } else if (pt._p && idx !== undefined) {
      v = pt._p[idx];
      if (!(v > 0)) continue;
      hasQ = !!(pt._q && pt._q[idx] > 0);
    } else {
      v = priceOfPoint(pt, item);
      if (v == null) continue;
      hasQ = quoteOfPoint(pt, item) != null;
    }
    if (count === 0) {
      first = v;
      firstAt = pt.at;
    }
    last = v;
    lastAt = pt.at;
    lastHasQuote = hasQ;
    if (v < min) min = v;
    if (v > max) max = v;
    count++;
  }

  if (!count) {
    return { count: 0, first: null, last: null, changePct: null, min: null, max: null, source: '—' };
  }
  return {
    count: count,
    first: first,
    last: last,
    changePct: first > 0 ? (last / first - 1) * 100 : null,
    min: min,
    max: max,
    source: lastHasQuote ? '本服报价' : '基准价',
    firstAt: firstAt,
    lastAt: lastAt
  };
}

export function summarize(series) {
  if (!series || !series.length) {
    return { count: 0, first: null, last: null, changePct: null, min: null, max: null, source: '—' };
  }
  const first = series[0].price;
  const last = series[series.length - 1].price;
  let min = last;
  let max = last;
  for (let i = 0; i < series.length; i++) {
    const p = series[i].price;
    if (p < min) min = p;
    if (p > max) max = p;
  }
  return {
    count: series.length,
    first: first,
    last: last,
    changePct: first > 0 ? (last / first - 1) * 100 : null,
    min: min,
    max: max,
    source: series[series.length - 1].source,
    firstAt: series[0].at,
    lastAt: series[series.length - 1].at
  };
}

/** 区间涨跌榜（零临时对象单趟扫描）；官方服仅比较真实本服报价避免基准切换误报，自定义服回退基准价。 */
export function rankItems(points, list, limit) {
  if (!points || points.length < 2 || !list || !list.length) return [];
  let hasServerQuotes = false;
  for (let i = 0; i < points.length; i++) {
    if (points[i].quoteCount > 0 || points[i].stoneCount > 0) {
      hasServerQuotes = true;
      break;
    }
  }
  const sumOpts = hasServerQuotes ? { quotesOnly: true } : undefined;
  const rows = [];
  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    const summary = summarizeItemPoints(points, item, sumOpts);
    if (summary.count < 2) continue;
    if (summary.changePct == null || !Number.isFinite(summary.changePct)) continue;
    rows.push({ item: item, summary: summary });
  }
  rows.sort(function (a, b) {
    const d = Math.abs(b.summary.changePct) - Math.abs(a.summary.changePct);
    if (d) return d;
    return compareZh(a.item.name, b.item.name);
  });
  const cap = limit == null ? 12 : limit;
  return cap > 0 && rows.length > cap ? rows.slice(0, cap) : rows;
}

export function trendAtText(at) {
  const text = String(at || '');
  return text.length >= 16 ? text.slice(5, 16).replace('T', ' ') : text;
}

export function trendDateText(at) {
  return String(at || '').slice(0, 10);
}

function metaOf(data, kind) {
  const days = (data && data.days) || [];
  let points = 0;
  for (let i = 0; i < days.length; i++) {
    points += 1 + ((days[i].samples && days[i].samples.length) || 0);
  }
  return {
    updatedAt: (data && data.updatedAt) || '',
    generatedAt: (data && data.generatedAt) || '',
    catalogVersion: (data && data.catalogVersion) || '',
    days: days.length,
    points: points,
    serverIds: ((data && data.servers) || []).map(function (s) { return s.id; }),
    kind: kind || 'bundled',
    sourceLabel: kind === 'cloud' ? '云端历史' : '离线快照'
  };
}

let activeMeta = metaOf(active, 'bundled');

export const TREND_META = Object.assign({}, activeMeta);

export function getTrendData() {
  return active;
}

export function getTrendMeta() {
  return activeMeta;
}

export function applyTrendData(data, kind) {
  if (!data || !Array.isArray(data.days) || !data.days.length) return false;
  const days = [];
  for (let i = 0; i < data.days.length; i++) {
    const slim = slimDay(data.days[i]);
    if (slim) days.push(slim);
  }
  if (!days.length) return false;
  days.sort(function (a, b) {
    const da = String(a.date || '');
    const db = String(b.date || '');
    return da < db ? -1 : da > db ? 1 : 0;
  });
  active = {
    schema: 1,
    updatedAt: data.updatedAt || '',
    generatedAt: data.generatedAt || '',
    catalogVersion: data.catalogVersion || '',
    servers: data.servers || [],
    days: days
  };
  activeKind = kind === 'cloud' ? 'cloud' : 'bundled';
  activeMeta = metaOf(active, activeKind);
  Object.assign(TREND_META, activeMeta);
  notifyTrends();
  return true;
}

function initCloud() {
  if (cloudInited) return;
  if (!Taro.cloud || typeof Taro.cloud.init !== 'function') throw new Error('当前环境不支持云开发');
  Taro.cloud.init({ env: CLOUD_ENV, traceUser: false });
  cloudInited = true;
}

function getStorageAsync(key) {
  if (Taro.getStorage) {
    return new Promise(function (resolve) {
      try {
        const res = Taro.getStorage({
          key: key,
          success: function (r) { resolve(r ? r.data : null); },
          fail: function () { resolve(null); }
        });
        if (res && typeof res.then === 'function') {
          res.then(function (r) { resolve(r ? r.data : null); }, function () { resolve(null); });
        }
      } catch (e) {
        resolve(null);
      }
    });
  }
  try {
    return Promise.resolve(Taro.getStorageSync ? Taro.getStorageSync(key) : null);
  } catch (e) {
    return Promise.resolve(null);
  }
}

function setStorageAsync(key, data) {
  if (Taro.setStorage) {
    try {
      const res = Taro.setStorage({ key: key, data: data, fail: function () {} });
      if (res && typeof res.catch === 'function') res.catch(function () {});
      return;
    } catch (e) { /* ignore */ }
  }
  try {
    if (Taro.setStorageSync) Taro.setStorageSync(key, data);
  } catch (e) { /* 缓存失败不影响页面 */ }
}

function removeStorageAsync(key) {
  if (Taro.removeStorage) {
    try {
      const res = Taro.removeStorage({ key: key, fail: function () {} });
      if (res && typeof res.catch === 'function') res.catch(function () {});
      return;
    } catch (e) { /* ignore */ }
  }
  try {
    if (Taro.removeStorageSync) Taro.removeStorageSync(key);
  } catch (e) { /* ignore */ }
}

function parseMaybeJson(raw) {
  if (raw == null) return null;
  if (typeof raw === 'string') {
    try { return JSON.parse(raw); } catch (e) { return null; }
  }
  return typeof raw === 'object' ? raw : null;
}

function hydrateStorageCache() {
  if (hydrated) return Promise.resolve();
  if (hydratePromise) return hydratePromise;
  hydratePromise = (async function () {
    // 清理旧版超 1MB 的单键缓存，释放存储配额
    removeStorageAsync(LEGACY_CACHE_KEY);
    const meta = parseMaybeJson(await getStorageAsync(META_CACHE_KEY));
    if (!meta || !Array.isArray(meta.dates) || !meta.dates.length) {
      hydrated = true;
      return;
    }
    const dayDocs = await Promise.all(meta.dates.map(function (date) {
      return getStorageAsync(DAY_CACHE_PREFIX + date).then(function (raw) {
        const parsed = parseMaybeJson(raw);
        return parsed ? slimDay(parsed) : null;
      });
    }));
    const validDays = [];
    for (let i = 0; i < dayDocs.length; i++) {
      const d = dayDocs[i];
      if (d && d.date && d.base) {
        memDaysByDate[d.date] = d;
        validDays.push(d);
      }
    }
    if (validDays.length) {
      memMeta = meta;
      if (activeKind !== 'cloud' || !active.days.length) {
        applyTrendData({
          schema: 1,
          updatedAt: meta.updatedAt || '',
          generatedAt: meta.generatedAt || '',
          catalogVersion: meta.catalogVersion || '',
          servers: meta.servers || [],
          days: validDays
        }, 'cloud');
      }
    }
    hydrated = true;
  })().catch(function () {
    hydrated = true;
  });
  return hydratePromise;
}

function persistDayMeta(meta, days, windowStartDate, hadFailure) {
  const prevDates = (memMeta && Array.isArray(memMeta.dates)) ? memMeta.dates : [];
  const keepSet = Object.create(null);
  days.forEach(function (d) { if (d && d.date) keepSet[d.date] = true; });
  // 窗口内（>= windowStartDate）已有缓存日期绝不因本次单日超时被反向删除
  const mergedDates = Object.keys(keepSet);
  for (let i = 0; i < prevDates.length; i++) {
    const d = prevDates[i];
    if (keepSet[d]) continue;
    if (windowStartDate && String(d) >= String(windowStartDate) && memDaysByDate[d]) {
      keepSet[d] = true;
      mergedDates.push(d);
    }
  }
  mergedDates.sort();

  const pointsByDate = {};
  mergedDates.forEach(function (date) {
    const d = memDaysByDate[date];
    if (d) pointsByDate[date] = 1 + ((d.samples && d.samples.length) || 0);
  });

  // 若本次存在分片/单日拉取失败，不推进 fetchedAt 与 updatedAt，允许下次立即重试补齐
  memMeta = {
    fetchedAt: hadFailure ? (Number(memMeta && memMeta.fetchedAt) || 0) : Date.now(),
    updatedAt: hadFailure ? ((memMeta && memMeta.updatedAt) || '') : (meta.updatedAt || ''),
    generatedAt: meta.generatedAt || (memMeta && memMeta.generatedAt) || '',
    catalogVersion: meta.catalogVersion || (memMeta && memMeta.catalogVersion) || '',
    servers: meta.servers || (memMeta && memMeta.servers) || [],
    dates: mergedDates,
    pointsByDate: pointsByDate
  };
  setStorageAsync(META_CACHE_KEY, memMeta);

  // 仅清理严格早于 7 日窗口边界的过期日期键，避免网络抖动误删有效缓存
  for (let i = 0; i < prevDates.length; i++) {
    const d = prevDates[i];
    if (!keepSet[d] && (!windowStartDate || String(d) < String(windowStartDate))) {
      delete memDaysByDate[d];
      removeStorageAsync(DAY_CACHE_PREFIX + d);
    }
  }
}

async function fetchSingleCloudDay(db, date) {
  try {
    const res = await db.collection('prices').doc('history_' + date).get();
    const day = res && res.data;
    if (!day || !day.base) return null;
    const chunkCount = Number(day.chunks) || 0;
    if (chunkCount > 0) {
      const parts = await Promise.all(Array.from({ length: chunkCount }, function (_, i) {
        return db.collection('prices').doc('history_' + date + '_s' + i).get()
          .then(function (r) { return r && r.data; })
          .catch(function () { return null; });
      }));
      // 原子校验：任意分片缺失即整天丢弃，防止跳过中间 Delta 导致增量回放污染缓存
      const merged = [];
      for (let i = 0; i < chunkCount; i++) {
        const part = parts[i];
        if (!part || !Array.isArray(part.samples)) {
          if (typeof console !== 'undefined' && console.warn) {
            console.warn('[trends] missing chunk ' + i + '/' + chunkCount + ' for ' + date);
          }
          return null;
        }
        for (let j = 0; j < part.samples.length; j++) merged.push(part.samples[j]);
      }
      if (day.sampleCount != null && merged.length !== Number(day.sampleCount)) {
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('[trends] sampleCount mismatch for ' + date + ': ' + merged.length + ' != ' + day.sampleCount);
        }
        return null;
      }
      day.samples = merged;
      delete day.chunks;
      delete day.sampleCount;
    }
    return slimDay(day);
  } catch (e) {
    if (typeof console !== 'undefined' && console.warn) {
      console.warn('[trends] fetch day failed (' + date + '):', (e && (e.errMsg || e.message)) || e);
    }
    return null;
  }
}

async function fetchCloudIncremental(force) {
  initCloud();
  const db = Taro.cloud.database();
  const metaRes = await db.collection('prices').doc('history_meta').get();
  const meta = metaRes && metaRes.data;
  if (!meta || Number(meta.schema) !== 1 || !Array.isArray(meta.days) || !meta.days.length) {
    throw new Error('云端趋势索引不存在');
  }
  const picked = meta.days.slice(-7);
  const windowStartDate = picked[0] && picked[0].date ? String(picked[0].date) : '';
  const latestDate = picked[picked.length - 1].date;
  const metaUpdatedAt = meta.updatedAt || '';
  const prevUpdatedAt = (memMeta && memMeta.updatedAt) || '';

  const toFetch = [];
  for (let i = 0; i < picked.length; i++) {
    const entry = picked[i];
    const cached = memDaysByDate[entry.date];
    const cachedPts = cached ? 1 + ((cached.samples && cached.samples.length) || 0) : 0;
    const expectedPts = Number(entry.points) || 0;
    const isLatest = entry.date === latestDate;
    const need = !cached ||
      (expectedPts > 0 && cachedPts !== expectedPts) ||
      (isLatest && (force || metaUpdatedAt !== prevUpdatedAt));
    if (need) toFetch.push(entry.date);
  }

  // 所有 7 天均未变化：零日文档下载、零状态重建
  if (!toFetch.length) {
    const cachedDays = picked.map(function (e) { return memDaysByDate[e.date]; }).filter(Boolean);
    if (cachedDays.length) {
      persistDayMeta(meta, cachedDays, windowStartDate, false);
      if (activeKind !== 'cloud' || active.days.length !== cachedDays.length) {
        applyTrendData({
          schema: 1,
          updatedAt: metaUpdatedAt,
          generatedAt: meta.generatedAt || '',
          catalogVersion: meta.catalogVersion || '',
          servers: meta.servers || [],
          days: cachedDays
        }, 'cloud');
      }
      return { ok: true, source: 'cache', unchanged: true, fetchedDays: 0, meta: getTrendMeta(), data: active };
    }
  }

  let finishedAll = false;
  const coldStart = activeKind !== 'cloud' || !active.days.length;
  const fetchedList = await Promise.all(toFetch.map(function (date) {
    return fetchSingleCloudDay(db, date).then(function (slim) {
      if (slim) {
        memDaysByDate[date] = slim;
        setStorageAsync(DAY_CACHE_PREFIX + date, slim);
        // 首次冷拉取多天时，最新一天先到就先渲染首屏，不等其余 6 天
        if (coldStart && !finishedAll && date === latestDate && toFetch.length > 1) {
          applyTrendData({
            schema: 1,
            updatedAt: metaUpdatedAt,
            generatedAt: meta.generatedAt || '',
            catalogVersion: meta.catalogVersion || '',
            servers: meta.servers || [],
            days: [slim]
          }, 'cloud');
        }
      }
      return slim;
    });
  }));
  finishedAll = true;
  const hadFailure = fetchedList.some(function (x) { return !x; });

  const days = picked.map(function (entry) { return memDaysByDate[entry.date]; }).filter(function (d) { return d && d.base; });
  if (!days.length) throw new Error('云端趋势节点为空');

  const data = {
    schema: 1,
    updatedAt: hadFailure ? ((memMeta && memMeta.updatedAt) || metaUpdatedAt) : metaUpdatedAt,
    generatedAt: meta.generatedAt || '',
    catalogVersion: meta.catalogVersion || '',
    servers: meta.servers || [],
    days: days
  };
  applyTrendData(data, 'cloud');
  persistDayMeta(meta, days, windowStartDate, hadFailure);
  return {
    ok: true,
    partial: hadFailure,
    source: 'cloud',
    fetchedDays: fetchedList.filter(Boolean).length,
    meta: getTrendMeta(),
    data: active
  };
}

/**
 * 载入趋势：内存热态 > 按日分键缓存 > 增量云拉取 > 打包快照。
 * force=true 时跳过 5 分钟 TTL，供页面刷新按钮使用。
 */
export async function loadTrendData(force) {
  if (!isCloudConfigured()) {
    await ensureBundledTrends();
    return { ok: true, source: 'bundled', meta: getTrendMeta(), data: active };
  }
  if (!force && inflightLoad) return inflightLoad;

  const task = (async function () {
    await hydrateStorageCache();
    if (!force && memMeta && activeKind === 'cloud' && active.days.length && Date.now() - Number(memMeta.fetchedAt || 0) < CACHE_TTL) {
      return { ok: true, source: 'cache', fetchedDays: 0, meta: getTrendMeta(), data: active };
    }
    try {
      return await fetchCloudIncremental(!!force);
    } catch (e) {
      if (typeof console !== 'undefined' && console.warn) {
        console.warn('[trends] loadTrendData failed:', (e && (e.errMsg || e.message)) || e);
      }
      if (activeKind === 'cloud' && active.days.length) {
        return { ok: false, source: 'cache', meta: getTrendMeta(), data: active, error: e.message };
      }
      await ensureBundledTrends();
      return { ok: false, source: 'bundled', meta: getTrendMeta(), data: active, error: e.message };
    }
  })();

  if (!force) {
    inflightLoad = task.then(function (r) { inflightLoad = null; return r; }, function (err) { inflightLoad = null; throw err; });
    return inflightLoad;
  }
  return task;
}

// 非微信端或离线兜底轻量初始化；微信端不在启动时同步阻塞读取 MB 级 storage，
// 由走势/自选页按需异步加载。
if (!IS_WEAPP) {
  ensureBundledTrends();
}

export { items as TREND_ITEMS };
