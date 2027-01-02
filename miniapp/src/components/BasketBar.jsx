import { useEffect, useMemo, useRef, useState } from 'react';
import { Image, Input, ScrollView, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useStore, getState } from '../store';
import { computeBasket, fmtQty, formatShoppingText } from '../shared/basket';
import { findServer } from '../shared/engine';
import { fmt, fmtInt, fmtSigned, fmtWan } from '../shared/format';
import { vibrate } from '../shared/haptics';
import { getTheme, getThemeMeta, currentRoute } from '../shared/theme';
import { getIconUri } from '../shared/icons';
import PriceKeypadSheet from './PriceKeypadSheet';
import PosterSheet from './PosterSheet';
import Seg from './Seg';
import ShareButton from './ShareButton';

let basketSheetSeq = 0;

/**
 * V5 全局悬浮左圆章通栏「今日备料单」胶囊 + 「分渠道采购清单 & 已有库存抵扣」半屏抽屉。
 */
export default function BasketBar() {
  const [state, actions] = useStore();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState('shopping');
  const [kpTarget, setKpTarget] = useState(null);
  const [showPoster, setShowPoster] = useState(false);
  const [stockDrafts, setStockDrafts] = useState({});
  const stockDraftsRef = useRef({});
  const routeRef = useRef('');
  const sheetKeyRef = useRef('basket_bar_' + (++basketSheetSeq));

  useEffect(function () {
    if (open) routeRef.current = currentRoute();
    const r = routeRef.current;
    actions.setSheetOpen(sheetKeyRef.current, open, r);
    return function () { actions.setSheetOpen(sheetKeyRef.current, false, r); };
  }, [open]);

  const summary = useMemo(function () {
    return computeBasket(state);
  }, [
    state.basket, state.checkedMats, state.stockMats, state.serverId, state.settings,
    state.prices, state.fixedPrices, state.marketPrices, state.marketMeta, state.items, state.recipes
  ]);

  const count = summary.entries.length;
  if (!count && !open) return null;

  const theme = getTheme(state);
  const meta = getThemeMeta(theme);
  const checkIcon = getIconUri('check', meta.ink, 2.8);
  const editIcon = getIconUri('edit', meta.primaryInk, 2.1);

  const hapticsOn = state.settings && state.settings.haptics !== false;
  const server = findServer(state, state.serverId);
  const hasAnyStock = summary.stockedCount > 0 || Object.keys(state.stockMats || {}).length > 0;

  function confirmClear() {
    vibrate('light', hapticsOn);
    Taro.showModal({
      title: '清空备料单',
      content: '将清空当前 ' + count + ' 项待做配方与采购勾选状态（已填库存会保留）。',
      confirmText: '清空',
      confirmColor: meta.dangerInk,
      success: function (res) {
        if (res && res.confirm) {
          actions.clearBasket();
          setOpen(false);
          Taro.showToast({ title: '已清空备料单', icon: 'none' });
        }
      }
    });
  }

  function commitStockDraft(itemId, rawVal) {
    const val = rawVal != null ? rawVal : stockDraftsRef.current[itemId];
    if (val === undefined) return;
    actions.setStockMat(itemId, val);
    if (Object.prototype.hasOwnProperty.call(stockDraftsRef.current, itemId)) {
      const next = Object.assign({}, stockDraftsRef.current);
      delete next[itemId];
      stockDraftsRef.current = next;
      setStockDrafts(next);
    }
  }

  function flushStockDrafts() {
    const pending = stockDraftsRef.current;
    const keys = Object.keys(pending);
    if (!keys.length) return false;
    keys.forEach(function (id) { actions.setStockMat(id, pending[id]); });
    stockDraftsRef.current = {};
    setStockDrafts({});
    return true;
  }

  function closeDrawer() {
    flushStockDrafts();
    setOpen(false);
  }

  function clearStock() {
    vibrate('light', hapticsOn);
    stockDraftsRef.current = {};
    setStockDrafts({});
    actions.clearStockMats();
    Taro.showToast({ title: '已清空已有库存', icon: 'none' });
  }

  function copyList() {
    const flushed = flushStockDrafts();
    const activeSummary = flushed ? computeBasket(getState()) : summary;
    if (!activeSummary.shoppingList.length) {
      Taro.showToast({ title: '采购清单为空', icon: 'none' });
      return;
    }
    vibrate('medium', hapticsOn);
    const text = formatShoppingText(activeSummary, server && server.name);
    try {
      Taro.setClipboardData({ data: text });
      Taro.showToast({ title: '已复制 ' + activeSummary.shoppingList.length + ' 项采购清单', icon: 'none' });
    } catch (e) {
      Taro.showToast({ title: '剪贴板不可用', icon: 'none' });
    }
  }

  function renderMatRow(m, idx) {
    const checked = !!(state.checkedMats && state.checkedMats[m.itemId]);
    const fullyStocked = m.usedStockQty > 0 && m.needQty <= 0;
    const candyCls = 'v5-candy v5-candy-sm v5-candy-' + ((idx % 5) + 1);
    const sourceText = m.channel === 'craft'
      ? ' · 自产成本'
      : (m.vendorSource ? (' · ' + m.vendorSource) : (m.token ? ' · 代币商店' : ''));
    const hasDraft = Object.prototype.hasOwnProperty.call(stockDrafts, m.itemId);
    const inputVal = hasDraft ? stockDrafts[m.itemId] : (m.ownedQty > 0 ? String(m.ownedQty) : '');
    return (
      <View
        key={m.itemId}
        className='v5-card'
        style={{
          padding: '16rpx 18rpx',
          marginBottom: '14rpx',
          opacity: checked ? 0.58 : (fullyStocked ? 0.78 : 1)
        }}
      >
        <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '14rpx' }}>
          <View
            style={{ display: 'flex', alignItems: 'center', gap: '14rpx', flex: 1, minWidth: 0 }}
            onClick={function () {
              vibrate('light', hapticsOn);
              actions.toggleCheckMat(m.itemId);
            }}
          >
            <View className={candyCls}>
              <View className='v5-unskew'>
                {checked ? <Image className='v5-ico-sm' src={checkIcon} mode='aspectFit' /> : null}
              </View>
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text
                className='v5-row-nm'
                style={{ textDecoration: checked ? 'line-through' : 'none' }}
              >
                {m.name} ×{fmtQty(m.qty)}
              </Text>
              <Text className='v2-tiny'>
                {m.usedStockQty > 0
                  ? (fullyStocked
                      ? ('库存已备齐（抵扣 ' + fmtQty(m.usedStockQty) + '）' + sourceText)
                      : ('还需买 ' + fmtQty(m.needQty) + ' · 实付 ' + fmt(m.needCost, 1) + ' 金' + sourceText))
                  : (fmt(m.cost, 1) + ' 金' + sourceText)}
              </Text>
            </View>
          </View>
          <View
            className={'v5-price-pill v5-press' + (m.missing ? ' missing' : '')}
            onClick={function () { setKpTarget({ kind: 'item', id: m.itemId, name: m.name }); }}
          >
            <View className='v5-unskew'>
              <Text>{m.missing ? '填价' : fmt(m.unit, 2)}</Text>
              <Image className='v5-ico-sm' src={editIcon} mode='aspectFit' />
            </View>
          </View>
        </View>
        <View
          className='v5-stock-row'
          onClick={function (e) { e.stopPropagation(); }}
        >
          <Text className='v5-stock-lbl'>仓库已有</Text>
          <Input
            className='v5-stock-input v5-num'
            type='number'
            placeholder='0'
            value={inputVal}
            onInput={function (e) {
              const v = e && e.detail ? e.detail.value : '';
              const next = Object.assign({}, stockDraftsRef.current, { [m.itemId]: v });
              stockDraftsRef.current = next;
              setStockDrafts(next);
            }}
            onBlur={function (e) {
              commitStockDraft(m.itemId, e && e.detail ? e.detail.value : stockDraftsRef.current[m.itemId]);
            }}
            onConfirm={function (e) {
              commitStockDraft(m.itemId, e && e.detail ? e.detail.value : stockDraftsRef.current[m.itemId]);
            }}
          />
          {m.usedStockQty > 0 ? (
            <Text className='v5-stock-saved v5-num'>
              {fullyStocked ? '免买' : ('省 ' + fmt(m.stockSavedCost, 0) + ' 金')}
            </Text>
          ) : (
            <Text className='v2-tiny'>填数量自动抵扣实付</Text>
          )}
        </View>
      </View>
    );
  }

  return (
    <View>
      {count > 0 && !open ? (
        <View
          className='v5-basket-capsule v5-press'
          onClick={function () {
            vibrate('light', hapticsOn);
            setOpen(true);
          }}
        >
          <View className='v5-basket-badge v5-num'>{count}</View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={{ display: 'block', fontSize: '27rpx', fontWeight: 900, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              备料单 · 已购 {summary.checkedCount}/{summary.shoppingList.length}
            </Text>
            <Text className='v5-num' style={{ display: 'block', fontSize: '24rpx', opacity: 0.88, marginTop: '2rpx' }}>
              耗 {fmtInt(summary.totalEnergy)} 精力 · 实付 {fmtWan(summary.needMatCost, 1)}金
            </Text>
          </View>
          <View style={{ display: 'flex', alignItems: 'center', gap: '8rpx', flexShrink: 0 }}>
            <Text className='v5-num' style={{ fontSize: '28rpx', fontWeight: 900 }}>
              {summary.totalProfit >= 0 ? '+' : ''}{fmtWan(summary.totalProfit, 2)}金
            </Text>
            <Text style={{ fontSize: '28rpx', fontWeight: 900, opacity: 0.85 }}>›</Text>
          </View>
        </View>
      ) : null}

      {open ? (
        <View>
          <View className='v2-mask' catchMove onClick={closeDrawer} />
          <View className='v2-sheet' onClick={function (e) { e.stopPropagation(); }}>
            <View className='v2-sheet-grip' catchMove />
            <View className='v2-sheet-head' catchMove>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text className='v2-sheet-t'>今日备料 &amp; 分渠道采购单</Text>
                <Text className='v2-tiny' style={{ marginTop: '4rpx' }}>
                  耗 {fmtInt(summary.totalEnergy)} 精力 · 实付 {fmt(summary.needMatCost, 0)} 金
                  {summary.stockSavedCost > 0 ? ('（库存省 ' + fmt(summary.stockSavedCost, 0) + '）') : ''} · {summary.totalProfit >= 0 ? '净赚 ' : '预计亏损 '}
                  <Text className={summary.totalProfit >= 0 ? 'v5-pos' : 'v5-neg'}>{fmtSigned(summary.totalProfit, 0)} 金</Text>
                </Text>
              </View>
              {hasAnyStock ? (
                <View className='v5-act-pill v5-press' onClick={clearStock}>
                  <Text className='v5-unskew'>清库存</Text>
                </View>
              ) : null}
              {count > 0 ? (
                <View className='v5-act-pill danger v5-press' onClick={confirmClear}>
                  <Text className='v5-unskew'>清空</Text>
                </View>
              ) : null}
              <View className='v2-sheet-x v5-press' onClick={closeDrawer}><Text className='v5-unskew'>✕</Text></View>
            </View>

            <View catchMove>
              <Seg
                style={{ marginBottom: '18rpx' }}
                value={tab}
                options={[
                  { value: 'shopping', label: '分渠道采购 (' + summary.checkedCount + '/' + summary.shoppingList.length + ')' },
                  { value: 'plan', label: '待做配方 (' + summary.entries.length + ')' }
                ]}
                onChange={function (nextTab) { flushStockDrafts(); setTab(nextTab); }}
              />
            </View>

            <ScrollView scrollY className='v2-sheet-body'>
              {summary.missingRecipeCount > 0 ? (
                <View className='notice' style={{ marginBottom: '14rpx' }}>
                  <Text className='ic'>!</Text>
                  <Text>含 {summary.missingRecipeCount} 项缺价配方，预估盈亏仅供参考，点缺价项补齐后自动重算。</Text>
                </View>
              ) : null}
              {tab === 'shopping' ? (
                summary.shoppingList.length ? (
                  <View>
                    {summary.ahList.length ? (
                      <View style={{ marginBottom: '14rpx' }}>
                        <View className='v5-basket-group-hd'>
                          <Text className='v5-basket-group-t'>交易行采购（{summary.ahList.length} 项）</Text>
                          <Text className='v5-basket-group-sub v5-num'>实付约 {fmt(summary.ahNeedCost, 0)} 金</Text>
                        </View>
                        {summary.ahList.map(function (m, idx) { return renderMatRow(m, idx); })}
                      </View>
                    ) : null}
                    {summary.vendorList.length ? (
                      <View style={{ marginBottom: '8rpx' }}>
                        <View className='v5-basket-group-hd'>
                          <Text className='v5-basket-group-t'>主城商店直购（{summary.vendorList.length} 项）</Text>
                          <Text className='v5-basket-group-sub v5-num'>直购约 {fmt(summary.vendorNeedCost, 0)} 金</Text>
                        </View>
                        {summary.vendorList.map(function (m, idx) { return renderMatRow(m, idx + summary.ahList.length); })}
                      </View>
                    ) : null}
                    {summary.craftList && summary.craftList.length ? (
                      <View style={{ marginBottom: '8rpx' }}>
                        <View className='v5-basket-group-hd'>
                          <Text className='v5-basket-group-t'>自产半成品（{summary.craftList.length} 项）</Text>
                          <Text className='v5-basket-group-sub v5-num'>成本约 {fmt(summary.craftNeedCost, 0)} 金</Text>
                        </View>
                        {summary.craftList.map(function (m, idx) { return renderMatRow(m, idx + summary.ahList.length + summary.vendorList.length); })}
                      </View>
                    ) : null}
                  </View>
                ) : <View className='v2-empty'><View className='t'>暂无待买材料</View><View className='s'>在工坊或榜单点击「＋备料」即可汇总所需材料。</View></View>
              ) : (
                summary.entries.length ? summary.entries.map(function (e) {
                  return (
                    <View
                      key={e.recipe.id}
                      className='v5-card'
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '14rpx',
                        padding: '18rpx',
                        marginBottom: '14rpx'
                      }}
                    >
                      <View style={{ flex: 1, minWidth: 0 }}>
                        <Text className='v5-row-nm'>{e.recipe.name}</Text>
                        <Text className='v2-tiny'>
                          {fmtInt(e.energy)} 精力 · {e.calc && e.calc.missing ? (
                            <Text style={{ color: 'var(--warn-ink)' }}>缺价（收益仅供参考）</Text>
                          ) : (
                            <Text>
                              {e.profit >= 0 ? '净赚 ' : '预计亏损 '}
                              <Text className={e.profit >= 0 ? 'v5-pos' : 'v5-neg'}>{fmtSigned(e.profit, 0)} 金</Text>
                            </Text>
                          )}
                        </Text>
                      </View>
                      <View style={{ display: 'flex', alignItems: 'center', gap: '10rpx', flexShrink: 0 }}>
                        <View
                          className='v5-add-mini v5-press'
                          onClick={function () {
                            vibrate('light', hapticsOn);
                            actions.addBasket(e.recipe.id, -1);
                          }}
                        ><Text className='v5-unskew'>−</Text></View>
                        <Text className='v5-num' style={{ minWidth: '52rpx', textAlign: 'center', fontSize: '26rpx', fontWeight: 900 }}>{e.count}</Text>
                        <View
                          className='v5-add-mini on v5-press'
                          onClick={function () {
                            vibrate('light', hapticsOn);
                            actions.addBasket(e.recipe.id, 1);
                          }}
                        ><Text className='v5-unskew'>＋</Text></View>
                      </View>
                    </View>
                  );
                }) : <View className='v2-empty'><View className='t'>备料单为空</View></View>
              )}
            </ScrollView>

            <View className='v2-sheet-foot' catchMove>
              <ShareButton id='share-basket' scene='basket' className='v5-btn v5-btn-soft v5-press'>
                <Text className='v5-unskew-lg'>分享</Text>
              </ShareButton>
              <View
                className='v5-btn v5-btn-soft v5-press'
                onClick={function () {
                  flushStockDrafts();
                  vibrate('light', hapticsOn);
                  setShowPoster(true);
                }}
              >
                <Text className='v5-unskew-lg'>生成海报</Text>
              </View>
              <View className='v5-btn v5-press' onClick={copyList}>
                <Text className='v5-unskew-lg'>复制清单</Text>
              </View>
            </View>
          </View>
        </View>
      ) : null}

      <PosterSheet
        open={showPoster}
        mode='basket'
        basket={summary}
        serverName={server && server.name}
        onClose={function () { setShowPoster(false); }}
      />

      <PriceKeypadSheet
        open={!!kpTarget}
        target={kpTarget}
        onClose={function () { setKpTarget(null); }}
      />
    </View>
  );
}
