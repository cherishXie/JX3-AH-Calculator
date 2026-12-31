import withTheme from '../../components/withTheme';
import { useMemo, useState } from 'react';
import { View, Text, Image, Slider } from '@tarojs/components';
import Taro, { useDidShow, useDidHide, useRouter } from '@tarojs/taro';
import StageHeader from '../../components/StageHeader';
import Stone3DCanvas from '../../components/Stone3DCanvas';
import PriceKeypadSheet from '../../components/PriceKeypadSheet';
import BasketBar from '../../components/BasketBar';
import Seg from '../../components/Seg';
import Empty from '../../components/Empty';
import DataNote from '../../components/DataNote';
import ShareButton from '../../components/ShareButton';
import { useStore } from '../../store';
import { findServer } from '../../shared/engine';
import {
  STONE_LEVELS, stonePrice, stoneSummary, stoneLevelInfo, stoneTaxRate, jackpotExpectedProfit
} from '../../shared/stones';
import { fmt, fmtInt, fmtPct, fmtSigned } from '../../shared/format';
import { vibrate } from '../../shared/haptics';
import { getTheme, getThemeMeta } from '../../shared/theme';
import { getIconUri, getStarIconUri } from '../../shared/icons';
import { favKeyOf, isFavorited } from '../../shared/watchlist';
import { usePageShare, buildPath } from '../../shared/share';

function clampPct(v) {
  return Math.max(4, Math.min(96, Math.round(v)));
}

function Stones() {
  const [state, actions] = useStore();
  const router = useRouter();
  const initLvl = Number(router.params && router.params.lvl);
  const [mode, setMode] = useState('profit');
  const [viewLvl, setViewLvl] = useState(Number.isInteger(initLvl) && initLvl >= 1 && initLvl <= 8 ? initLvl : 6);
  const [strikeMode, setStrikeMode] = useState('luck7');
  const [dragRate7, setDragRate7] = useState(null);
  const [dragRate8, setDragRate8] = useState(null);
  const [burstTick, setBurstTick] = useState(0);
  const [lastLog, setLastLog] = useState(null);
  const [sessionProfit, setSessionProfit] = useState(0);
  const [kpTarget, setKpTarget] = useState(null);
  const [canvasActive, setCanvasActive] = useState(true);

  useDidShow(function () { setCanvasActive(true); });
  useDidHide(function () { setCanvasActive(false); });

  const meta = getThemeMeta(getTheme(state));
  const shareIcon = useMemo(function () { return getIconUri('share', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);
  const editIcon = useMemo(function () { return getIconUri('edit', meta.primaryInk, meta.iconStroke); }, [meta.primaryInk, meta.iconStroke]);
  const stoneFavKey = favKeyOf('stone', viewLvl);
  const stoneStarred = isFavorited(state, stoneFavKey);
  const starUri = useMemo(function () {
    return getStarIconUri(stoneStarred, meta.onStar, meta.lineStrong, 2);
  }, [stoneStarred, meta.onStar, meta.lineStrong]);
  const sliderTrackBg = meta.sliderTrackBg || 'rgba(92,79,106,0.18)';

  const summary = useMemo(function () {
    return stoneSummary(state);
  }, [
    state.serverId, state.settings, state.stonePrices, state.stoneMarketPrices,
    state.stoneChances, state.stoneRecipeEdits, state.stoneCustomRecipes, state.marketMeta
  ]);
  const tax = stoneTaxRate(state);
  const best = summary.bestOverall;
  const hapticsOn = state.settings && state.settings.haptics !== false;

  const levels = useMemo(function () {
    if (mode === 'fast') {
      return summary.all.filter(function (r) { return r.method === '快速合成' && r.target >= 2 && r.target <= 6; });
    }
    if (mode === 'gold') {
      const gold = summary.all.filter(function (r) { return r.method === '最低金币'; });
      return gold.length ? gold : [3, 4, 5, 6].map(function (l) { return summary.best[l]; }).filter(Boolean);
    }
    if (mode === 'jackpot') {
      return summary.all.filter(function (r) { return r.target >= 7; });
    }
    return [3, 4, 5, 6].map(function (l) { return summary.best[l]; }).filter(Boolean);
  }, [summary, mode]);

  const storedRate7 = useMemo(function () {
    const ch = state.stoneChances && state.stoneChances.jack_7 && state.stoneChances.jack_7['7'];
    if (ch != null && Number.isFinite(Number(ch))) return Math.max(10, Math.min(80, Math.round(Number(ch) * 100)));
    if (summary.be7 && summary.be7.targetChance > 0) return Math.max(10, Math.min(80, Math.round(summary.be7.targetChance * 100)));
    return 48;
  }, [state.stoneChances, summary.be7]);
  const storedRate8 = useMemo(function () {
    const ch = state.stoneChances && state.stoneChances.jack_8 && state.stoneChances.jack_8['8'];
    if (ch != null && Number.isFinite(Number(ch))) return Math.max(10, Math.min(80, Math.round(Number(ch) * 100)));
    if (summary.be8 && summary.be8.targetChance > 0) return Math.max(10, Math.min(80, Math.round(summary.be8.targetChance * 100)));
    return 35;
  }, [state.stoneChances, summary.be8]);

  const simRate7 = dragRate7 != null ? dragRate7 : storedRate7;
  const simRate8 = dragRate8 != null ? dragRate8 : storedRate8;

  const be7p = summary.be7 && summary.be7.breakEven ? summary.be7.breakEven.p : null;
  const be8p = summary.be8 && summary.be8.breakEven ? summary.be8.breakEven.p : null;
  const net6 = stonePrice(state, state.serverId, 6).v * (1 - tax);
  const net7 = (summary.be7 && summary.be7.targetNet) || stonePrice(state, state.serverId, 7).v * (1 - tax);
  const cost7 = (summary.be7 && summary.be7.cost) || (stonePrice(state, state.serverId, 6).v * 4);
  const net8 = (summary.be8 && summary.be8.targetNet) || stonePrice(state, state.serverId, 8).v * (1 - tax);
  const cost8 = (summary.be8 && summary.be8.cost) || (stonePrice(state, state.serverId, 6).v * 15);

  const ev7 = summary.be7
    ? jackpotExpectedProfit(state, state.serverId, summary.be7, simRate7 / 100)
    : ((simRate7 / 100) * net7 + (1 - simRate7 / 100) * net6 - cost7);
  const ev8 = summary.be8
    ? jackpotExpectedProfit(state, state.serverId, summary.be8, simRate8 / 100)
    : ((simRate8 / 100) * net8 + (1 - simRate8 / 100) * net6 - cost8);

  const be7Pos = be7p != null ? clampPct(((be7p * 100 - 10) / 70) * 100) : 45;
  const sim7Pos = clampPct(((simRate7 - 10) / 70) * 100);
  const be8Pos = be8p != null ? clampPct(((be8p * 100 - 10) / 70) * 100) : 45;
  const sim8Pos = clampPct(((simRate8 - 10) / 70) * 100);

  function openFormula(id) {
    Taro.navigateTo({ url: '/analytics/pages/stone-formula/index' + (id ? '?id=' + id : '?new=1') });
  }

  function strikeStone() {
    setBurstTick(function (n) { return n + 1; });
    let delta = 0;
    let win = true;
    let text = '';
    if (strikeMode === 'merge' && best) {
      delta = best.profitPerTarget || 0;
      text = '成功合成 ' + best.target + ' 级！净赚 +' + fmtInt(delta) + ' 金';
    } else {
      const is7 = strikeMode !== 'luck8';
      const evRow = is7 ? summary.be7 : summary.be8;
      const rate = (is7 ? simRate7 : simRate8) / 100;
      const cost = is7 ? cost7 : cost8;
      const net = is7 ? net7 : net8;
      const primaryNet = (evRow && evRow.primaryNet) || net6;
      const primaryLvl = (evRow && evRow.primary) || 6;
      win = Math.random() < rate;
      delta = win ? (net - cost) : (primaryNet - cost);
      text = win
        ? '跳出' + (is7 ? '七' : '八') + '级五行石！净赚 ' + (delta >= 0 ? '+' : '') + fmtInt(delta) + ' 金'
        : '未跳' + (is7 ? '七' : '八') + '级（保底' + primaryLvl + '级）· 净亏 ' + fmtInt(Math.abs(delta)) + ' 金';
    }
    vibrate(win ? 'heavy' : 'medium', hapticsOn);
    setSessionProfit(function (p) { return p + delta; });
    setLastLog({ text: text, win: win });
  }

  function onTileClick(lvl) {
    vibrate('light', hapticsOn);
    setViewLvl(lvl);
    setKpTarget({ kind: 'stone', id: lvl });
  }

  const curStone = stonePrice(state, state.serverId, viewLvl);

  usePageShare(function () {
    const server = findServer(state, state.serverId) || { name: '本服' };
    const title = best
      ? '【' + server.name + '】五行石合 ' + best.target + ' 级最赚 · ' + fmt(best.perEnergyTarget, 2) + ' 金/精力'
      : '【' + server.name + '】五行石精炼收益与 7/8 级跳级概率测算';
    return {
      title: title,
      path: buildPath('/pages/stones/index', { server: state.serverId, lvl: viewLvl })
    };
  });

  return (
    <View className='v5-page'>
      <StageHeader
        right={
          <View style={{ display: 'flex', alignItems: 'center', gap: '10rpx' }}>
            <ShareButton className='v5-nav-icon v5-press'>
              <View className='v5-unskew'>
                <Image className='v5-ico' src={shareIcon} mode='aspectFit' />
              </View>
            </ShareButton>
            <View className='v5-nav-pill v5-press' onClick={function () { openFormula(); }}>
              <Text className='v5-unskew'>＋ 新公式</Text>
            </View>
          </View>
        }
      />

      {/* 3D 五行石焦点舞台 */}
      <View className='v5-hero'>
        <View style={{ display: 'flex', alignItems: 'center', gap: '20rpx' }}>
          <View
            style={{
              background: 'var(--hero-kpi-bg)',
              border: 'var(--hero-kpi-border)',
              borderRadius: '28rpx',
              padding: '8rpx',
              flexShrink: 0
            }}
          >
            <Stone3DCanvas level={viewLvl} burstTick={burstTick} active={canvasActive} onTap={strikeStone} />
          </View>

          <View style={{ flex: 1, minWidth: 0 }}>
            <View style={{ display: 'flex', alignItems: 'center', gap: '10rpx', flexWrap: 'wrap' }}>
              <Text className='v5-pill pos'>
                <Text className='v5-unskew'>{best ? '合 ' + best.target + ' 级最赚' : '五行石精炼'}</Text>
              </Text>
              {best ? <Text className='v5-num' style={{ fontSize: '24rpx', fontWeight: 800 }}>{fmt(best.perEnergyTarget, 2)} 金/点</Text> : null}
            </View>
            <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8rpx', marginTop: '8rpx' }}>
              <Text style={{ fontSize: '36rpx', fontWeight: 900 }}>{viewLvl} 级五行石</Text>
              <View
                className={'v5-star-btn v5-press' + (stoneStarred ? ' on' : '')}
                onClick={function () {
                  vibrate('light', hapticsOn);
                  const added = actions.toggleFavorite(stoneFavKey);
                  Taro.showToast({ title: added ? ('已关注 ' + viewLvl + '级五行石') : '已取消收藏关注', icon: 'none' });
                }}
              >
                <View className='v5-unskew'>
                  <Image className='v5-ico-sm' src={starUri} mode='aspectFit' />
                </View>
              </View>
            </View>
            <View
              className={'v5-price-pill v5-press' + (curStone.missing ? ' missing' : '')}
              style={{ marginTop: '10rpx' }}
              onClick={function () { setKpTarget({ kind: 'stone', id: viewLvl }); }}
            >
              <View className='v5-unskew'>
                <Text>{curStone.missing ? '填本服价' : ('本服 ' + fmt(curStone.v, 2) + ' 金')}</Text>
                <Image className='v5-ico-sm' src={editIcon} mode='aspectFit' />
              </View>
            </View>

            <View style={{ marginTop: '14rpx', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8rpx', flexWrap: 'wrap' }}>
              <View style={{ display: 'flex', alignItems: 'center', gap: '6rpx', flexWrap: 'wrap' }}>
                {[
                  { id: 'luck7', t: '跳7' },
                  { id: 'luck8', t: '跳8' },
                  { id: 'merge', t: '合' + (best ? best.target : 6) }
                ].map(function (m) {
                  const on = strikeMode === m.id;
                  return (
                    <View
                      key={m.id}
                      className={'v5-chip v5-chip-xs v5-press' + (on ? ' on' : '')}
                      onClick={function () {
                        setStrikeMode(m.id);
                        setViewLvl(m.id === 'luck7' ? 7 : m.id === 'luck8' ? 8 : (best ? best.target : 6));
                      }}
                    >
                      <Text className='v5-unskew'>{m.t}</Text>
                    </View>
                  );
                })}
              </View>
              <View className='v5-btn v5-btn-sm v5-btn-soft v5-press' onClick={strikeStone}>
                <Text className='v5-unskew-lg'>试手气</Text>
              </View>
            </View>
          </View>
        </View>

        {lastLog ? (
          <View
            style={{
              marginTop: '18rpx',
              padding: '14rpx 20rpx',
              borderRadius: '20rpx',
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '24rpx',
              fontWeight: 800,
              background: 'var(--hero-kpi-bg)',
              border: 'var(--hero-kpi-border)',
              color: lastLog.win ? 'var(--ok-ink)' : 'var(--danger-ink)'
            }}
          >
            <Text>{lastLog.text}</Text>
            <Text className='v5-num'>累计 {sessionProfit >= 0 ? '+' : ''}{fmtInt(sessionProfit)}金</Text>
          </View>
        ) : null}
      </View>

      {/* 本服 1-8 级五行石行情 */}
      <View className='v5-sec-h' style={{ marginTop: '8rpx' }}>
        <Text className='v5-sec-t'>本服 1–8 级五行石行情</Text>
      </View>

      <View className='v5-stone-grid'>
        {STONE_LEVELS.map(function (l) {
          const p = stonePrice(state, state.serverId, l.level);
          const info = stoneLevelInfo(l.level);
          const on = viewLvl === l.level;
          return (
            <View
              key={l.level}
              className={'v5-stone-tile v5-press' + (on ? ' on' : '')}
              onClick={function () { onTileClick(l.level); }}
            >
              <View className='v5-gem-hex v5-num' style={{ background: info.color }}>{l.level}</View>
              <Text style={{ fontSize: '24rpx', color: 'var(--ink-2)', fontWeight: 700 }}>{l.level} 级</Text>
              <Text className='v5-num' style={{ fontSize: '24rpx', fontWeight: 900, color: p.missing ? 'var(--danger-ink)' : p.user ? 'var(--primary-ink)' : 'var(--ink)' }}>
                {p.missing ? '缺价' : (p.v >= 1000 ? fmtInt(p.v) : fmt(p.v, 2))}
              </Text>
            </View>
          );
        })}
      </View>

      {/* 7/8 级跳级精炼盈亏模拟 */}
      <View className='v5-sec-h'>
        <Text className='v5-sec-t'>7 / 8 级跳级精炼盈亏线</Text>
      </View>
      <View className='v5-card-featured'>
        <View>
          <View style={{ display: 'flex', justifyContent: 'space-between', fontSize: '25rpx', fontWeight: 800 }}>
            <Text onClick={function () { if (summary.be7) openFormula(summary.be7.recipe.id); }}>
              跳级七级（保本 {be7p == null ? '—' : fmtPct(be7p, 1)}）
            </Text>
            <Text className={'v5-num ' + (ev7 >= 0 ? 'v5-pos' : 'v5-neg')}>
              {simRate7}% → {ev7 >= 0 ? '+' : ''}{fmtInt(ev7)} 金
            </Text>
          </View>
          <View className='v5-caliper-bar'>
            <View className='v5-caliper-track'>
              {ev7 >= 0 ? (
                <View>
                  <View className='v5-caliper-base' style={{ width: be7Pos + '%' }} />
                  <View className='v5-caliper-ok' style={{ left: be7Pos + '%', width: Math.max(2, sim7Pos - be7Pos) + '%' }} />
                </View>
              ) : (
                <View className='v5-caliper-warn' style={{ left: 0, width: sim7Pos + '%' }} />
              )}
              <View className='v5-caliper-threshold' style={{ left: be7Pos + '%' }} />
            </View>
            <View className='v5-caliper-pin' style={{ left: sim7Pos + '%' }}>
              <View className='v5-caliper-pin-stem' />
              <View className='v5-caliper-pin-head' />
            </View>
          </View>
          <Slider
            min={10}
            max={80}
            value={simRate7}
            activeColor={meta.primary}
            backgroundColor={sliderTrackBg}
            blockSize={18}
            onChanging={function (e) { setDragRate7(Number(e.detail.value)); }}
            onChange={function (e) {
              const v = Number(e.detail.value);
              setDragRate7(null);
              actions.setStoneChance('jack_7', 7, v / 100);
            }}
          />
        </View>

        <View style={{ marginTop: '14rpx' }}>
          <View style={{ display: 'flex', justifyContent: 'space-between', fontSize: '25rpx', fontWeight: 800 }}>
            <Text onClick={function () { if (summary.be8) openFormula(summary.be8.recipe.id); }}>
              跳级八级（保本 {be8p == null ? '—' : fmtPct(be8p, 1)}）
            </Text>
            <Text className={'v5-num ' + (ev8 >= 0 ? 'v5-pos' : 'v5-neg')}>
              {simRate8}% → {ev8 >= 0 ? '+' : ''}{fmtInt(ev8)} 金
            </Text>
          </View>
          <View className='v5-caliper-bar'>
            <View className='v5-caliper-track'>
              {ev8 >= 0 ? (
                <View>
                  <View className='v5-caliper-base' style={{ width: be8Pos + '%' }} />
                  <View className='v5-caliper-ok' style={{ left: be8Pos + '%', width: Math.max(2, sim8Pos - be8Pos) + '%' }} />
                </View>
              ) : (
                <View className='v5-caliper-warn' style={{ left: 0, width: sim8Pos + '%' }} />
              )}
              <View className='v5-caliper-threshold' style={{ left: be8Pos + '%' }} />
            </View>
            <View className='v5-caliper-pin' style={{ left: sim8Pos + '%' }}>
              <View className='v5-caliper-pin-stem' />
              <View className='v5-caliper-pin-head' />
            </View>
          </View>
          <Slider
            min={10}
            max={80}
            value={simRate8}
            activeColor={meta.primary}
            backgroundColor={sliderTrackBg}
            blockSize={18}
            onChanging={function (e) { setDragRate8(Number(e.detail.value)); }}
            onChange={function (e) {
              const v = Number(e.detail.value);
              setDragRate8(null);
              actions.setStoneChance('jack_8', 8, v / 100);
            }}
          />
        </View>

        {summary.jackpots && summary.jackpots.length ? (
          <View style={{ marginTop: '14rpx', paddingTop: '14rpx', borderTop: '2rpx dashed var(--line)' }}>
            <Text style={{ display: 'block', fontSize: '24rpx', fontWeight: 900, color: 'var(--ink-2)', marginBottom: '8rpx' }}>
              全部冲七 / 冲八跳级方案同屏对比（点进改公式或设爆率）
            </Text>
            {summary.jackpots.map(function (j) {
              const liveEv = j.recipe.id === 'jack_7'
                ? ev7
                : j.recipe.id === 'jack_8'
                  ? ev8
                  : (j.targetChance > 0 ? j.profitPerAttempt : null);
              const beText = j.breakEven && j.breakEven.valid ? ('保本 ' + fmtPct(j.breakEven.p, 1)) : '无法保本';
              return (
                <View
                  key={j.key || j.recipe.id}
                  className='v5-row v5-press'
                  style={{ padding: '12rpx 0' }}
                  onClick={function () { openFormula(j.recipe.id); }}
                >
                  <View className='v5-gem-hex v5-num' style={{ background: stoneLevelInfo(j.target).color, flexShrink: 0 }}>{j.target}</View>
                  <View className='v5-row-main'>
                    <Text className='v5-row-nm'>{j.recipe.name}</Text>
                    <Text className='v5-row-ds'>单次耗 {fmtInt(j.cost)} 金 · {beText}</Text>
                  </View>
                  <View style={{ textAlign: 'right', flexShrink: 0 }}>
                    {liveEv != null ? (
                      <Text className={'v5-num ' + (liveEv >= 0 ? 'v5-pos' : 'v5-neg')} style={{ display: 'block', fontSize: '25rpx', fontWeight: 900 }}>
                        {fmtSigned(liveEv, 0)} 金
                      </Text>
                    ) : (
                      <Text style={{ display: 'block', fontSize: '24rpx', fontWeight: 800, color: 'var(--primary-ink)' }}>设爆率 ›</Text>
                    )}
                    <Text className='v2-tiny v5-num'>
                      {j.recipe.id === 'jack_7'
                        ? ('按 ' + simRate7 + '%')
                        : j.recipe.id === 'jack_8'
                          ? ('按 ' + simRate8 + '%')
                          : (j.targetChance > 0 ? ('按 ' + fmtPct(j.targetChance, 0)) : '未设概率')}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
        ) : null}
      </View>

      {/* 合成路线 */}
      <View className='v5-sec-h'>
        <Text className='v5-sec-t'>合成路线</Text>
      </View>
      <Seg
        value={mode}
        options={[
          { value: 'profit', label: '最赚精力' },
          { value: 'fast', label: '快速合成' },
          { value: 'gold', label: '最低金币' },
          { value: 'jackpot', label: '跳级精炼' }
        ]}
        onChange={setMode}
      />
      <View className='v5-card' style={{ marginTop: '14rpx', padding: '8rpx 22rpx' }}>
        {levels.map(function (r) {
          const info = stoneLevelInfo(r.target);
          const hasRate = Number.isFinite(r.costPerTarget) && r.targetChance > 0;
          const title = mode === 'jackpot' ? (r.recipe.name || (r.method + ' · ' + r.target + ' 级')) : (r.method + ' · ' + r.target + ' 级');
          const desc = hasRate
            ? ('成本 ' + fmt(r.costPerTarget, 2) + ' 金 · ' + fmtInt(r.energyPerTarget) + ' 精力' + (r.target >= 7 ? (' · 爆率 ' + fmtPct(r.targetChance, 0)) : ''))
            : ('单次投入 ' + fmt(r.cost, 2) + ' 金 · 保本 ' + (r.breakEven && r.breakEven.valid ? fmtPct(r.breakEven.p, 1) : '—'));
          const hasMetric = hasRate && r.perEnergyTarget != null && Number.isFinite(r.perEnergyTarget);
          return (
            <View className='v5-row v5-press' key={r.key || r.recipe.id} onClick={function () { openFormula(r.recipe.id); }}>
              <View className='v5-gem-hex v5-num' style={{ background: info.color, flexShrink: 0 }}>{r.target}</View>
              <View className='v5-row-main'>
                <Text className='v5-row-nm'>{title}</Text>
                <Text className='v5-row-ds'>{desc}</Text>
              </View>
              <View style={{ display: 'flex', alignItems: 'center', gap: '8rpx', flexShrink: 0 }}>
                <Text className={'v5-num ' + (!hasMetric ? '' : (r.perEnergyTarget >= 0 ? 'v5-pos' : 'v5-neg'))} style={{ fontSize: hasMetric ? '28rpx' : '24rpx', fontWeight: 900, color: hasMetric ? undefined : 'var(--ink-3)' }}>
                  {hasMetric ? fmt(r.perEnergyTarget, 2) : '设概率'}
                </Text>
                <Text style={{ fontSize: '28rpx', fontWeight: 900, color: 'var(--primary-ink)' }}>›</Text>
              </View>
            </View>
          );
        })}
      </View>
      {!levels.length ? <Empty title='暂无合成方案' desc='需 1–6 级价格。' /> : null}

      {/* 7 / 8 级装备精炼剥离确定性对照表 */}
      <View className='v5-sec-h'>
        <Text className='v5-sec-t'>7 / 8 级装备精炼剥离对照表</Text>
      </View>
      <View className='v5-card' style={{ padding: '10rpx 22rpx 16rpx' }}>
        {(summary.extractions || []).map(function (row) {
          const info = stoneLevelInfo(row.target);
          const pos = !row.missing && row.unitProfit >= 0;
          return (
            <View className='v5-row' key={row.id}>
              <View className='v5-gem-hex v5-num' style={{ background: info.color, flexShrink: 0 }}>{row.target}</View>
              <View className='v5-row-main'>
                <Text className='v5-row-nm'>{row.name}</Text>
                <Text className='v5-row-ds'>{row.formula}</Text>
                <Text className='v2-tiny v5-num'>
                  单颗成本 {fmtInt(row.unitCost)} 金 · 税后卖 {fmtInt(row.targetNet)} 金 · 自用比直买{row.saveVsBuy >= 0 ? '省 ' : '贵 '}{fmtInt(Math.abs(row.saveVsBuy))} 金
                </Text>
              </View>
              <View style={{ textAlign: 'right', flexShrink: 0 }}>
                <Text className={'v5-num ' + (row.missing ? '' : (pos ? 'v5-pos' : 'v5-neg'))} style={{ display: 'block', fontSize: '26rpx', fontWeight: 900 }}>
                  {row.missing ? '缺价' : (fmtSigned(row.unitProfit, 0) + ' 金/颗')}
                </Text>
                {!row.missing ? (
                  <Text className='v2-tiny v5-num'>
                    整件 {fmtSigned(row.totalProfit, 0)} 金
                  </Text>
                ) : null}
              </View>
            </View>
          );
        })}
        <Text className='v2-tiny' style={{ display: 'block', marginTop: '10rpx', lineHeight: 1.45 }}>
          装备精炼后剥离为 100% 确定产出（不看脸）；按本服 6/7/8 级行情与扣税后售价核算，负值表示直接拍卖行买成品更划算。
        </Text>
      </View>

      <DataNote extra={'五行石公式全可编辑 · 售价扣 ' + fmtPct(tax, 0) + ' 交易税'} />

      <PriceKeypadSheet
        open={!!kpTarget}
        target={kpTarget}
        onClose={function () { setKpTarget(null); }}
      />
      <BasketBar />
    </View>
  );
}

export default withTheme(Stones);
