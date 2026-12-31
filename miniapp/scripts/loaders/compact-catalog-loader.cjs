'use strict';

const assert = require('node:assert/strict');

const ITEM_BASE_KEYS = ['id', 'name', 'skillId', 'category', 'kind', 'tier', 'source', 'base', 'custom'];
const RECIPE_BASE_KEYS = ['id', 'kind', 'skillId', 'name', 'level', 'tier', 'energy', 'fee', 'outputs', 'materials', 'note', 'verified', 'origin', 'custom'];

function encodeCompactCatalog(cat) {
  const dict = [];
  const dictIdx = new Map();
  function intern(val) {
    if (val === undefined) return -1;
    const key = typeof val + ':' + JSON.stringify(val);
    if (!dictIdx.has(key)) {
      dictIdx.set(key, dict.length);
      dict.push(val);
    }
    return dictIdx.get(key);
  }

  const items = Array.isArray(cat.items) ? cat.items : [];
  const itemIdToIdx = new Map();
  const I = items.map(function (it, idx) {
    itemIdToIdx.set(it.id, idx);
    const extra = {};
    let hasExtra = false;
    for (const k of Object.keys(it)) {
      if (ITEM_BASE_KEYS.indexOf(k) === -1) {
        extra[k] = it[k];
        hasExtra = true;
      }
    }
    const row = [
      it.id,
      it.name,
      intern(it.skillId),
      intern(it.category),
      intern(it.kind),
      it.tier === undefined ? null : it.tier,
      intern(it.source),
      it.base === undefined ? null : it.base,
      it.custom === undefined ? -1 : (it.custom ? 1 : 0)
    ];
    if (hasExtra) row.push(extra);
    return row;
  });

  const recipes = Array.isArray(cat.recipes) ? cat.recipes : [];
  const R = recipes.map(function (r) {
    const outs = (r.outputs || []).map(function (o) {
      const ref = itemIdToIdx.has(o.item) ? itemIdToIdx.get(o.item) : o.item;
      const arr = [ref, o.qty];
      const hasMin = o.qtyMin !== undefined;
      const hasMax = o.qtyMax !== undefined;
      const hasChance = o.chance !== undefined;
      if (hasMin || hasMax || hasChance) {
        arr.push(hasMin ? o.qtyMin : null, hasMax ? o.qtyMax : null);
        if (hasChance) arr.push(o.chance);
      }
      return arr;
    });
    const mats = (r.materials || []).map(function (m) {
      const ref = itemIdToIdx.has(m.item) ? itemIdToIdx.get(m.item) : m.item;
      return [ref, m.qty];
    });
    const extra = {};
    let hasExtra = false;
    for (const k of Object.keys(r)) {
      if (RECIPE_BASE_KEYS.indexOf(k) === -1) {
        extra[k] = r[k];
        hasExtra = true;
      }
    }
    const row = [
      r.id,
      intern(r.kind),
      intern(r.skillId),
      r.name,
      r.level === undefined ? null : r.level,
      r.tier === undefined ? null : r.tier,
      r.energy === undefined ? null : r.energy,
      r.fee === undefined ? null : r.fee,
      outs,
      mats,
      intern(r.note),
      r.verified === undefined ? -1 : (r.verified ? 1 : 0),
      intern(r.origin),
      r.custom === undefined ? -1 : (r.custom ? 1 : 0)
    ];
    if (hasExtra) row.push(extra);
    return row;
  });

  const P = {};
  const sp = cat.serverPrices || {};
  for (const sid of Object.keys(sp)) {
    const bucket = sp[sid] || {};
    const flat = [];
    for (const id of Object.keys(bucket)) {
      flat.push(itemIdToIdx.has(id) ? itemIdToIdx.get(id) : id, bucket[id]);
    }
    P[sid] = flat;
  }

  return {
    meta: cat.meta,
    tiers: cat.tiers,
    skills: cat.skills,
    servers: cat.servers,
    stoneMeta: cat.stoneMeta,
    stones: cat.stones,
    stonePrices: cat.stonePrices,
    stoneRecipes: cat.stoneRecipes,
    D: dict,
    I: I,
    R: R,
    P: P
  };
}

function hydrateCompactCatalog(c) {
  var D = c.D;
  var I = c.I;
  var items = new Array(I.length);
  for (var i = 0; i < I.length; i++) {
    var r = I[i];
    var it = { id: r[0], name: r[1] };
    if (r[2] >= 0) it.skillId = D[r[2]];
    if (r[3] >= 0) it.category = D[r[3]];
    if (r[4] >= 0) it.kind = D[r[4]];
    if (r[5] !== null) it.tier = r[5];
    if (r[6] >= 0) it.source = D[r[6]];
    if (r[7] !== null) it.base = r[7];
    if (r[8] >= 0) it.custom = r[8] === 1;
    if (r.length > 9 && r[9]) Object.assign(it, r[9]);
    items[i] = it;
  }
  var R = c.R;
  var recipes = new Array(R.length);
  for (var j = 0; j < R.length; j++) {
    var rr = R[j];
    var rawO = rr[8];
    var outs = new Array(rawO.length);
    for (var oi = 0; oi < rawO.length; oi++) {
      var o = rawO[oi];
      var out = { item: typeof o[0] === 'number' ? items[o[0]].id : o[0], qty: o[1] };
      if (o.length > 2 && o[2] !== null) out.qtyMin = o[2];
      if (o.length > 3 && o[3] !== null) out.qtyMax = o[3];
      if (o.length > 4 && o[4] !== null) out.chance = o[4];
      outs[oi] = out;
    }
    var rawM = rr[9];
    var mats = new Array(rawM.length);
    for (var mi = 0; mi < rawM.length; mi++) {
      var m = rawM[mi];
      mats[mi] = { item: typeof m[0] === 'number' ? items[m[0]].id : m[0], qty: m[1] };
    }
    var rec = { id: rr[0] };
    if (rr[1] >= 0) rec.kind = D[rr[1]];
    if (rr[2] >= 0) rec.skillId = D[rr[2]];
    rec.name = rr[3];
    if (rr[4] !== null) rec.level = rr[4];
    if (rr[5] !== null) rec.tier = rr[5];
    if (rr[6] !== null) rec.energy = rr[6];
    if (rr[7] !== null) rec.fee = rr[7];
    rec.outputs = outs;
    rec.materials = mats;
    if (rr[10] >= 0) rec.note = D[rr[10]];
    if (rr[11] >= 0) rec.verified = rr[11] === 1;
    if (rr[12] >= 0) rec.origin = D[rr[12]];
    if (rr[13] >= 0) rec.custom = rr[13] === 1;
    if (rr.length > 14 && rr[14]) Object.assign(rec, rr[14]);
    recipes[j] = rec;
  }
  var serverPrices = {};
  var P = c.P;
  var sids = Object.keys(P);
  for (var si = 0; si < sids.length; si++) {
    var sid = sids[si];
    var flat = P[sid];
    var bucket = {};
    for (var pi = 0; pi < flat.length; pi += 2) {
      var ref = flat[pi];
      bucket[typeof ref === 'number' ? items[ref].id : ref] = flat[pi + 1];
    }
    serverPrices[sid] = bucket;
  }
  return {
    meta: c.meta,
    tiers: c.tiers,
    skills: c.skills,
    items: items,
    recipes: recipes,
    servers: c.servers,
    serverPrices: serverPrices,
    stoneMeta: c.stoneMeta,
    stones: c.stones,
    stonePrices: c.stonePrices,
    stoneRecipes: c.stoneRecipes
  };
}

function compactCatalogLoader(source) {
  const rawCatalog = JSON.parse(source);
  const compact = encodeCompactCatalog(rawCatalog);
  const check = hydrateCompactCatalog(compact);
  assert.deepStrictEqual(check, rawCatalog, 'compact-catalog-loader lossless check failed');
  const jsonStr = JSON.stringify(compact)
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
  return 'module.exports = (' + hydrateCompactCatalog.toString() + ')(JSON.parse(\'' + jsonStr + '\'));\n';
}

compactCatalogLoader.encodeCompactCatalog = encodeCompactCatalog;
compactCatalogLoader.hydrateCompactCatalog = hydrateCompactCatalog;

module.exports = compactCatalogLoader;
