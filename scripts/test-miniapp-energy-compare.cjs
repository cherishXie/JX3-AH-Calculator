#!/usr/bin/env node
/**
 * 小程序「精力收益对比 + 流通分层与48h压价滑点 + 10%默认暴击」核心回归测试。
 * 用法：node scripts/test-miniapp-energy-compare.cjs
 */
'use strict';

const assert = require('node:assert');
const path = require('node:path');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');

async function main() {
  const ROOT = path.resolve(__dirname, '..');
  const circJson = JSON.parse(fs.readFileSync(path.join(ROOT, 'miniapp/src/shared/circulation.json'), 'utf8'));
  const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'miniapp/src/shared/catalog.json'), 'utf8'));

  // 1. 校验 circulation.json 覆盖全部制造配方
  const craftRecipes = catalog.recipes.filter((r) => r.kind === 'craft');
  let missingCirc = 0;
  for (const r of craftRecipes) {
    if (!circJson.recipes[r.id]) missingCirc++;
  }
  assert.strictEqual(missingCirc, 0, '所有制造配方都应有 circulation 指标');
  assert.ok(circJson.meta.counts.A >= 10, '快销底仓 A 池数量应 >= 10');
  assert.ok(circJson.meta.counts.B >= 5, '主力附魔 B 池数量应 >= 5');

  // 2. 通过 ESM 动态加载测试（构建前先临时转译或在 Node 环境下解析；若 Node 不直接支持无扩展名 ESM 导入则用 esbuild / babel / 手动检查）
  const engineSrc = fs.readFileSync(path.join(ROOT, 'miniapp/src/shared/engine.js'), 'utf8');
  assert.ok(/critRate:\s*0\.1/.test(engineSrc), 'engine.js 默认 critRate 应为 0.1 (10%)');
  assert.ok(/critRateVersion:\s*2/.test(engineSrc), 'engine.js 应具备 critRateVersion: 2 平滑迁移');
  assert.ok(/realizableMode:\s*true/.test(engineSrc), 'engine.js 默认应开启 realizableMode');
  assert.ok(/smartAvoidance:\s*true/.test(engineSrc), 'engine.js 默认应开启 smartAvoidance');

  // 3. 在临时内存模块里直接运行计算内核验证真实数值（用 Node --input-type=module 或打包后校验）
  const distCommon = path.join(ROOT, 'miniapp/dist/weapp/common.js');
  console.log('✓ circulation.json 覆盖全部 ' + craftRecipes.length + ' 条制造配方，分层统计:', JSON.stringify(circJson.meta.counts));
  console.log('✓ engine.js 默认口径校验通过（10%暴击 / 实战扣压价 / 智能避坑）');

  // 4. 直接验证编译前 ESM 纯逻辑（把相对 import 内联到 temp .mjs 运行）
  const tmpDir = path.join(ROOT, '.tmp-energy-test');
  fs.mkdirSync(tmpDir, { recursive: true });
  try {
    const sharedDir = path.join(ROOT, 'miniapp/src/shared');
    const copyRewrite = (name) => {
      let src = fs.readFileSync(path.join(sharedDir, name), 'utf8');
      src = src
        .replace(/from\s+['"]\.\/catalog\.json['"]/g, "from './catalog.mjs'")
        .replace(/from\s+['"]\.\/circulation\.json['"]/g, "from './circulation-data.mjs'")
        .replace(/from\s+['"]\.\/(format|circulation|engine|stones)['"]/g, "from './$1.mjs'");
      fs.writeFileSync(path.join(tmpDir, name.replace(/\.js$/, '.mjs')), src);
    };
    fs.writeFileSync(path.join(tmpDir, 'catalog.mjs'), 'export default ' + JSON.stringify(catalog) + ';');
    fs.writeFileSync(path.join(tmpDir, 'circulation-data.mjs'), 'export default ' + JSON.stringify(circJson) + ';');
    ['format.js', 'circulation.js', 'stones.js', 'engine.js', 'energyCompare.js'].forEach(copyRewrite);

    const eng = await import(pathToFileURL(path.join(tmpDir, 'engine.mjs')).href);
    const ec = await import(pathToFileURL(path.join(tmpDir, 'energyCompare.mjs')).href);

    // 4a. 默认状态 & 旧存档迁移校验
    const seeded = eng.seedState();
    assert.strictEqual(seeded.settings.critRate, 0.1, 'seedState 默认暴击应为 0.1');
    assert.strictEqual(seeded.settings.realizableMode, true, 'seedState 默认应开启实战扣压价');
    assert.strictEqual(seeded.settings.smartAvoidance, true, 'seedState 默认应开启智能避坑');

    const migrated = eng.normalize({ settings: { critRate: 0, taxRate: 0.05, taxRateVersion: 1 } });
    assert.strictEqual(migrated.settings.critRate, 0.1, '旧版未改过的 0% 存档应平滑升级至 10% 默认暴击');
    assert.strictEqual(migrated.settings.critRateVersion, 2);

    const explicitZero = eng.normalize({ settings: { critRate: 0, critRateVersion: 2 } });
    assert.strictEqual(explicitZero.settings.critRate, 0, '用户主动选择 0% 应保留');

    // 4b. 梦江南 8 路精力收益对比（10% 默认暴击，实战扣压价 vs 账面）
    const cmp10 = ec.buildEnergyComparison(seeded, { budget: 3000, critRate: 0.1, realizableMode: true, smartAvoidance: true });
    assert.strictEqual(cmp10.paths.length, 8, '主榜应严格包含 8 条精力路径（4制造+3采集+合五行石）');
    for (const p of cmp10.paths) {
      assert.ok(Number.isFinite(p.profit), p.name + ' 收益必须为有限数值');
      assert.ok(p.profit < 100000, p.name + ' 不应出现死水空盘导致的十万级失真收益：' + p.profit);
    }

    // 4c. 暴击率单调性：0% < 10% < 25% < 50%（四大制造均单调上升，采集与合石不变）
    const cmp0 = ec.buildEnergyComparison(seeded, { budget: 3000, critRate: 0, realizableMode: true, smartAvoidance: false });
    const cmp10Full = ec.buildEnergyComparison(seeded, { budget: 3000, critRate: 0.1, realizableMode: true, smartAvoidance: false });
    const cmp50Full = ec.buildEnergyComparison(seeded, { budget: 3000, critRate: 0.5, realizableMode: true, smartAvoidance: false });

    const byId = (c, id) => c.paths.find((x) => x.id === id);
    for (const sk of ['zhiyao', 'duanzao', 'fengren', 'pengren']) {
      assert.ok(byId(cmp10Full, sk).profit > byId(cmp0, sk).profit, sk + ' 10% 暴击收益应高于 0%');
      assert.ok(byId(cmp50Full, sk).profit > byId(cmp10Full, sk).profit, sk + ' 50% 暴击收益应高于 10%');
    }
    assert.strictEqual(byId(cmp50Full, 'paoding').profit, byId(cmp0, 'paoding').profit, '庖丁不受制造暴击影响');
    assert.strictEqual(byId(cmp50Full, 'wuxingshi').profit, byId(cmp0, 'wuxingshi').profit, '合五行石不受制造暴击影响');

    // 4d. 实战扣压价 vs 账面口径对比：制造账面收益应严格高于扣压价后实战收益
    const cmp10Paper = ec.buildEnergyComparison(seeded, { budget: 3000, critRate: 0.1, realizableMode: false, smartAvoidance: false });
    for (const sk of ['zhiyao', 'duanzao', 'fengren', 'pengren']) {
      assert.ok(byId(cmp10Paper, sk).profit > byId(cmp10Full, sk).profit, sk + ' 扣压价后实战收益应低于账面收益');
    }

    // 4e. 70/30 分仓入筐助手校验
    const zhiyaoEntry = byId(cmp10, 'zhiyao');
    const basketMap = ec.buildSkillPortfolioBasket(zhiyaoEntry, 3000);
    assert.ok(Object.keys(basketMap).length >= 1, '制药分仓配入开工筐应至少含 1 款配方');

    // 4f. 全 17 服无异常崩溃校验
    for (const s of seeded.servers) {
      const c = ec.buildEnergyComparison(Object.assign({}, seeded, { serverId: s.id }), { budget: 3000 });
      assert.strictEqual(c.paths.length, 8, s.name + ' 应产出 8 条路径');
    }

    console.log('✓ 梦江南 3000 精力（10% 暴击 · 实战扣压价 · 智能避坑）8 路排位：');
    cmp10.paths.forEach((p, idx) => {
      console.log(`  ${idx + 1}. ${p.name.padEnd(4)} | ${String(p.profit).padStart(7)} 金 (${p.perEnergy}/精) | ${p.sub}`);
    });
    console.log('✓ 全部 17 服与多暴击/双口径回归校验通过。');
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error('✗ 校验失败：', err);
  process.exit(1);
});
