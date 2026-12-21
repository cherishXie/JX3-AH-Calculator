#!/usr/bin/env node
/**
 * 落地审计数据回归：
 *   node scripts/test-audit-data.cjs
 * 依赖 assets/audit-data.js、access-data.js、profit.js、landability.js。
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const sb = { window: {} };
vm.createContext(sb);
const run = (f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), sb);
run('assets/data.js');
sb.window.JX3Core = { U: { fmt: (v, d) => Number(v).toFixed(d == null ? 2 : d) } };
run('assets/access-data.js');
run('assets/profit.js');
run('assets/landability.js');
run('assets/audit-data.js');

const D = sb.window.JX3Data;
const A = sb.window.JX3Audit;
const P = sb.window.JX3Profit;
const L = sb.window.JX3Landability;
const SID = 's_mengjiangnan';
const server = A.servers[SID];
const recipeByName = (name) => (D.recipes || []).find((r) => r.name === name);

assert.ok(A.meta.snapshots >= 46, '快照数应不少于 46，实际 ' + A.meta.snapshots);
// 2026-12-05 最新行情快照下的梦江南基线（区间产量/掉率口径修复后）；每次价格更新后需重新生成 audit-data 并复核这些数字。
assert.equal(JSON.stringify(server.counts), JSON.stringify({ A: 59, B: 59, C: 200, feasible: 203, positive: 122 }));
assert.equal(JSON.stringify(server.countsLocal), JSON.stringify({ A: 64, B: 55, C: 199, feasible: 204, positive: 123 }));
assert.equal(A.servers.s_mengjiangnan.items.quote, 772);
assert.equal(A.servers.s_mengjiangnan.items.vendor, 10);
assert.equal(A.servers.s_mengjiangnan.items.base, 247);

const cooking = D.recipes.filter((r) => r.skillId === 'pengren');
assert.equal(cooking.length, 89, '烹饪应补齐到 89 条当前配方');
const wind = cooking.filter((r) => /^风语/.test(r.name));
assert.equal(wind.length, 33, '风语烹饪应有 33 条');
assert.ok(wind.filter((r) => r.tier === 4).length >= 10, '风语紫色配方应有多条');

const medicine = D.recipes.filter((r) => r.skillId === 'zhiyao');
assert.equal(medicine.length, 62, '制药应补齐到 62 条当前配方');
const medWind = medicine.filter((r) => /^风语/.test(r.name));
assert.equal(medWind.length, 28, '风语制药应有 28 条');
assert.ok(medWind.filter((r) => r.tier === 4).length >= 10, '风语紫药应有多条');

const gradeOf = (name) => {
  const r = recipeByName(name);
  assert.ok(r, name + ' 配方存在');
  return server.recipes[r.id];
};
assert.equal(gradeOf('玄元星平衫').g, 'C');
assert.ok(gradeOf('玄元星平衫').b.includes('玄元星平衫'), '玄元星平衫产出无本服报价，应计入瓶颈');
assert.equal(gradeOf('苍生·巴山凝神丹').g, 'A');
assert.equal(gradeOf('苍生·絮泊磨石（疗伤）').g, 'A');
assert.equal(gradeOf('定魂丹砂').g, 'C');
assert.equal(gradeOf('归营旌').g, 'C', '跨服严格视图归营旌 C');
assert.ok(['B', 'C'].includes(gradeOf('归营旌').gd), '跨服默认视图归营旌可为 B/C');
assert.equal(gradeOf('归营旌').gl, 'B', '本服视图归营旌 B');

const rows = Object.entries(server.recipes).map(([id, r]) => {
  const rec = (D.recipes || []).find((x) => x.id === id) || {};
  return { id, name: rec.name || id, skill: rec.skillId || '', grade: r.gl, perE: r.p, medianPerE: r.mp, profit: r.pr, energy: r.e, outCov: r.oc, selfCraft: r.sc };
});
const plan = L.plan(rows, 3000, { includeSelfCraft: false, localOnly: true });
assert.ok(plan.energyUsed >= 2900, '本服混合组合应接近用满精力，实际 ' + plan.energyUsed);
assert.ok(plan.profit > 84000 && plan.profit < 86500, '本服混合组合利润 ' + plan.profit);

const forge = L.plan(rows.filter((r) => r.skill === 'duanzao'), 3000, { includeSelfCraft: false, localOnly: true });
assert.equal(forge.energyUsed, 3000);
assert.ok(forge.profit > 25000 && forge.profit < 27000, '本服锻造利润 ' + forge.profit);
const sew = L.plan(rows.filter((r) => r.skill === 'fengren'), 3000, { includeSelfCraft: false, localOnly: true });
assert.ok(sew.energyUsed > 2600, '本服缝纫组合应接近用满精力，实际 ' + sew.energyUsed);
assert.ok(sew.profit > 31500 && sew.profit < 35000, '本服缝纫利润 ' + sew.profit);

const coal = (D.items || []).find((i) => i.id === 'm_m_5_31993');
assert.ok(P.vendorPrice({ quotes: {}, catalog: {} }, coal.id) > 0, '煤炭应有商店价');
assert.equal(L.isHard('dimai'), true);
assert.equal(L.isVendor('m_m_5_10176'), true);

console.log('PASS: audit data, grades, quotes, vendor, per-skill plans');
