import { useEffect, useMemo, useState } from 'react';
import { View, Text, Image, Slider } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useStore } from '../store';
import { calcRecipe, findItem, priceOf, seedPrice } from '../shared/engine';
import { stonePrice } from '../shared/stones';
import { fmt } from '../shared/format';
import { vibrate } from '../shared/haptics';
import { getTheme, getThemeMeta } from '../shared/theme';
import { getStarIconUri } from '../shared/icons';
import { favKeyOf, isFavorited } from '../shared/watchlist';

/**
 * V5 主题化半屏改价数字面板（4 套浅色主题沉浸底纹 + 自动隐藏 CustomTabBar）。
 */
export default function PriceKeypadSheet(props) {
  const [state, actions] = useStore();
  const target = props.target;
  const open = !!(props.open && target);
  const [buffer, setBuffer] = useState('');
  const [dialPct, setDialPct] = useState(0);

  const meta = getThemeMeta(getTheme(state));

  useEffect(function () {
    actions.setSheetOpen('price_keypad', open);
    return function () { actions.setSheetOpen('price_keypad', false); };
  }, [open]);

  const info = useMemo(function () {
    if (!target) return null;
    if (target.kind === 'stone') {
      const lvl = Number(target.id);
      const sp = stonePrice(state, state.serverId, lvl);
      return {
        title: lvl + ' 级五行石',
        current: sp.missing ? '' : String(sp.v),
        base: sp.v || 1,
        hasUser: !!sp.user,
        refText: sp.user ? '本服已手动校价' : ('参考价 ' + fmt(sp.v || 0, 2) + ' 金')
      };
    }
    if (target.kind === 'dir') {
      const userBucket = (state.prices && state.prices[state.serverId]) || {};
      const stored = userBucket[target.id];
      const hasUser = !!(stored && Number.isFinite(Number(stored.v)));
      const curVal = hasUser ? Number(stored.v) : (Number(target.base) || 0);
      const base = Number(target.base) || curVal || 10;
      return {
        title: target.name || target.id,
        current: curVal > 0 ? String(curVal) : '',
        base: base,
        hasUser: hasUser,
        refText: hasUser ? ('已手动校价 · 默认 ' + fmt(base, 2) + ' 金') : ('参考价 ' + fmt(base, 2) + ' 金')
      };
    }
    const item = findItem(state, target.id);
    const p = priceOf(state, target.id, state.serverId);
    const base = seedPrice(state.serverId, item) || p.v || 10;
    return {
      title: (item && item.name) || target.name || target.id,
      current: p.missing ? '' : String(p.v),
      base: base,
      hasUser: !!p.user,
      refText: p.user ? ('已手动校价 · 默认 ' + fmt(base, 2) + ' 金') : ('参考价 ' + fmt(base, 2) + ' 金')
    };
  }, [target, state]);

  const favKey = target ? favKeyOf(target.kind, target.id) : '';
  const starred = isFavorited(state, favKey);
  const starUri = useMemo(function () {
    return getStarIconUri(starred, meta.onStar, meta.lineStrong, 2);
  }, [starred, meta.onStar, meta.lineStrong]);

  useEffect(function () {
    if (open && info) {
      setBuffer(info.current);
      setDialPct(0);
    }
  }, [open, target && target.kind, target && target.id]);

  const impactText = useMemo(function () {
    if (!open || !target || target.kind !== 'item') return '';
    if (buffer === '') return '';
    const val = Number(buffer);
    if (!Number.isFinite(val) || val < 0) return '';
    const hit = (state.recipes || []).find(function (r) {
      return (r.outputs || []).some(function (o) { return o.item === target.id; }) ||
        (r.materials || []).some(function (m) { return m.item === target.id; });
    });
    if (!hit) return '';
    const opts = { serverId: state.serverId, basis: state.settings && state.settings.basis };
    const before = calcRecipe(state, hit, opts);
    const nextPrices = Object.assign({}, state.prices);
    nextPrices[state.serverId] = Object.assign({}, nextPrices[state.serverId], {
      [target.id]: { v: val, t: Date.now() }
    });
    const after = calcRecipe(Object.assign({}, state, { prices: nextPrices }), hit, opts);
    if (before.perEnergy == null || after.perEnergy == null) return '';
    const diff = after.perEnergy - before.perEnergy;
    if (Math.abs(diff) < 0.005) return '';
    return '影响 · ' + hit.name + '：' + fmt(before.perEnergy, 2) + ' → ' + fmt(after.perEnergy, 2) + ' 金/点（' + (diff >= 0 ? '+' : '') + fmt(diff, 2) + '）';
  }, [open, target, buffer, state]);

  if (!open || !info) return null;

  const hapticsOn = state.settings && state.settings.haptics !== false;

  function pressKey(k) {
    vibrate('light', hapticsOn);
    let b = String(buffer || '');
    if (k === '⌫') {
      b = b.slice(0, -1);
    } else if (k === '.') {
      if (b.indexOf('.') === -1) b = (b || '0') + '.';
    } else {
      if (b === '0') b = k;
      else if (b.length < 10) b = b + k;
    }
    setBuffer(b);
  }

  function onDialChanging(e) {
    const pct = Number(e.detail.value);
    if (pct !== dialPct) vibrate('light', hapticsOn);
    setDialPct(pct);
    const base = Number(info.base) > 0 ? Number(info.base) : 10;
    const nextVal = Math.max(0.01, Math.round(base * (1 + pct / 100) * 100) / 100);
    setBuffer(String(nextVal));
  }

  function restoreDefault() {
    vibrate('medium', hapticsOn);
    if (target.kind === 'stone') actions.setStonePrice(target.id, '');
    else actions.clearPrice(target.id, state.serverId);
    Taro.showToast({ title: '已恢复默认报价', icon: 'none' });
    if (props.onSaved) props.onSaved(target, null);
    props.onClose();
  }

  function commitSave() {
    const n = Number(buffer);
    if (buffer === '' || !Number.isFinite(n) || n < 0) {
      Taro.showToast({ title: '请输入有效非负金额', icon: 'none' });
      return;
    }
    vibrate('medium', hapticsOn);
    if (target.kind === 'stone') actions.setStonePrice(target.id, n);
    else actions.setPrice(target.id, n, state.serverId);
    Taro.showToast({ title: '已保存本服价格', icon: 'none' });
    if (props.onSaved) props.onSaved(target, n);
    props.onClose();
  }

  function toggleStar() {
    if (!favKey) return;
    vibrate('light', hapticsOn);
    const added = actions.toggleFavorite(favKey, target && target.meta);
    Taro.showToast({ title: added ? '已加入收藏关注' : '已取消收藏关注', icon: 'none' });
  }

  function clearBuffer() {
    vibrate('light', hapticsOn);
    setBuffer('');
    setDialPct(0);
  }

  const keys = ['1', '2', '3', '⌫', '4', '5', '6', '清零', '7', '8', '9', '.'];

  return (
    <View className='v2-mask' onClick={props.onClose}>
      <View className='v2-sheet' onClick={function (e) { e.stopPropagation(); }}>
        <View className='v2-sheet-grip' />
        <View className='v2-sheet-head'>
          <View style={{ minWidth: 0, flex: 1, paddingRight: '12rpx' }}>
            <Text className='v2-sheet-t'>{info.title}</Text>
            <Text className='v2-tiny' style={{ marginTop: '4rpx' }}>{info.refText}</Text>
          </View>
          <View className={'v5-star-pill v5-press' + (starred ? ' on' : '')} onClick={toggleStar}>
            <View className='v5-unskew' style={{ display: 'flex', alignItems: 'center', gap: '6rpx' }}>
              <Image className='v5-ico-sm' src={starUri} mode='aspectFit' />
              <Text>{starred ? '已收藏' : '收藏'}</Text>
            </View>
          </View>
          <View className='v2-sheet-x v5-press' onClick={props.onClose}><Text className='v5-unskew'>✕</Text></View>
        </View>

        {impactText ? <View className='v4-kp-impact'>{impactText}</View> : null}

        <View className='v4-kp-valbox' style={{ alignItems: 'center' }}>
          {info.hasUser ? (
            <View className='v5-act-pill danger v5-press' onClick={restoreDefault}>
              <Text className='v5-unskew'>恢复默认价</Text>
            </View>
          ) : (
            <Text className='v2-tiny'>当前输入</Text>
          )}
          <View className='v4-kp-val'>
            <Text>{buffer || '0'}</Text>
            <Text style={{ fontSize: '24rpx', color: 'var(--ink-2)', marginLeft: '8rpx' }}>金</Text>
          </View>
        </View>

        <View className='v5-card' style={{ marginTop: '14rpx', marginBottom: 0, padding: '14rpx 18rpx' }}>
          <View style={{ display: 'flex', justifyContent: 'space-between', fontSize: '24rpx', color: 'var(--ink-2)', fontWeight: 700 }}>
            <Text>-30%</Text>
            <Text style={{ color: 'var(--primary-ink)', fontWeight: 800 }}>微调 ({dialPct >= 0 ? '+' : ''}{dialPct}%)</Text>
            <Text>+30%</Text>
          </View>
          <Slider
            min={-30}
            max={30}
            step={1}
            value={dialPct}
            activeColor={meta.primary}
            backgroundColor={meta.id === 'kawaii' ? '#f6cedd' : meta.id === 'parchment' ? '#d6e0ff' : 'rgba(92,79,106,0.18)'}
            blockSize={20}
            onChanging={onDialChanging}
            onChange={onDialChanging}
          />
        </View>

        <View className='v4-kp-grid'>
          {keys.map(function (k) {
            const isFn = k === '⌫' || k === '清零';
            return (
              <View
                key={k}
                className={'v4-kp-key v5-press' + (isFn ? ' fn' : '')}
                onClick={function () { k === '清零' ? clearBuffer() : pressKey(k); }}
              >
                <Text className='v5-unskew-lg'>{k}</Text>
              </View>
            );
          })}
          <View className='v4-kp-key span2 v5-press' onClick={function () { pressKey('0'); }}>
            <Text className='v5-unskew-lg'>0</Text>
          </View>
          <View className='v4-kp-key commit v5-press' onClick={commitSave}>
            <Text className='v5-unskew-lg'>保存价格 ✓</Text>
          </View>
        </View>
      </View>
    </View>
  );
}
