/**
 * 云开发 databaseupdate 的单次 query 上限约 512KB，超过会被截断并报
 * “SymanticError: no action found”。这里把一天的历史拆成多篇文档：
 *   history_DATE       meta + base（+ chunks 字段）
 *   history_DATE_sN    第 N 片 samples
 */
export const SAFE_QUERY_BYTES = 420 * 1024;
export const CHUNK_BYTES = 380 * 1024;

function isPositivePrice(v) {
  return typeof v === 'number' && Number.isFinite(v) && v > 0;
}

function slimBucket(bucket, allowSet, allowNull) {
  if (!bucket || typeof bucket !== 'object') return undefined;
  let out = null;
  for (const id of Object.keys(bucket)) {
    if (allowSet && !allowSet.has(id)) continue;
    const v = bucket[id];
    if ((allowNull && v === null) || isPositivePrice(v)) {
      if (!out) out = {};
      out[id] = v;
    }
  }
  return out || undefined;
}

function slimServerBuckets(buckets, allowSet, allowNull) {
  if (!buckets || typeof buckets !== 'object') return undefined;
  let out = null;
  for (const sid of Object.keys(buckets)) {
    const b = slimBucket(buckets[sid], allowSet, allowNull);
    if (b) {
      if (!out) out = {};
      out[sid] = b;
    }
  }
  return out || undefined;
}

/**
 * 构建侧预裁剪单日历史：
 * - 剔除 requested / coverage 等调试日志与非核心 556 目录物品；
 * - 保留 561 核心目录与 1–8 级五行石，并在 samples 中保留 null 下架墓碑；
 * - 标记 slim: 1，使小程序端 slimDay() O(1) 短路零主线程消耗。
 */
export function preSlimHistoryDay(day, coreIdSet, stoneLvSet) {
  if (!day || !day.base) return null;
  const base = day.base;
  const nextBase = {
    at: base.at,
    source: base.source || 'seed'
  };
  const bCat = slimBucket(base.catalogPrices, coreIdSet, false);
  const bSCat = slimBucket(base.stoneCatalogPrices, stoneLvSet, false);
  const bP = slimServerBuckets(base.prices, coreIdSet, false);
  const bS = slimServerBuckets(base.stones, stoneLvSet, false);
  if (bCat) nextBase.catalogPrices = bCat;
  if (bSCat) nextBase.stoneCatalogPrices = bSCat;
  if (bP) nextBase.prices = bP;
  if (bS) nextBase.stones = bS;

  const rawSamples = Array.isArray(day.samples) ? day.samples : [];
  const nextSamples = [];
  for (let i = 0; i < rawSamples.length; i++) {
    const s = rawSamples[i];
    if (!s || !s.at) continue;
    const ns = { at: s.at, source: s.source || 'update' };
    const sCat = slimBucket(s.catalogPrices, coreIdSet, true);
    const sSCat = slimBucket(s.stoneCatalogPrices, stoneLvSet, true);
    const sP = slimServerBuckets(s.prices, coreIdSet, true);
    const sS = slimServerBuckets(s.stones, stoneLvSet, true);
    if (sCat) ns.catalogPrices = sCat;
    if (sSCat) ns.stoneCatalogPrices = sSCat;
    if (sP) ns.prices = sP;
    if (sS) ns.stones = sS;
    nextSamples.push(ns);
  }

  return {
    slim: 1,
    schemaVersion: day.schemaVersion || 1,
    date: day.date,
    itemCount: coreIdSet ? coreIdSet.size : Number(day.itemCount) || 0,
    base: nextBase,
    samples: nextSamples
  };
}

export function queryOf(docId, data) {
  return 'db.collection("prices").doc("' + docId + '").set({data:' + JSON.stringify(data) + '})';
}

export function removeQueryOf(docId) {
  return 'db.collection("prices").doc("' + docId + '").remove()';
}

export function buildHistoryDocs(date, day) {
  const mainId = 'history_' + date;
  if (Buffer.byteLength(queryOf(mainId, day)) <= SAFE_QUERY_BYTES) {
    return [{ id: mainId, data: day }];
  }
  const head = Object.assign({}, day, { samples: [] });
  const groups = [];
  let cur = [], curBytes = 0;
  for (const sample of day.samples || []) {
    const size = Buffer.byteLength(JSON.stringify(sample)) + 1;
    if (cur.length && curBytes + size > CHUNK_BYTES) { groups.push(cur); cur = []; curBytes = 0; }
    cur.push(sample); curBytes += size;
  }
  if (cur.length) groups.push(cur);
  head.chunks = groups.length;
  head.sampleCount = (day.samples || []).length;
  const docs = [{ id: mainId, data: head }];
  groups.forEach(function (list, i) {
    docs.push({ id: mainId + '_s' + i, data: { schemaVersion: day.schemaVersion, date: date, part: i, samples: list } });
  });
  return docs;
}
