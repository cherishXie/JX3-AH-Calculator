/* =========================================================================
   生活技艺 · 精力收益对比引擎（8 路主力 + 梓匠家园参考 + 多暴击档位矩阵）
   严格对齐《生活技艺-精力收益对比》实盘方法论：
     1) 4 大制造技艺（制药/锻造/缝纫/烹饪）：70% 快销底仓(A) + 30% 主力附魔(B) 买断加权，
        支持默认 10% 暴击与多档位秒切、默认扣 5% 税 + 48h 压价滑点、默认开启智能避坑；
     2) 3 大采集技艺（庖丁/神农/采金）：30 级实测稳定产出、0 本金、不吃制造暴击；
     3) 0 技艺保底锚（合五行石）：复用原生 stones.js 引擎，取最优合 3/4/6 级对照；
     4) 梓匠（家园快销参考）：独立折叠于 8 路主榜底部，不污染主榜排位。
   ========================================================================= */
import { priceForCalc, rowsOf, findItem } from './engine';
import { stoneSummary } from './stones';
import { round } from './format';

export const CRIT_TIERS = [
  { label: '0% 保底', short: '0%', value: 0 },
  { label: '10% 默认', short: '10%', value: 0.1 },
  { label: '25% 进阶', short: '25%', value: 0.25 },
  { label: '50% 满配', short: '50%', value: 0.5 }
];

const CRAFT_SKILLS = [
  { id: 'zhiyao', name: '制药', ch: '药', candyCls: 'v5-candy-3', barColor: '#48c9a9' },
  { id: 'duanzao', name: '锻造', ch: '锻', candyCls: 'v5-candy-2', barColor: '#60a5fa' },
  { id: 'fengren', name: '缝纫', ch: '缝', candyCls: 'v5-candy-4', barColor: '#a78bfa' },
  { id: 'pengren', name: '烹饪', ch: '烹', candyCls: 'v5-candy-1', barColor: '#fb923c' }
];

export const GATHER_MODELS = [
  {
    id: 'paoding',
    name: '庖丁',
    ch: '庖',
    candyCls: 'v5-candy-5',
    barColor: '#f472b6',
    shortDesc: '30级综合实测 · 0本金 · 零本金锚',
    formulaDesc: '1800精 = 40羊皮 + 40羊肉 + 10兽皮胶',
    baseEnergy: 1800,
    outputs: [
      { itemId: 'm_m_5_30873', name: '羊皮', qtyPerBase: 40 },
      { itemId: 'm_m_5_30874', name: '羊肉', qtyPerBase: 40 },
      { itemId: 'shoupijiao', name: '兽皮胶', qtyPerBase: 10 }
    ]
  },
  {
    id: 'shennong',
    name: '神农',
    ch: '农',
    candyCls: 'v5-candy-3',
    barColor: '#fbbf24',
    shortDesc: '30级综合实测 · 0本金 · 伴生云芝25%',
    formulaDesc: '1000精 = 20次 = 5云芝（3000精 = 15云芝）',
    baseEnergy: 1000,
    outputs: [
      { itemId: 'm_m_5_30845', name: '云芝', qtyPerBase: 5 }
    ]
  },
  {
    id: 'caijin',
    name: '采金',
    ch: '矿',
    candyCls: 'v5-candy-1',
    barColor: '#f59e0b',
    shortDesc: '30级综合实测 · 0本金 · 伴生辉石25%',
    formulaDesc: '1000精 = 20次 = 5辉石（3000精 = 15辉石）',
    baseEnergy: 1000,
    outputs: [
      { itemId: 'm_m_5_30850', name: '辉石', qtyPerBase: 5 }
    ]
  }
];

function evalTierPool(rows, budget) {
  if (!rows || !rows.length) return null;
  let wSum = 0;
  let profitSum = 0;
  let capSum = 0;
  let slipSum = 0;
  let fillSum = 0;
  let net0Sum = 0;
  let costSum = 0;

  rows.forEach(function (r) {
    const c = r.calc;
    if (!c || c.missing || !(c.energy > 0) || c.emptyBook) return;
    const scale = budget / c.energy;
    const circ = c.circ || {};
    const w = Math.max(1, Number(circ.up14) || Number(circ.avgUp14) || 1);
    const pBudget = c.profit * scale;
    const capBudget = c.totalCost * scale;
    const slip = c.realizableMode ? (c.slipRate || 0) : 0;
    const net0Unit = (c.realizableMode ? c.realOutputValue : c.paperOutputValue) / Math.max(1, 1 + (c._critUsed || 0));
    wSum += w;
    profitSum += pBudget * w;
    capSum += capBudget * w;
    slipSum += slip * w;
    fillSum += (Number(circ.fill48) || 0) * w;
    net0Sum += (net0Unit * scale) * w;
    costSum += capBudget * w;
  });

  if (!(wSum > 0)) return null;
  return {
    profit: profitSum / wSum,
    capital: capSum / wSum,
    avgSlip: slipSum / wSum,
    avgFill48: fillSum / wSum,
    net0Budget: net0Sum / wSum,
    costBudget: costSum / wSum
  };
}

function combinePools(rA, rB) {
  if (!rA && !rB) return null;
  let wA = 1;
  let wB = 0;
  if (rA && rB) {
    wA = 0.7;
    wB = 0.3;
  } else if (!rA && rB) {
    wA = 0;
    wB = 1;
  }
  const profit = (rA ? wA * rA.profit : 0) + (rB ? wB * rB.profit : 0);
  const capital = (rA ? wA * rA.capital : 0) + (rB ? wB * rB.capital : 0);
  const avgSlip = (rA ? wA * rA.avgSlip : 0) + (rB ? wB * rB.avgSlip : 0);
  const avgFill48 = (rA ? wA * rA.avgFill48 : 0) + (rB ? wB * rB.avgFill48 : 0);
  const net0Budget = (rA ? wA * rA.net0Budget : 0) + (rB ? wB * rB.net0Budget : 0);
  const costBudget = (rA ? wA * rA.costBudget : 0) + (rB ? wB * rB.costBudget : 0);
  return {
    wA: wA,
    wB: wB,
    allocLabel: wB > 0 ? (wA > 0 ? '70快+30主' : '100%主力') : '100%快销',
    profit: profit,
    capital: capital,
    avgSlip: avgSlip,
    avgFill48: avgFill48,
    net0Budget: net0Budget,
    costBudget: costBudget
  };
}

function extractHubMaterials(state, rows, serverId) {
  const matScore = Object.create(null);
  rows.forEach(function (r) {
    const c = r.calc;
    if (!c || !Array.isArray(c.materials)) return;
    c.materials.forEach(function (m) {
      if (!m || !m.itemId) return;
      if (!matScore[m.itemId]) {
        matScore[m.itemId] = { itemId: m.itemId, name: m.name, score: 0, count: 0 };
      }
      matScore[m.itemId].score += Number(m.sub) || 0;
      matScore[m.itemId].count += 1;
    });
  });
  return Object.keys(matScore)
    .map(function (id) {
      const p = priceForCalc(state, id, serverId);
      const it = findItem(state, id);
      return {
        itemId: id,
        name: (it && it.name) || matScore[id].name,
        price: p.v,
        missing: p.missing,
        score: matScore[id].score,
        count: matScore[id].count
      };
    })
    .filter(function (x) { return !x.missing && x.price > 0; })
    .sort(function (a, b) { return b.score - a.score; })
    .slice(0, 4);
}

function evaluateCraftSkill(state, skillMeta, allRows, budget, critRate, smartAvoidance, paodingProfit, serverId) {
  const skRows = allRows.filter(function (r) {
    return r.recipe.skillId === skillMeta.id && !r.calc.missing && !r.calc.emptyBook && r.calc.energy > 0;
  }).map(function (r) {
    const patchedCalc = Object.assign({}, r.calc, { _critUsed: critRate });
    return Object.assign({}, r, { calc: patchedCalc });
  });

  const allA = skRows.filter(function (r) { return r.calc.circ && r.calc.circ.tier === 'A'; })
    .sort(function (a, b) { return (b.calc.circ.up14 || 0) - (a.calc.circ.up14 || 0); });
  const allB = skRows.filter(function (r) { return r.calc.circ && r.calc.circ.tier === 'B'; })
    .sort(function (a, b) { return (b.calc.circ.up14 || 0) - (a.calc.circ.up14 || 0); });
  const refS = skRows.filter(function (r) { return r.calc.circ && r.calc.circ.tier === 'S'; });
  const refC = skRows.filter(function (r) { return r.calc.circ && r.calc.circ.tier === 'C'; }).slice(0, 2);

  // Full basket evaluation (reference baseline without smart avoidance)
  const fullComb = combinePools(evalTierPool(allA, budget), evalTierPool(allB, budget));

  // Smart avoidance: filter out negative-profit items at current crit tier
  const viableA = allA.filter(function (r) { return r.calc.profit > 0; });
  const viableB = allB.filter(function (r) { return r.calc.profit > 0; });
  const avoidedItems = allA.concat(allB).filter(function (r) { return r.calc.profit <= 0; });

  let activeA = allA;
  let activeB = allB;
  let usedSmartAvoid = false;
  let allNegativeAtTier = false;

  if (smartAvoidance) {
    if (viableA.length || viableB.length) {
      activeA = viableA;
      activeB = viableB;
      usedSmartAvoid = avoidedItems.length > 0;
    } else {
      // 当前暴击档位全员亏损：如实展示全篮子亏损，不掩盖风险
      allNegativeAtTier = true;
    }
  }

  const activeComb = combinePools(evalTierPool(activeA, budget), evalTierPool(activeB, budget)) || fullComb;
  const profit = activeComb ? round(activeComb.profit, 0) : 0;
  const fullProfit = fullComb ? round(fullComb.profit, 0) : profit;
  const capital = activeComb ? round(activeComb.capital, 0) : 0;
  const perEnergy = budget > 0 ? round(profit / budget, 2) : 0;
  const avgSlip = activeComb ? round(activeComb.avgSlip * 100, 1) : 0;
  const avgFill48 = activeComb ? Math.round(activeComb.avgFill48) : 0;

  // 技艺级回本暴击率、跑赢庖丁暴击率与每 +5% 暴击增量（按当前有效池线性推算）
  let breakEvenCrit = null;
  let beatGatherCrit = null;
  let deltaPer5Crit = 0;
  const baseForSens = (smartAvoidance && !allNegativeAtTier && activeComb)
    ? activeComb
    : (fullComb || activeComb);
  if (baseForSens && baseForSens.net0Budget > 0) {
    deltaPer5Crit = round(baseForSens.net0Budget * 0.05, 0);
    breakEvenCrit = Math.max(0, round((baseForSens.costBudget / baseForSens.net0Budget - 1) * 100, 1));
    if (paodingProfit != null) {
      beatGatherCrit = Math.max(0, round(((baseForSens.costBudget + paodingProfit) / baseForSens.net0Budget - 1) * 100, 1));
    }
  }

  const activePool = activeA.concat(activeB);
  const hubMaterials = extractHubMaterials(state, activePool.length ? activePool : allA.concat(allB), serverId);

  const subParts = [activeComb ? activeComb.allocLabel : '高流篮子'];
  if (capital > 0) subParts.push('本金' + (capital / 10000).toFixed(1) + 'w');
  if (usedSmartAvoid && avoidedItems.length) subParts.push('避' + avoidedItems.length + '亏品');
  else if (avgSlip < 0) subParts.push('压价' + avgSlip + '%');

  return {
    id: skillMeta.id,
    name: skillMeta.name,
    ch: skillMeta.ch,
    candyCls: skillMeta.candyCls,
    barColor: skillMeta.barColor,
    kind: 'craft',
    profit: profit,
    fullProfit: fullProfit,
    smartGain: usedSmartAvoid ? round(profit - fullProfit, 0) : 0,
    perEnergy: perEnergy,
    capital: capital,
    allocLabel: activeComb ? activeComb.allocLabel : '高流篮子',
    wA: activeComb ? activeComb.wA : 1,
    wB: activeComb ? activeComb.wB : 0,
    avgSlip: avgSlip,
    avgFill48: avgFill48,
    breakEvenCrit: breakEvenCrit,
    beatGatherCrit: beatGatherCrit,
    deltaPer5Crit: deltaPer5Crit,
    sub: subParts.join(' · '),
    usedSmartAvoid: usedSmartAvoid,
    allNegativeAtTier: allNegativeAtTier,
    tierA: activeA,
    tierB: activeB,
    allA: allA,
    allB: allB,
    avoidedItems: avoidedItems,
    extraRefs: refS.concat(refC),
    hubMaterials: hubMaterials
  };
}

function evaluateGatherSkill(state, gm, budget, serverId) {
  const rawTaxRate = Number(state.settings && state.settings.taxRate);
  const taxRate = Number.isFinite(rawTaxRate) ? Math.max(0, Math.min(1, rawTaxRate)) : 0.05;
  const scale = budget / gm.baseEnergy;
  let gross = 0;
  let missing = false;
  const breakdown = gm.outputs.map(function (o) {
    const p = priceForCalc(state, o.itemId, serverId);
    const rawQty = o.qtyPerBase * scale;
    const qty = round(rawQty, 1);
    const net = p.missing ? 0 : round(p.v * rawQty * (1 - taxRate), 0);
    if (p.missing) missing = true;
    else gross += p.v * rawQty;
    return {
      itemId: o.itemId,
      name: o.name,
      unitPrice: p.v,
      missing: p.missing,
      qty: qty,
      netGold: net
    };
  });
  const profit = missing ? 0 : round(gross * (1 - taxRate), 0);
  const perEnergy = budget > 0 ? round(profit / budget, 2) : 0;

  return {
    id: gm.id,
    name: gm.name,
    ch: gm.ch,
    candyCls: gm.candyCls,
    barColor: gm.barColor,
    kind: 'gather',
    profit: profit,
    perEnergy: perEnergy,
    capital: 0,
    sub: gm.shortDesc,
    formulaDesc: gm.formulaDesc,
    breakdown: breakdown,
    missing: missing
  };
}

export function evaluateGatherBenchmark(state, skillId, budget, serverId) {
  const gm = GATHER_MODELS.find(function (m) { return m.id === skillId; });
  if (!gm || !state) return null;
  const effBudget = Math.max(100, Number(budget) || (state.settings && state.settings.energyBudget) || 3000);
  return evaluateGatherSkill(state, gm, effBudget, serverId || state.serverId);
}

function evaluateStonePath(state, budget, serverId) {
  const summary = stoneSummary(state, serverId);
  const routes = [];
  const specs = [
    { key: 'opt3', label: '最优合 3 级', ev: summary.best && summary.best[3] },
    { key: 'opt4', label: '最优合 4 级', ev: summary.best && summary.best[4] },
    { key: 'opt5', label: '最优合 5 级', ev: summary.best && summary.best[5] },
    { key: 'opt6', label: '最优合 6 级', ev: summary.best && summary.best[6] },
    { key: 'fast6', label: '快速合 6 级', ev: summary.fast6 }
  ];

  specs.forEach(function (sp) {
    const ev = sp.ev;
    if (!ev || ev.missing || !(ev.energyPerTarget > 0) || !Number.isFinite(ev.perEnergyTarget)) return;
    const cnt = budget / ev.energyPerTarget;
    routes.push({
      key: sp.key,
      label: sp.label,
      target: ev.target,
      profit: round(ev.profitPerTarget * cnt, 0),
      perEnergy: round(ev.perEnergyTarget, 2),
      capital: round(ev.costPerTarget * cnt, 0),
      unitProfit: round(ev.profitPerTarget, 2),
      unitEnergy: round(ev.energyPerTarget, 1)
    });
  });

  const mainCandidates = routes.filter(function (r) { return r.key !== 'fast6'; });
  const primary = mainCandidates.slice().sort(function (a, b) { return b.profit - a.profit; })[0] || routes[0] || null;
  const opt6 = routes.find(function (r) { return r.key === 'opt6'; }) || null;

  const profit = primary ? primary.profit : 0;
  const perEnergy = primary ? primary.perEnergy : 0;
  const capital = primary ? primary.capital : 0;
  const subParts = ['0技艺门槛'];
  if (primary) subParts.push(primary.label);
  if (opt6 && opt6.profit < 0) subParts.push('合6级倒挂');
  else if (capital > 0) subParts.push('本金' + (capital / 10000).toFixed(1) + 'w');

  return {
    id: 'wuxingshi',
    name: '合五行石',
    ch: '石',
    candyCls: 'v5-candy-4',
    barColor: '#818cf8',
    kind: 'stone',
    profit: profit,
    perEnergy: perEnergy,
    capital: capital,
    sub: subParts.join(' · '),
    primaryRoute: primary,
    routes: routes
  };
}

function evaluateZijiangRef(allRows, budget) {
  const zRows = allRows.filter(function (r) {
    return r.recipe.skillId === 'zijiang' && !r.calc.missing && !r.calc.emptyBook &&
      r.calc.energy > 0 && r.calc.circ && r.calc.circ.tier === 'Z';
  }).sort(function (a, b) { return b.calc.perEnergy - a.calc.perEnergy; });

  const positive = zRows.filter(function (r) { return r.calc.profit > 0; });
  const pool = positive.length ? positive : zRows;
  const comb = evalTierPool(pool, budget);

  return {
    id: 'zijiang',
    name: '梓匠 · 家园快销参考',
    count: zRows.length,
    positiveCount: positive.length,
    profit: comb ? round(comb.profit, 0) : 0,
    perEnergy: comb && budget > 0 ? round(comb.profit / budget, 2) : 0,
    capital: comb ? round(comb.capital, 0) : 0,
    items: zRows.slice(0, 6)
  };
}

const comparisonCache = new WeakMap();

export function buildEnergyComparison(state, opts) {
  opts = opts || {};
  const serverId = opts.serverId || state.serverId;
  const basis = opts.basis || (state.settings && state.settings.basis) || 'market';
  const budget = Math.max(100, Number(opts.budget) || (state.settings && state.settings.energyBudget) || 3000);
  const rawCrit = opts.critRate != null ? Number(opts.critRate) : Number(state.settings && state.settings.critRate);
  const critRate = Number.isFinite(rawCrit) ? Math.max(0, Math.min(1, rawCrit)) : 0.1;
  const realizableMode = opts.realizableMode != null
    ? !!opts.realizableMode
    : !(state.settings && state.settings.realizableMode === false);
  const smartAvoidance = opts.smartAvoidance != null
    ? !!opts.smartAvoidance
    : !(state.settings && state.settings.smartAvoidance === false);

  let cacheMap = state && typeof state === 'object' ? comparisonCache.get(state) : null;
  const cacheKey = serverId + '|' + basis + '|' + budget + '|' + critRate + '|' + (realizableMode ? '1' : '0') + '|' + (smartAvoidance ? '1' : '0');
  if (cacheMap && cacheMap[cacheKey]) return cacheMap[cacheKey];

  const allRows = rowsOf(state, {
    serverId: serverId,
    basis: basis,
    critRate: critRate,
    realizableMode: realizableMode
  });

  // 1. 采集 3 路（先算庖丁以便为制造算「跑赢庖丁暴击率」）
  const gatherPaths = GATHER_MODELS.map(function (gm) {
    return evaluateGatherSkill(state, gm, budget, serverId);
  });
  const paodingAnchor = gatherPaths.find(function (g) { return g.id === 'paoding'; }) || gatherPaths[0];

  // 2. 制造 4 路
  const craftPaths = CRAFT_SKILLS.map(function (sk) {
    return evaluateCraftSkill(state, sk, allRows, budget, critRate, smartAvoidance, paodingAnchor ? paodingAnchor.profit : null, serverId);
  });

  // 3. 合五行石 1 路
  const stonePath = evaluateStonePath(state, budget, serverId);

  // 4. 合并 8 路并按实战净利降序排位
  const paths = craftPaths.concat(gatherPaths, [stonePath]).sort(function (a, b) {
    return b.profit - a.profit;
  });

  // 5. 多暴击档位速查表（0% / 10% / 25% / 50%）
  const critMatrix = CRIT_TIERS.map(function (tier) {
    const tRows = tier.value === critRate
      ? allRows
      : rowsOf(state, { serverId: serverId, basis: basis, critRate: tier.value, realizableMode: realizableMode });
    const rowValues = {};
    CRAFT_SKILLS.forEach(function (sk) {
      const ev = evaluateCraftSkill(state, sk, tRows, budget, tier.value, smartAvoidance, paodingAnchor ? paodingAnchor.profit : null, serverId);
      rowValues[sk.id] = ev.profit;
    });
    return {
      crit: tier.value,
      label: tier.short + (tier.value === 0.1 ? '★' : ''),
      values: rowValues
    };
  });

  // 6. 梓匠家园参考（独立折叠）
  const zijiangRef = evaluateZijiangRef(allRows, budget);

  const result = {
    budget: budget,
    critRate: critRate,
    realizableMode: realizableMode,
    smartAvoidance: smartAvoidance,
    paths: paths,
    paodingAnchor: paodingAnchor,
    stonePath: stonePath,
    critMatrix: critMatrix,
    zijiangRef: zijiangRef
  };
  if (state && typeof state === 'object') {
    if (!cacheMap) {
      cacheMap = Object.create(null);
      comparisonCache.set(state, cacheMap);
    }
    cacheMap[cacheKey] = result;
  }
  return result;
}

/**
 * 将某个制造技艺的 70/30 快主分仓推荐转为可直接落入开工筐的手数映射 { [recipeId]: count }
 */
export function buildSkillPortfolioBasket(skillEntry, budget) {
  const map = {};
  if (!skillEntry || skillEntry.kind !== 'craft') return map;
  const totalBudget = Math.max(100, Number(budget) || 3000);
  const poolA = (skillEntry.tierA && skillEntry.tierA.length) ? skillEntry.tierA : (skillEntry.allA || []);
  const poolB = (skillEntry.tierB && skillEntry.tierB.length) ? skillEntry.tierB : (skillEntry.allB || []);
  let budgetB = poolB.length ? Math.round(totalBudget * (poolA.length ? 0.3 : 1)) : 0;
  let usedB = 0;

  // 主力附魔：各挂 1–2 张，尽量分散在 3–4 个部位
  if (poolB.length && budgetB > 0) {
    const picksB = poolB.slice().sort(function (a, b) { return b.calc.perEnergy - a.calc.perEnergy; }).slice(0, 4);
    let roundPass = 0;
    while (roundPass < 3 && usedB < budgetB) {
      let addedAny = false;
      picksB.forEach(function (r) {
        const e = r.calc.energy || 120;
        if (usedB + e <= budgetB) {
          map[r.recipe.id] = (map[r.recipe.id] || 0) + 1;
          usedB += e;
          addedAny = true;
        }
      });
      if (!addedAny) break;
      roundPass++;
    }
  }

  // 快销底仓：承接剩余精力，按买断活跃度权重分配到前 3 款快销品
  const remainingA = Math.max(0, totalBudget - usedB);
  if (poolA.length && remainingA > 0) {
    const picksA = poolA.slice(0, 3);
    const wTotal = picksA.reduce(function (s, r) { return s + Math.max(1, (r.calc.circ && r.calc.circ.up14) || 1); }, 0);
    let usedA = 0;
    picksA.forEach(function (r, idx) {
      const e = r.calc.energy || 60;
      const share = idx === picksA.length - 1
        ? Math.max(0, remainingA - usedA)
        : Math.round(remainingA * (Math.max(1, (r.calc.circ && r.calc.circ.up14) || 1) / wTotal));
      const cnt = Math.floor(share / e);
      if (cnt > 0) {
        map[r.recipe.id] = (map[r.recipe.id] || 0) + cnt;
        usedA += cnt * e;
      }
    });
    // 若剩余零头够再补 1 手最赚快销品
    const topA = picksA[0];
    if (topA && remainingA - usedA >= (topA.calc.energy || 60)) {
      const extra = Math.floor((remainingA - usedA) / (topA.calc.energy || 60));
      if (extra > 0) map[topA.recipe.id] = (map[topA.recipe.id] || 0) + extra;
    }
  }
  return map;
}
