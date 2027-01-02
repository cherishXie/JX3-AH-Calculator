#!/usr/bin/env node
/**
 * 商店价优先回归：
 *   node scripts/test-vendor-pricing.cjs
 *
 * 覆盖：
 * 1. 配方材料里哪些是商店可购；
 * 2. 主计算器（core.js）对商店可购材料优先用商店固定价；
 * 3. 手动校准价优先于商店价；
 * 4. 落地校验（profit.js）的采购链标记「商店」。
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const sb = { window: {}, console };
vm.createContext(sb);
const run = (f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), sb);

run('assets/data.js');
run('assets/access-data.js');
run('assets/core.js');
run('assets/profit.js');

const D = sb.window.JX3Data;
const A = sb.window.JX3Access;
const C = sb.window.JX3Core;
const P = sb.window.JX3Profit;
const itemById = Object.fromEntries(D.items.map((i) => [i.id, i]));
const isVendor = (id) => {
  const a = A.items && A.items[id];
  return !!(a && (a.t === 'vendor' || a.v));
};

// ---- 1. 配方中的商店可购材料清单 ----
const vendorMaterials = new Map();
for (const recipe of D.recipes || []) {
  if (recipe.kind !== 'craft') continue;
  for (const mat of recipe.materials || []) {
    if (!isVendor(mat.item)) continue;
    const row = vendorMaterials.get(mat.item) || { id: mat.item, name: itemById[mat.item].name, recipes: new Set(), qty: 0 };
    row.recipes.add(recipe.id);
    row.qty += Number(mat.qty) || 0;
    vendorMaterials.set(mat.item, row);
  }
}
const vendorList = [...vendorMaterials.values()].sort((a, b) => b.recipes.size - a.recipes.size);
const goldVendor = vendorList.filter((v) => (A.items[v.id].c || 'gold') !== 'token');
const tokenVendor = vendorList.filter((v) => A.items[v.id].c === 'token');
assert.equal(vendorList.length, 52, '配方中应有 52 个商店可购材料，实际 ' + vendorList.length);
assert.equal(goldVendor.length, 40, '其中金币商店材料应为 40 个，实际 ' + goldVendor.length);
assert.equal(tokenVendor.length, 12, '其中代币商店材料应为 12 个，实际 ' + tokenVendor.length);
assert.ok(vendorList.some((v) => v.name === '百染线' && v.recipes.size === 34), '百染线应出现在 34 条配方中');
assert.ok(vendorList.some((v) => v.name === '炼火石'), '炼火石应为商店可购');
assert.ok(vendorList.some((v) => v.name === '藤椒'), '藤椒应为商店可购');
assert.ok(!vendorList.some((v) => v.name === '地脉玄元'), '地脉玄元不是商店可购');
assert.ok(tokenVendor.some((v) => v.name === '五味子'), '五味子应为代币商店');
assert.equal(C.Calc.shopPrice('m_m_5_30835'), null, '代币商店不应套用金币固定价');

// ---- 2. core：商店价优先于本服拍卖价 ----
C.Store.init();
// 商店价回退测试先移除默认固定价；固定价默认写入由 test-fixed-prices.cjs 覆盖。
C.Store.removeFixedPrice('bairanxian');
C.Store.removeFixedPrice('m_m_5_31995');
const shopBefore = C.Calc.shopPrice('bairanxian');
assert.ok(shopBefore && shopBefore.value > 0, '百染线应有商店价');
const SID = (D.servers.find((s) => Number((D.serverPrices[s.id] || {}).bairanxian) > shopBefore.value && Number((D.serverPrices[s.id] || {}).dimai) > 0) || D.servers[0]).id;
if (!(Number((D.serverPrices[SID] || {}).bairanxian) > shopBefore.value)) {
  D.serverPrices[SID] = Object.assign({}, D.serverPrices[SID], { bairanxian: shopBefore.value + 5 });
}
if (!(Number((D.serverPrices[SID] || {}).dimai) > 0)) {
  D.serverPrices[SID] = Object.assign({}, D.serverPrices[SID], { dimai: 50 });
}
const bairanxianQuote = C.Store.price(SID, 'bairanxian');
assert.ok(bairanxianQuote.v > shopBefore.value, '测试服百染线拍卖价应高于商店价');

const marketBasis = C.Calc.unitCost('bairanxian', { serverId: SID, basis: 'market' });
assert.equal(marketBasis.source, 'vendor', '市场价口径下商店可购材料应优先商店价');
assert.equal(marketBasis.value, shopBefore.value, '应使用商店固定价');
assert.equal(marketBasis.vendorSource, '主城针线商');

const minBasis = C.Calc.unitCost('bairanxian', { serverId: SID, basis: 'min' });
assert.equal(minBasis.value, shopBefore.value, '取最低口径下商店价更低时应取商店价');

// 非商店物品仍走行情
const dimai = C.Calc.unitCost('dimai', { serverId: SID, basis: 'market' });
assert.equal(dimai.source, 'market', '非商店物品应继续使用行情价');

// ---- 3. 手动校准价优先 ----
C.Store.state.prices[SID] = C.Store.state.prices[SID] || {};
C.Store.state.prices[SID].bairanxian = { v: 9.99, t: Date.now() };
const manual = C.Calc.unitCost('bairanxian', { serverId: SID, basis: 'market' });
assert.equal(manual.value, 9.99, '手动校准价应优先于商店价');
assert.equal(manual.manual, true);

const recipe = D.recipes.find((r) => r.name === '玄元星平衫');
const calc = C.Calc.recipe(recipe, { serverId: SID, basis: 'market' });
const bairanxianRow = calc.materials.find((m) => m.itemId === 'bairanxian');
assert.equal(bairanxianRow.unit, 9.99, '配方材料行应使用手动价');
assert.equal(bairanxianRow.manual, true);

// 清掉手动价，恢复商店价
delete C.Store.state.prices[SID].bairanxian;
const restored = C.Calc.recipe(recipe, { serverId: SID, basis: 'market' });
const restoredRow = restored.materials.find((m) => m.itemId === 'bairanxian');
assert.equal(restoredRow.unit, shopBefore.value, '清除手动价后应回退商店价');
assert.equal(restoredRow.vendor, true);

// 代币商店材料在配方行里单独标记，且不套用金币商店价
const basan = D.recipes.find((r) => r.name === '苍生·巴山凝神丹');
const basanCalc = C.Calc.recipe(basan, { serverId: 's_mengjiangnan', basis: 'market' });
const wuwei = basanCalc.materials.find((m) => m.itemId === 'm_m_5_30835');
assert.equal(wuwei.vendor, false, '五味子不应按金币商店价');
assert.equal(wuwei.token, true, '五味子应标记为代币商店');
assert.equal(wuwei.source, 'market', '代币商店材料按行情价估算');
const yaoguan = basanCalc.materials.find((m) => m.itemId === 'm_m_5_31995');
assert.equal(yaoguan.vendor, true, '药罐应按金币商店价');

// ---- 4. profit：采购链标记商店 ----
// profit.js 现在优先使用固定价；本节验证商店链，先清掉默认固定价。
C.Store.state.fixedPrices = {};
const point = {
  quotes: D.serverPrices.s_mengjiangnan || {},
  catalog: Object.fromEntries(D.items.map((i) => [i.id, i.base]))
};
const ev = P.evaluate('m_m_5_89328', point, 0.05); // 苍生·巴山凝神丹
assert.equal(ev.ok, true, '苍生·巴山凝神丹应可完整核算');
assert.ok(ev.chain.some((row) => row.path === '商店'), '采购链应包含商店价材料');
assert.equal(ev.path, '商店+购买');
const vendorChain = ev.chain.filter((row) => row.path === '商店');
assert.ok(vendorChain.some((row) => row.itemId === 'm_m_5_31995'), '药罐应按金币商店价');
assert.ok(!vendorChain.some((row) => row.itemId === 'm_m_5_30835'), '五味子为代币商店，不应标成金币商店价');

console.log('PASS: vendor materials', vendorList.length, '| core shop-first | manual override | profit chain');
