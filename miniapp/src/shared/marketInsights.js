/* =========================================================================
   分技艺黄金挂单时段策略 & 原料 24h 异动利润影响预警
   口径与 Web 端 assets/deep.js TIME_POLICY 保持一致
   ========================================================================= */
import { buildPoints, filterPoints, trendItem, summarizeItemPoints } from './trends';

export const TIME_POLICY = {
  default: {
    weekday: '周中 14–16 点',
    weekend: '周末 10–12 点',
    avoid: '21–23 点',
    note: '优先选周中 14–16 点或周末 10–12 点挂单，避开晚间 21–23 点压价高峰。',
    source: '梦江南 10 天复盘 + 12 服回测（2026-11-27）'
  },
  bySkill: {
    caijin: {
      weekday: '13 / 14 / 18 点',
      weekend: '周末 10–12 点',
      avoid: '22–23 点',
      note: '采金午后 13–14 点与傍晚 18 点成交较顺，避开 22–23 点低谷。'
    },
    shennong: {
      weekday: '13 / 14 点',
      weekend: '周末 10–12 点',
      avoid: '21–22 点',
      note: '神农午后 13–14 点出货较稳，避开 21–22 点集中砸价。'
    },
    pengren: {
      weekday: '10 / 14 点',
      weekend: '周末 10–12 点',
      avoid: '22–23 点',
      note: '烹饪早 10 点与午后 14 点需求集中，避开 22–23 点低谷。'
    },
    paoding: {
      weekday: '周中 14–16 点',
      weekend: '周末 10–12 点',
      avoid: '20–22 点不跨服套用',
      note: '庖丁以周中 14–16 点为主，20–22 点各服差异大勿跨服照搬。'
    },
    fengren: {
      weekday: '周中 14–16 点',
      weekend: '周末 10–12 点',
      avoid: '21–23 点',
      note: '缝纫午后 14–16 点挂单竞争较轻，晚间 21–23 点压价最密。'
    },
    zhiyao: {
      weekday: '周中 14–16 点',
      weekend: '周末 10–12 点',
      avoid: '21 / 23 点',
      note: '制药避开 21 点与 23 点团本后甩货时段，午后挂单更稳。'
    },
    zijiang: {
      weekday: '周中 14–16 点',
      weekend: '周末 10–12 点',
      avoid: '23 点',
      note: '梓匠家具以午后与周末上午为主，避开 23 点收摊压价。'
    },
    duanzao: {
      weekday: '周中 14–16 点',
      weekend: '周末 10–12 点',
      avoid: '21–22 点',
      note: '锻造避开 21–22 点高峰压价，优先在周中 14–16 点出货。'
    }
  }
};

export function getSkillTimePolicy(skillId) {
  const def = TIME_POLICY.default;
  const spec = (skillId && TIME_POLICY.bySkill[skillId]) || null;
  return {
    skillId: skillId || 'default',
    weekday: (spec && spec.weekday) || def.weekday,
    weekend: (spec && spec.weekend) || def.weekend,
    avoid: (spec && spec.avoid) || def.avoid,
    note: (spec && spec.note) || def.note,
    source: def.source
  };
}

/**
 * 分析某条制造配方原料的近 24h 价格异动（默认阈值 >= ±8%，起算基准价 >= 0.5 金），
 * 排除固定价、主城商店直购与代币商店材料，量化单次制造成本变化与利润侵蚀/回落红利。
 */
export function analyzeRecipeMaterialSwings(state, recipe, calc, trendData, opts) {
  const empty = { alerts: [], surges: [], drops: [], totalCostDelta: 0, profitImpact: 0 };
  if (!state || !recipe || recipe.kind === 'gather' || !calc || !Array.isArray(calc.materials) || !calc.materials.length) {
    return empty;
  }
  if (!trendData || !Array.isArray(trendData.days) || !trendData.days.length) {
    return empty;
  }
  opts = opts || {};
  const thresholdPct = Number.isFinite(Number(opts.thresholdPct)) ? Math.abs(Number(opts.thresholdPct)) : 8;
  const minBasePrice = Number.isFinite(Number(opts.minBasePrice)) ? Number(opts.minBasePrice) : 0.5;
  const serverId = opts.serverId || state.serverId;

  const points = buildPoints(serverId, trendData);
  const pts24 = filterPoints(points, '24h');
  if (pts24.length < 2) return empty;

  const alerts = [];
  for (let i = 0; i < calc.materials.length; i++) {
    const m = calc.materials[i];
    if (!m || m.fixed || m.vendor || m.token) continue;
    const tItem = trendItem('item:' + m.itemId) || trendItem(m.itemId);
    if (!tItem) continue;
    const sum = summarizeItemPoints(pts24, tItem, { quotesOnly: true });
    if (!sum || sum.count < 2 || !(sum.first >= minBasePrice) || !(sum.last > 0) || sum.changePct == null) {
      continue;
    }
    if (Math.abs(sum.changePct) < thresholdPct) continue;
    const qty = Number(m.qty) || 0;
    const unitDelta = sum.last - sum.first;
    const costDelta = unitDelta * qty;
    alerts.push({
      itemId: m.itemId,
      name: m.name,
      qty: qty,
      firstPrice: sum.first,
      lastPrice: sum.last,
      changePct: sum.changePct,
      direction: sum.changePct >= 0 ? 'up' : 'down',
      unitDelta: unitDelta,
      costDelta: costDelta
    });
  }

  alerts.sort(function (a, b) {
    return Math.abs(b.costDelta) - Math.abs(a.costDelta) || Math.abs(b.changePct) - Math.abs(a.changePct);
  });

  const surges = alerts.filter(function (a) { return a.direction === 'up'; });
  const drops = alerts.filter(function (a) { return a.direction === 'down'; });
  const totalCostDelta = alerts.reduce(function (s, a) { return s + a.costDelta; }, 0);
  return {
    alerts: alerts,
    surges: surges,
    drops: drops,
    totalCostDelta: totalCostDelta,
    profitImpact: -totalCostDelta
  };
}
