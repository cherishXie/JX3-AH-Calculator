import { useEffect, useMemo, useState } from 'react';
import { Image, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useStore } from '../store';
import { computeBasket, formatShoppingText } from '../shared/basket';
import { findServer } from '../shared/engine';
import { fmt, fmtInt, fmtWan } from '../shared/format';
import { vibrate } from '../shared/haptics';
import { getTheme, getThemeMeta } from '../shared/theme';
import { getIconUri } from '../shared/icons';
import PriceKeypadSheet from './PriceKeypadSheet';
import ShareButton from './ShareButton';

/**
 * V5 全局悬浮左圆章通栏「今日备料单」胶囊 + 「交易行采购清单」半屏抽屉。
 */
export default function BasketBar() {
  const [state, actions] = useStore();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState('shopping');
  const [kpTarget, setKpTarget] = useState(null);

  useEffect(function () {
    actions.setSheetOpen('basket_bar', open);
    return function () { actions.setSheetOpen('basket_bar', false); };
  }, [open]);

  const summary = useMemo(function () {
    return computeBasket(state);
  }, [state]);

  const count = summary.entries.length;
  if (!count && !open) return null;

  const theme = getTheme(state);
  const meta = getThemeMeta(theme);
  const checkIcon = getIconUri('check', meta.ink, 2.8);
  const editIcon = getIconUri('edit', meta.primaryInk, 2.1);

  const hapticsOn = state.settings && state.settings.haptics !== false;
  const server = findServer(state, state.serverId);
  const budget = (state.settings && state.settings.energyBudget) || 3000;

  function copyList() {
    if (!summary.shoppingList.length) {
      Taro.showToast({ title: '采购清单为空', icon: 'none' });
      return;
    }
    vibrate('medium', hapticsOn);
    const text = formatShoppingText(summary, server && server.name);
    try {
      Taro.setClipboardData({ data: text });
      Taro.showToast({ title: '已复制 ' + summary.shoppingList.length + ' 项采购清单', icon: 'none' });
    } catch (e) {
      Taro.showToast({ title: '剪贴板不可用', icon: 'none' });
    }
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
            <Text style={{ display: 'block', fontSize: '26rpx', fontWeight: 900, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              今日备料单 · 采购 {summary.checkedCount}/{summary.shoppingList.length}
            </Text>
            <Text className='v5-num' style={{ display: 'block', fontSize: '24rpx', opacity: 0.85, marginTop: '2rpx' }}>
              {fmtInt(summary.totalEnergy)} / {fmtInt(budget)} 精力
            </Text>
          </View>
          <View style={{ textAlign: 'right', flexShrink: 0 }}>
            <Text className='v5-num' style={{ display: 'block', fontSize: '28rpx', fontWeight: 900 }}>
              {summary.totalProfit >= 0 ? '+' : ''}{fmtWan(summary.totalProfit, 2)}金
            </Text>
            <Text style={{ display: 'block', fontSize: '24rpx', fontWeight: 800, opacity: 0.85 }}>采购单 ›</Text>
          </View>
        </View>
      ) : null}

      {open ? (
        <View className='v2-mask' onClick={function () { setOpen(false); }}>
          <View className='v2-sheet' onClick={function (e) { e.stopPropagation(); }}>
            <View className='v2-sheet-grip' />
            <View className='v2-sheet-head'>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text className='v2-sheet-t'>今日备料 &amp; 交易行采购单</Text>
                <Text className='v2-tiny' style={{ marginTop: '4rpx' }}>
                  耗 {fmtInt(summary.totalEnergy)} 精力 · 成本 {fmt(summary.totalMatCost, 0)} 金 · 净赚 +{fmt(summary.totalProfit, 0)} 金
                </Text>
              </View>
              <View className='v2-sheet-x' onClick={function () { setOpen(false); }}>✕</View>
            </View>

            <View className='v5-seg' style={{ marginBottom: '18rpx' }}>
              <View
                className={'v5-seg-it' + (tab === 'shopping' ? ' on' : '')}
                onClick={function () { setTab('shopping'); }}
              >
                交易行采购 ({summary.checkedCount}/{summary.shoppingList.length})
              </View>
              <View
                className={'v5-seg-it' + (tab === 'plan' ? ' on' : '')}
                onClick={function () { setTab('plan'); }}
              >
                待做配方 ({summary.entries.length})
              </View>
            </View>

            <View className='v2-sheet-body'>
              {tab === 'shopping' ? (
                summary.shoppingList.length ? summary.shoppingList.map(function (m, idx) {
                  const checked = !!(state.checkedMats && state.checkedMats[m.itemId]);
                  const candyCls = 'v5-candy v5-candy-sm v5-candy-' + ((idx % 5) + 1);
                  return (
                    <View
                      key={m.itemId}
                      className='v5-card'
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '14rpx',
                        padding: '18rpx',
                        marginBottom: '14rpx',
                        opacity: checked ? 0.62 : 1
                      }}
                    >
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
                            {m.name} ×{fmtInt(m.qty)}
                          </Text>
                          <Text className='v2-tiny'>预估花费 {fmt(m.cost, 1)} 金</Text>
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
                  );
                }) : <View className='v2-empty'><View className='t'>暂无待买材料</View><View className='s'>在工坊或榜单点击「＋备料」即可汇总所需材料。</View></View>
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
                        <Text className='v2-tiny'>{fmtInt(e.energy)} 精力 · 净赚 +{fmt(e.profit, 0)} 金</Text>
                      </View>
                      <View style={{ display: 'flex', alignItems: 'center', gap: '10rpx', flexShrink: 0 }}>
                        <View
                          className='v5-add-mini v5-press'
                          onClick={function () {
                            vibrate('light', hapticsOn);
                            actions.addBasket(e.recipe.id, -1);
                          }}
                        >−</View>
                        <Text className='v5-num' style={{ minWidth: '52rpx', textAlign: 'center', fontSize: '26rpx', fontWeight: 900 }}>{e.count}</Text>
                        <View
                          className='v5-add-mini on v5-press'
                          onClick={function () {
                            vibrate('light', hapticsOn);
                            actions.addBasket(e.recipe.id, 1);
                          }}
                        >＋</View>
                      </View>
                    </View>
                  );
                }) : <View className='v2-empty'><View className='t'>备料单为空</View></View>
              )}
            </View>

            <View className='v2-sheet-foot'>
              <View
                className='v5-btn v5-btn-soft'
                onClick={function () {
                  actions.clearBasket();
                  setOpen(false);
                  Taro.showToast({ title: '已清空备料单', icon: 'none' });
                }}
              >
                <Text className='v5-unskew-lg'>清空</Text>
              </View>
              <ShareButton id='share-basket' scene='basket' className='v5-btn v5-btn-star'>
                <Text className='v5-unskew-lg'>分享清单</Text>
              </ShareButton>
              <View className='v5-btn' onClick={copyList}>
                <Text className='v5-unskew-lg'>复制清单</Text>
              </View>
            </View>
          </View>
        </View>
      ) : null}

      <PriceKeypadSheet
        open={!!kpTarget}
        target={kpTarget}
        onClose={function () { setKpTarget(null); }}
      />
    </View>
  );
}
