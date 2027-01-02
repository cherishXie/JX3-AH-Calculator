import { findRecipe, calcRecipe, shopPriceOf } from './engine';
import { fmt, fmtInt, fmtSigned, round } from './format';

export function fmtQty(v) {
  const n = Number(v);
  if (!Number.isFinite(n)) return '0';
  if (Math.abs(n - Math.round(n)) < 1e-4) return fmtInt(n);
  if (Math.abs(n * 100 - Math.round(n * 100)) < 1e-4) {
    return fmt(n, 2).replace(/\.?0+$/, '');
  }
  return String(round(n, 4));
}

/**
 * 汇总「今日备料单」中的待做配方、总精力、总净赚与分渠道（交易行 / 主城商店）+ 已有库存抵扣后的采购清单。
 */
export function computeBasket(state) {
  const basket = (state && state.basket) || {};
  const checked = (state && state.checkedMats) || {};
  const stockMats = (state && state.stockMats) || {};
  const entries = [];
  const matMap = {};
  let totalEnergy = 0;
  let totalProfit = 0;
  let totalMatCost = 0;
  let totalFee = 0;
  let missingRecipeCount = 0;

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
    totalFee += (calc.fee || 0) * count;
    if (calc.missing) missingRecipeCount++;

    (calc.materials || []).forEach(function (m) {
      if (!matMap[m.itemId]) {
        const shop = shopPriceOf(m.itemId, state);
        const vendorSource = m.vendor
          ? (m.vendorSource || '主城商店')
          : (m.fixed && shop ? (m.fixedSource || shop.source) : '');
        const isCraftChannel = m.source === 'craft';
        const isVendorChannel = !isCraftChannel && !m.token && (
          !!m.vendor ||
          (!!m.fixed && !!shop && Math.abs(Number(m.unit) - Number(shop.value)) < 0.02)
        );
        matMap[m.itemId] = {
          itemId: m.itemId,
          name: m.name,
          unit: m.unit,
          missing: m.missing,
          vendorSource: vendorSource,
          channel: isCraftChannel ? 'craft' : (isVendorChannel ? 'vendor' : 'ah'),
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

  let needMatCost = 0;
  let stockSavedCost = 0;
  let ahNeedCost = 0;
  let vendorNeedCost = 0;
  let craftNeedCost = 0;
  let stockedCount = 0;

  const shoppingList = Object.keys(matMap).map(function (k) {
    const item = matMap[k];
    const ownedRaw = Number(stockMats[item.itemId]);
    const ownedQty = Number.isFinite(ownedRaw) && ownedRaw > 0 ? Math.floor(ownedRaw) : 0;
    const usedStockQty = Math.min(item.qty, ownedQty);
    const needQty = Math.max(0, item.qty - usedStockQty);
    const unitVal = Number(item.unit) || 0;
    const needCost = needQty * unitVal;
    const savedCost = Math.max(0, item.cost - needCost);
    item.ownedQty = ownedQty;
    item.usedStockQty = usedStockQty;
    item.needQty = needQty;
    item.needCost = needCost;
    item.stockSavedCost = savedCost;
    needMatCost += needCost;
    stockSavedCost += savedCost;
    if (usedStockQty > 0) stockedCount++;
    if (item.channel === 'vendor') vendorNeedCost += needCost;
    else if (item.channel === 'craft') craftNeedCost += needCost;
    else ahNeedCost += needCost;
    return item;
  }).sort(function (a, b) { return b.cost - a.cost; });

  const ahList = shoppingList.filter(function (m) { return m.channel === 'ah'; })
    .sort(function (a, b) { return (b.needCost - a.needCost) || (b.cost - a.cost); });
  const vendorList = shoppingList.filter(function (m) { return m.channel === 'vendor'; })
    .sort(function (a, b) {
      const sa = String(a.vendorSource || '');
      const sb = String(b.vendorSource || '');
      if (sa !== sb) return sa < sb ? -1 : 1;
      return (b.needCost - a.needCost) || (b.cost - a.cost);
    });
  const craftList = shoppingList.filter(function (m) { return m.channel === 'craft'; })
    .sort(function (a, b) { return (b.needCost - a.needCost) || (b.cost - a.cost); });

  const checkedCount = shoppingList.filter(function (m) { return !!checked[m.itemId]; }).length;

  return {
    entries: entries,
    shoppingList: shoppingList,
    ahList: ahList,
    vendorList: vendorList,
    craftList: craftList,
    totalEnergy: totalEnergy,
    totalProfit: totalProfit,
    totalMatCost: totalMatCost,
    totalFee: totalFee,
    missingRecipeCount: missingRecipeCount,
    needMatCost: needMatCost,
    stockSavedCost: stockSavedCost,
    ahNeedCost: ahNeedCost,
    vendorNeedCost: vendorNeedCost,
    craftNeedCost: craftNeedCost,
    checkedCount: checkedCount,
    stockedCount: stockedCount
  };
}

function formatMatLine(m) {
  const tag = m.channel === 'craft'
    ? ' [自产成本]'
    : (m.vendorSource ? ' [' + m.vendorSource + ']' : (m.token ? ' [代币商店]' : ''));
  const used = Number(m.usedStockQty) || 0;
  if (used > 0) {
    const needQty = Number(m.needQty) || 0;
    const needCost = m.needCost != null ? m.needCost : m.cost;
    if (needQty <= 0) {
      return m.name + ' × 0（共需 ' + fmtQty(m.qty) + '，库存已备齐）' + tag;
    }
    return m.name + ' × ' + fmtQty(needQty) + '（共需 ' + fmtQty(m.qty) + '，库存抵扣 ' + fmtQty(used) + '，实付约 ' + fmt(needCost, 0) + ' 金）' + tag;
  }
  return m.name + ' × ' + fmtQty(m.qty) + '（约 ' + fmt(m.cost, 0) + ' 金）' + tag;
}

export function formatShoppingText(summary, serverName) {
  const lines = ['【' + (serverName || '本服') + ' · 今日备料采购单】'];
  const ahList = Array.isArray(summary.ahList) ? summary.ahList : null;
  const vendorList = Array.isArray(summary.vendorList) ? summary.vendorList : null;
  const craftList = Array.isArray(summary.craftList) ? summary.craftList : null;

  if (ahList || vendorList || craftList) {
    if (ahList && ahList.length) {
      lines.push('— 交易行采购（' + ahList.length + ' 项 · 实付约 ' + fmt(summary.ahNeedCost || 0, 0) + ' 金）—');
      ahList.forEach(function (m) { lines.push(formatMatLine(m)); });
    }
    if (vendorList && vendorList.length) {
      lines.push('— 主城商店直购（' + vendorList.length + ' 项 · 直购约 ' + fmt(summary.vendorNeedCost || 0, 0) + ' 金）—');
      vendorList.forEach(function (m) { lines.push(formatMatLine(m)); });
    }
    if (craftList && craftList.length) {
      lines.push('— 自产半成品（' + craftList.length + ' 项 · 成本约 ' + fmt(summary.craftNeedCost || 0, 0) + ' 金）—');
      craftList.forEach(function (m) { lines.push(formatMatLine(m)); });
    }
  } else {
    (summary.shoppingList || []).forEach(function (m) {
      lines.push(formatMatLine(m));
    });
  }

  if ((summary.stockSavedCost || 0) > 0) {
    lines.push('库存抵扣：省 ' + fmt(summary.stockSavedCost, 0) + ' 金 · 实付采购：约 ' + fmt(summary.needMatCost || 0, 0) + ' 金');
  }
  if ((summary.totalFee || 0) > 0) {
    lines.push('含手续费约 ' + fmt(summary.totalFee, 0) + ' 金');
  }
  const profitLabel = summary.totalProfit >= 0 ? '预估净赚：' : '预估盈亏：';
  lines.push('合计精力：' + fmtInt(summary.totalEnergy) + ' · ' + profitLabel + fmtSigned(summary.totalProfit, 0) + ' 金');
  if ((summary.missingRecipeCount || 0) > 0) {
    lines.push('（注：含 ' + summary.missingRecipeCount + ' 项缺价配方，收益仅供参考）');
  }
  return lines.join('\n');
}
