import { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, Image, Input, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useStore, getState } from '../store';
import { findServer } from '../shared/engine';
import { buildWatchDetail, fmtCompact, isFavorited } from '../shared/watchlist';
import { fmt } from '../shared/format';
import { vibrate } from '../shared/haptics';
import { getTheme, getThemeMeta, currentRoute } from '../shared/theme';
import { safeSwitchTab } from '../shared/scene';
import { getIconUri, getStarIconUri } from '../shared/icons';

const HAS_TRENDS = process.env.TARO_ENV === 'weapp' || process.env.TARO_ENV === 'h5';
let wdSheetSeq = 0;

/**
 * 单品「物品关注详卡抽屉」：
 * - 本服现价 + 7日高低分位外凸游标卡尺（叠加提醒线）
 * - 本地心理价位提醒签（低价入货线 ≤ / 出货提醒线 ≥）
 * - 17 服实时比价速览（全服最低 / 当前本服 / 全服最高）
 * - 关联高收益配方直达（支持一键加入备料单）
 * - 一键跳转完整 7 日曲线 / 17 服跨服明细
 */
export default function WatchDetailSheet(props) {
  const [state, actions] = useStore();
  const item = props.item;
  const open = !!(props.open && item);
  const [lowDraft, setLowDraft] = useState('');
  const [highDraft, setHighDraft] = useState('');
  const draftRef = useRef({ low: '', high: '' });

  const meta = getThemeMeta(getTheme(state));
  const hapticsOn = state.settings && state.settings.haptics !== false;
  const server = findServer(state, state.serverId) || { name: '梦江南' };
  const routeRef = useRef('');
  const sheetKeyRef = useRef('watch_detail_' + (++wdSheetSeq));

  useEffect(function () {
    if (open) routeRef.current = currentRoute();
    const r = routeRef.current;
    actions.setSheetOpen(sheetKeyRef.current, open, r);
    return function () { actions.setSheetOpen(sheetKeyRef.current, false, r); };
  }, [open]);

  useEffect(function () {
    if (open && item) {
      const l = item.targetLow != null ? String(item.targetLow) : '';
      const h = item.targetHigh != null ? String(item.targetHigh) : '';
      draftRef.current = { low: l, high: h };
      setLowDraft(l);
      setHighDraft(h);
    }
  }, [open, item && item.key, item && item.targetLow, item && item.targetHigh]);

  const detail = useMemo(function () {
    if (!open || !item) return { servers: null, relatedRecipes: [], totalRelated: 0 };
    return buildWatchDetail(state, item);
  }, [open, item, state]);

  const starred = !!(item && isFavorited(state, item.key));
  const starUri = useMemo(function () {
    return getStarIconUri(starred, meta.onStar, meta.lineStrong, 2);
  }, [starred, meta.onStar, meta.lineStrong]);
  const editIcon = useMemo(function () {
    return getIconUri('edit', meta.primaryInk, meta.iconStroke);
  }, [meta.primaryInk, meta.iconStroke]);

  if (!open || !item) return null;

  const p = item.price;
  const curVal = !p.missing && p.v > 0 ? p.v : null;
  const hitLow = !!(item.alert && item.alert.type === 'low');
  const hitHigh = !!(item.alert && item.alert.type === 'high');

  function commitTargets(rawLow, rawHigh, opts) {
    opts = opts || {};
    const lowStr = String(rawLow == null ? '' : rawLow).trim();
    const highStr = String(rawHigh == null ? '' : rawHigh).trim();
    const latestEntry = (getState().favorites && getState().favorites[item.key]) || null;
    const prevLow = latestEntry && latestEntry.targetLow != null ? Number(latestEntry.targetLow) : null;
    const prevHigh = latestEntry && latestEntry.targetHigh != null ? Number(latestEntry.targetHigh) : null;

    let nextLow = null;
    if (lowStr !== '') {
      const n = Number(lowStr);
      if (!Number.isFinite(n) || n <= 0) {
        if (!opts.closing) {
          Taro.showToast({ title: '请输入大于 0 的金额', icon: 'none' });
          const fallback = prevLow != null ? String(prevLow) : '';
          draftRef.current.low = fallback;
          setLowDraft(fallback);
        }
        return false;
      }
      nextLow = Math.round(n * 100) / 100;
    }

    let nextHigh = null;
    if (highStr !== '') {
      const n = Number(highStr);
      if (!Number.isFinite(n) || n <= 0) {
        if (!opts.closing) {
          Taro.showToast({ title: '请输入大于 0 的金额', icon: 'none' });
          const fallback = prevHigh != null ? String(prevHigh) : '';
          draftRef.current.high = fallback;
          setHighDraft(fallback);
        }
        return false;
      }
      nextHigh = Math.round(n * 100) / 100;
    }

    if (nextLow != null && nextHigh != null && nextLow >= nextHigh) {
      Taro.showToast({ title: '低价入货线需低于高价出货线', icon: 'none' });
      if (!opts.closing) {
        if (opts.field === 'low') {
          const fallback = prevLow != null ? String(prevLow) : '';
          draftRef.current.low = fallback;
          setLowDraft(fallback);
        } else if (opts.field === 'high') {
          const fallback = prevHigh != null ? String(prevHigh) : '';
          draftRef.current.high = fallback;
          setHighDraft(fallback);
        }
      }
      return false;
    }

    const lowChanged = nextLow !== prevLow;
    const highChanged = nextHigh !== prevHigh;
    if (!lowChanged && !highChanged) return true;

    const patch = {};
    if (lowChanged) patch.targetLow = nextLow;
    if (highChanged) patch.targetHigh = nextHigh;
    actions.setFavoriteTargets(item.key, patch, item.kpTarget && item.kpTarget.meta);
    if (!opts.closing) {
      vibrate('light', hapticsOn);
      if (opts.field === 'low') {
        Taro.showToast({ title: nextLow != null ? '低价提醒已保存' : '已清除低价提醒', icon: 'none' });
      } else if (opts.field === 'high') {
        Taro.showToast({ title: nextHigh != null ? '出货提醒已保存' : '已清除出货提醒', icon: 'none' });
      }
    }
    return true;
  }

  function handleClose() {
    commitTargets(draftRef.current.low, draftRef.current.high, { closing: true });
    if (props.onClose) props.onClose();
  }

  function applyQuickPreset(type) {
    vibrate('light', hapticsOn);
    if (type === 'clear') {
      draftRef.current = { low: '', high: '' };
      setLowDraft('');
      setHighDraft('');
      actions.setFavoriteTargets(item.key, { targetLow: null, targetHigh: null }, item.kpTarget && item.kpTarget.meta);
      Taro.showToast({ title: '已清空价格提醒', icon: 'none' });
      return;
    }
    if (!curVal) {
      Taro.showToast({ title: '当前物品暂无参考价', icon: 'none' });
      return;
    }
    if (type === 'low5') {
      const next = Math.max(0.01, Math.round(curVal * 0.95 * 100) / 100);
      draftRef.current.low = String(next);
      setLowDraft(String(next));
      commitTargets(String(next), draftRef.current.high, { field: 'low' });
    } else if (type === 'high5') {
      const next = Math.round(curVal * 1.05 * 100) / 100;
      draftRef.current.high = String(next);
      setHighDraft(String(next));
      commitTargets(draftRef.current.low, String(next), { field: 'high' });
    }
  }

  function onToggleStar() {
    vibrate('medium', hapticsOn);
    const added = actions.toggleFavorite(item.key, item.kpTarget && item.kpTarget.meta);
    Taro.showToast({ title: added ? '已加入收藏关注' : '已取消收藏关注', icon: 'none' });
  }

  function onTogglePin() {
    vibrate('light', hapticsOn);
    const next = actions.togglePinFavorite(item.key);
    Taro.showToast({ title: next ? '已置顶到关注前列' : '已取消置顶', icon: 'none' });
  }

  function openTrends() {
    handleClose();
    Taro.navigateTo({ url: '/analytics/pages/trends/index?item=' + encodeURIComponent(item.trendKey) + '&range=7d' });
  }

  function openServerTrends() {
    handleClose();
    Taro.navigateTo({ url: '/analytics/pages/server-trends/index?item=' + encodeURIComponent(item.trendKey) });
  }

  function openRecipe(id) {
    handleClose();
    Taro.navigateTo({ url: '/pages/recipe/index?id=' + id });
  }

  function addRecipe(rid) {
    vibrate('medium', hapticsOn);
    actions.addBasket(rid, 1);
    Taro.showToast({ title: '已加入备料单 +1 次', icon: 'none' });
  }

  const posText = item.pos7dPct == null
    ? '暂无 7 日区间'
    : item.pos7dPct <= 30
      ? ('处于近7日低位 ' + item.pos7dPct + '%')
      : item.pos7dPct >= 70
        ? ('处于近7日高位 ' + item.pos7dPct + '%')
        : ('处于近7日中位 ' + item.pos7dPct + '%');

  return (
    <View>
      <View className='v2-mask' catchMove onClick={handleClose} />
      <View className='v2-sheet' onClick={function (e) { e.stopPropagation(); }}>
        <View className='v2-sheet-grip' catchMove />

        {/* 顶栏：星标 + 名称 + 关闭（动作收敛到价格卡内，避免挤压标题） */}
        <View className='v2-sheet-head' catchMove style={{ alignItems: 'center', gap: '12rpx' }}>
          <View className={'v5-star-btn v5-press' + (starred ? ' on' : '')} onClick={onToggleStar}>
            <View className='v5-unskew'>
              <Image className='v5-ico-sm' src={starUri} mode='aspectFit' />
            </View>
          </View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <View style={{ display: 'flex', alignItems: 'center', gap: '8rpx', flexWrap: 'wrap' }}>
              <Text className='v2-sheet-t' style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</Text>
              {item.alert ? (
                <Text className={'v5-pill ' + item.alert.cls}><Text className='v5-unskew'>{item.alert.short === '好价' ? '好价可入!' : '达标可出!'}</Text></Text>
              ) : null}
            </View>
            <Text className='v2-tiny' style={{ marginTop: '2rpx' }}>
              {item.sub}{starred && item.pinned ? ' · 已置顶' : ''} · {item.source.text}
            </Text>
          </View>
          <View className='v2-sheet-x v5-press' onClick={handleClose}><Text className='v5-unskew'>✕</Text></View>
        </View>

        <ScrollView scrollY className='v2-sheet-body'>
          {/* 1. 本服现价 + 校价/置顶动作 + 7日高低位外凸游标卡尺 */}
          <View className='v5-card-featured' style={{ padding: '20rpx 22rpx', marginBottom: '16rpx' }}>
            <View style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12rpx' }}>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={{ display: 'block', fontSize: '24rpx', fontWeight: 700, color: 'var(--ink-2)' }}>{server.name}现价</Text>
                <View style={{ display: 'flex', alignItems: 'baseline', marginTop: '4rpx' }}>
                  <Text
                    className='v5-num'
                    style={{
                      fontSize: '46rpx',
                      fontWeight: 900,
                      color: hitLow ? 'var(--ok-ink)' : hitHigh ? 'var(--danger-ink)' : 'var(--ink)'
                    }}
                  >
                    {p.missing ? '缺价' : fmtCompact(p.v)}
                  </Text>
                  {!p.missing ? <Text style={{ fontSize: '24rpx', fontWeight: 700, color: 'var(--ink-2)', marginLeft: '6rpx' }}>金</Text> : null}
                </View>
                <Text className='v5-num' style={{ display: 'block', fontSize: '24rpx', fontWeight: 700, color: 'var(--ink-2)', marginTop: '6rpx' }}>
                  {posText}
                </Text>
              </View>
              <View style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10rpx', flexShrink: 0 }}>
                <View style={{ display: 'flex', alignItems: 'center', gap: '10rpx' }}>
                  {starred ? (
                    <View
                      className={'v5-act-pill v5-press'}
                      style={item.pinned ? { background: 'var(--star)', color: 'var(--on-star)' } : undefined}
                      onClick={onTogglePin}
                    >
                      <Text className='v5-unskew'>{item.pinned ? '已置顶' : '置顶'}</Text>
                    </View>
                  ) : null}
                  <View
                    className='v5-price-pill v5-press'
                    style={{ minHeight: '52rpx', padding: '0 16rpx' }}
                    onClick={function () {
                      if (props.onEditPrice) props.onEditPrice(item.kpTarget);
                    }}
                  >
                    <View className='v5-unskew'>
                      <Text>校价</Text>
                      <Image className='v5-ico-sm' src={editIcon} mode='aspectFit' />
                    </View>
                  </View>
                </View>
                {item.change24Pct != null ? (
                  <Text className={'v5-pill ' + (item.change24Pct > 0.05 ? 'neg' : item.change24Pct < -0.05 ? 'pos' : 'info')}>
                    <Text className='v5-unskew'>
                      近24h {item.change24Pct > 0 ? '↑' : item.change24Pct < 0 ? '↓' : ''}{fmt(Math.abs(item.change24Pct), 1)}%
                    </Text>
                  </Text>
                ) : null}
              </View>
            </View>

            {item.low7d != null && item.high7d != null && item.pos7dPct != null ? (
              <View style={{ marginTop: '16rpx' }}>
                <View style={{ display: 'flex', justifyContent: 'space-between', fontSize: '24rpx', fontWeight: 800, color: 'var(--ink-2)' }}>
                  <Text className='v5-num'>7日低 {fmtCompact(item.low7d)}</Text>
                  {item.targetThresholdLabel ? (
                    <Text style={{ color: 'var(--ok-ink)' }}>{item.targetThresholdLabel}</Text>
                  ) : null}
                  <Text className='v5-num'>高 {fmtCompact(item.high7d)}</Text>
                </View>
                <View className='v5-caliper-bar' style={{ marginTop: '10rpx' }}>
                  <View className='v5-caliper-track'>
                    <View
                      className={item.pos7dPct >= 75 ? 'v5-caliper-warn' : 'v5-caliper-ok'}
                      style={{ left: 0, width: item.pos7dPct + '%' }}
                    />
                    {item.targetThresholdPct != null ? (
                      <View className='v5-caliper-threshold' style={{ left: item.targetThresholdPct + '%' }} />
                    ) : null}
                  </View>
                  <View className='v5-caliper-pin' style={{ left: item.pos7dPct + '%' }}>
                    <View className='v5-caliper-pin-stem' />
                    <View className='v5-caliper-pin-head' />
                  </View>
                </View>
              </View>
            ) : null}
          </View>

          {/* 2. 心理价位提醒签 */}
          <View className='v5-card' style={{ padding: '18rpx 20rpx', marginBottom: '16rpx', background: 'var(--surface-muted)' }}>
            <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10rpx' }}>
              <Text style={{ fontSize: '26rpx', fontWeight: 900 }}>心理价位提醒</Text>
              {lowDraft || highDraft ? (
                <View className='v5-act-pill v5-press' onClick={function () { applyQuickPreset('clear'); }}>
                  <Text className='v5-unskew'>清空</Text>
                </View>
              ) : null}
            </View>

            <View className='v5-target-grid'>
              <View className={'v5-target-box' + (hitLow ? ' hit-low' : '')}>
                <Text style={{ display: 'block', fontSize: '24rpx', fontWeight: 800, color: 'var(--ok-ink)' }}>
                  低价入货线 ≤ {hitLow ? '✓已到' : ''}
                </Text>
                <Input
                  className='v5-target-input v5-num'
                  type='digit'
                  value={lowDraft}
                  placeholder='点击输入金价'
                  placeholderStyle={'color:' + meta.muted}
                  onInput={function (e) {
                    const v = e.detail.value;
                    draftRef.current.low = v;
                    setLowDraft(v);
                  }}
                  onBlur={function (e) {
                    const v = e && e.detail && e.detail.value != null ? e.detail.value : draftRef.current.low;
                    draftRef.current.low = v;
                    setLowDraft(v);
                    commitTargets(v, draftRef.current.high, { field: 'low' });
                  }}
                  onConfirm={function (e) {
                    const v = e && e.detail && e.detail.value != null ? e.detail.value : draftRef.current.low;
                    draftRef.current.low = v;
                    setLowDraft(v);
                    commitTargets(v, draftRef.current.high, { field: 'low' });
                  }}
                />
              </View>

              <View className={'v5-target-box' + (hitHigh ? ' hit-high' : '')}>
                <Text style={{ display: 'block', fontSize: '24rpx', fontWeight: 800, color: 'var(--warn-ink)' }}>
                  高价出货线 ≥ {hitHigh ? '✓已到' : ''}
                </Text>
                <Input
                  className='v5-target-input v5-num'
                  type='digit'
                  value={highDraft}
                  placeholder='点击输入金价'
                  placeholderStyle={'color:' + meta.muted}
                  onInput={function (e) {
                    const v = e.detail.value;
                    draftRef.current.high = v;
                    setHighDraft(v);
                  }}
                  onBlur={function (e) {
                    const v = e && e.detail && e.detail.value != null ? e.detail.value : draftRef.current.high;
                    draftRef.current.high = v;
                    setHighDraft(v);
                    commitTargets(draftRef.current.low, v, { field: 'high' });
                  }}
                  onConfirm={function (e) {
                    const v = e && e.detail && e.detail.value != null ? e.detail.value : draftRef.current.high;
                    draftRef.current.high = v;
                    setHighDraft(v);
                    commitTargets(draftRef.current.low, v, { field: 'high' });
                  }}
                />
              </View>
            </View>

            {curVal ? (
              <View className='v5-chip-row' style={{ marginTop: '12rpx' }}>
                <View className='v5-chip v5-press' style={{ minHeight: '52rpx', padding: '0 16rpx' }} onClick={function () { applyQuickPreset('low5'); }}>
                  <Text className='v5-unskew'>低价 = 现价 −5%</Text>
                </View>
                <View className='v5-chip v5-press' style={{ minHeight: '52rpx', padding: '0 16rpx' }} onClick={function () { applyQuickPreset('high5'); }}>
                  <Text className='v5-unskew'>出货 = 现价 +5%</Text>
                </View>
              </View>
            ) : null}
          </View>

          {/* 3. 17 服实时比价 */}
          {detail.servers ? (
            <View className='v5-card' style={{ padding: '18rpx 20rpx', marginBottom: '16rpx' }}>
              <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ fontSize: '26rpx', fontWeight: 900 }}>{detail.servers.total} 服实时比价</Text>
                {detail.servers.rankAsc ? (
                  <Text style={{ fontSize: '24rpx', fontWeight: 800, color: detail.servers.rankAsc <= Math.ceil(detail.servers.total / 3) ? 'var(--ok-ink)' : 'var(--ink-2)' }}>
                    本服排第 {detail.servers.rankAsc} 便宜
                  </Text>
                ) : null}
              </View>
              <View className='v5-srv-grid'>
                <View className='v5-srv-cell'>
                  <Text style={{ display: 'block', fontSize: '24rpx', color: 'var(--ink-3)' }}>全服最低</Text>
                  <Text className='v5-num v5-pos' style={{ display: 'block', fontSize: '28rpx', fontWeight: 900, marginTop: '4rpx' }}>{fmtCompact(detail.servers.min.price)}</Text>
                  <Text style={{ display: 'block', fontSize: '24rpx', color: 'var(--ink-2)', marginTop: '2rpx' }}>{detail.servers.min.server.name}</Text>
                </View>
                <View className='v5-srv-cell cur'>
                  <Text style={{ display: 'block', fontSize: '24rpx', color: 'var(--warn-ink)', fontWeight: 800 }}>当前本服</Text>
                  <Text className='v5-num' style={{ display: 'block', fontSize: '28rpx', fontWeight: 900, marginTop: '4rpx' }}>{p.missing ? '缺价' : fmtCompact(p.v)}</Text>
                  <Text style={{ display: 'block', fontSize: '24rpx', color: 'var(--ink-2)', marginTop: '2rpx' }}>{server.name}</Text>
                </View>
                <View className='v5-srv-cell'>
                  <Text style={{ display: 'block', fontSize: '24rpx', color: 'var(--ink-3)' }}>全服最高</Text>
                  <Text className='v5-num v5-neg' style={{ display: 'block', fontSize: '28rpx', fontWeight: 900, marginTop: '4rpx' }}>{fmtCompact(detail.servers.max.price)}</Text>
                  <Text style={{ display: 'block', fontSize: '24rpx', color: 'var(--ink-2)', marginTop: '2rpx' }}>{detail.servers.max.server.name}</Text>
                </View>
              </View>
            </View>
          ) : null}

          {/* 4. 关联赚钱配方直达 */}
          {detail.relatedRecipes.length ? (
            <View className='v5-card' style={{ padding: '18rpx 20rpx', marginBottom: '12rpx' }}>
              <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6rpx' }}>
                <Text style={{ fontSize: '26rpx', fontWeight: 900 }}>关联赚钱配方</Text>
                <Text style={{ fontSize: '24rpx', fontWeight: 700, color: 'var(--primary-ink)' }}>共 {detail.totalRelated} 个</Text>
              </View>
              {detail.relatedRecipes.map(function (hit) {
                const r = hit.row;
                const inCnt = (state.basket && state.basket[r.recipe.id]) || 0;
                return (
                  <View className='v5-row' key={r.recipe.id} style={{ padding: '12rpx 0' }}>
                    <View className='v5-row-main' onClick={function () { openRecipe(r.recipe.id); }}>
                      <Text className='v5-row-nm' style={{ fontSize: '26rpx' }}>
                        {r.recipe.name} <Text style={{ fontSize: '24rpx', color: 'var(--ink-3)', fontWeight: 600 }}>· {hit.role}</Text>
                      </Text>
                      <Text className={'v5-num ' + (r.calc.missing ? 'v5-muted' : r.calc.perEnergy >= 0 ? 'v5-pos' : 'v5-neg')} style={{ display: 'block', fontSize: '24rpx', fontWeight: 800, marginTop: '2rpx' }}>
                        {r.calc.missing ? '待补价' : fmt(r.calc.perEnergy, 2) + ' 金/点'} · {r.skill.name} ›
                      </Text>
                    </View>
                    <View
                      className={'v5-btn v5-btn-sm v5-press' + (inCnt ? '' : ' v5-btn-soft')}
                      onClick={function () { addRecipe(r.recipe.id); }}
                    >
                      <Text className='v5-unskew-lg'>{inCnt ? '×' + inCnt + '＋' : '＋备料'}</Text>
                    </View>
                  </View>
                );
              })}
            </View>
          ) : item.kind === 'stone' ? (
            <View
              className='v5-card v5-press'
              style={{ padding: '18rpx 20rpx', marginBottom: '12rpx', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
              onClick={function () {
                handleClose();
                safeSwitchTab('/pages/stones/index');
              }}
            >
              <View>
                <Text style={{ display: 'block', fontSize: '26rpx', fontWeight: 900 }}>前往五行石精炼测算</Text>
                <Text className='v2-tiny'>查看 1–8 级合成路线与 7/8 级保本线</Text>
              </View>
              <Text style={{ fontSize: '32rpx', fontWeight: 900, color: 'var(--primary-ink)' }}>›</Text>
            </View>
          ) : null}
        </ScrollView>

        {/* 底部双按钮：完整 7 日曲线 & 17 服跨服明细 */}
        {HAS_TRENDS && item.trendKey ? (
          <View className='v2-sheet-foot' catchMove style={{ paddingTop: '14rpx' }}>
            <View className='v5-btn v5-press' style={{ flex: 1 }} onClick={openTrends}>
              <Text className='v5-unskew-lg'>看完整 7 日曲线</Text>
            </View>
            <View className='v5-btn v5-btn-soft v5-press' style={{ flex: 1 }} onClick={openServerTrends}>
              <Text className='v5-unskew-lg'>17 服跨服明细</Text>
            </View>
          </View>
        ) : null}
      </View>
    </View>
  );
}
