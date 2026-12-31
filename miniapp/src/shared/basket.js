import { findRecipe, calcRecipe, shopPriceOf } from './engine';
import { fmt, fmtInt, fmtSigned } from './format';

/**
 * 汇总「今日备料单」中的待做配方、总精力、总净赚与合并去重后的交易行采购材料表。
 */
export function computeBasket(state) {
  const basket = (state && state.basket) || {};
  const checked = (state && state.checkedMats) || {};
  const entries = [];
  const matMap = {};
  let totalEnergy = 0;
  let totalProfit = 0;
  let totalMatCost = 0;

  Object.keys(basket).forEach(function (rid) {
    const count = Number(basket[rid]) || 0;
    if (count <= 0) return;
    const recipe = findRecipe(state, rid);
    if (!recipe) return;
    const calc = calcRecipe(state, recipe, {
      serverId: state.serverId,
      basis: state.settings && state.settings.basis
    });
    const energy = (calc.energy || 0) * count;
    const profit = (calc.profit || 0) * count;
    entries.push({ recipe: recipe, calc: calc, count: count, energy: energy, profit: profit });
    totalEnergy += energy;
    totalProfit += profit;

    (calc.materials || []).forEach(function (m) {
      if (!matMap[m.itemId]) {
        const shop = shopPriceOf(m.itemId, state);
        const vendorSource = m.vendor
          ? (m.vendorSource || '主城商店')
          : (m.fixed && shop ? (m.fixedSource || shop.source) : '');
        matMap[m.itemId] = {
          itemId: m.itemId,
          name: m.name,
          unit: m.unit,
          missing: m.missing,
          vendorSource: vendorSource,
          fixed: !!m.fixed,
          token: !!m.token,
          qty: 0,
          cost: 0
        };
      }
      matMap[m.itemId].qty += (m.qty || 0) * count;
      matMap[m.itemId].cost += (m.sub || 0) * count;
      totalMatCost += (m.sub || 0) * count;
    });
  });

  const shoppingList = Object.keys(matMap).map(function (k) { return matMap[k]; })
    .sort(function (a, b) { return b.cost - a.cost; });
  const checkedCount = shoppingList.filter(function (m) { return !!checked[m.itemId]; }).length;

  return {
    entries: entries,
    shoppingList: shoppingList,
    totalEnergy: totalEnergy,
    totalProfit: totalProfit,
    totalMatCost: totalMatCost,
    checkedCount: checkedCount
  };
}

export function formatShoppingText(summary, serverName) {
  const lines = ['【' + (serverName || '本服') + ' · 今日交易行备料采购单】'];
  (summary.shoppingList || []).forEach(function (m) {
    const tag = m.vendorSource ? ' [' + m.vendorSource + ']' : (m.token ? ' [代币商店]' : '');
    lines.push(m.name + ' × ' + fmtInt(m.qty) + '（约 ' + fmt(m.cost, 0) + ' 金）' + tag);
  });
  const profitLabel = summary.totalProfit >= 0 ? '预估净赚：' : '预估盈亏：';
  lines.push('合计精力：' + fmtInt(summary.totalEnergy) + ' · ' + profitLabel + fmtSigned(summary.totalProfit, 0) + ' 金');
  return lines.join('\n');
}
