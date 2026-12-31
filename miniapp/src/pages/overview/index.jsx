import withTheme from '../../components/withTheme';
import { useEffect, useMemo, useState } from 'react';
import { View, Text, Image, Slider, ScrollView } from '@tarojs/components';
import Taro, { useDidShow, useDidHide } from '@tarojs/taro';
import StageHeader from '../../components/StageHeader';
import QixiuStickerMascot from '../../components/QixiuStickerMascot';
import BasketBar from '../../components/BasketBar';
import PosterSheet from '../../components/PosterSheet';
import Sheet from '../../components/Sheet';
import Seg from '../../components/Seg';
import Toggle from '../../components/Toggle';
import DataNote from '../../components/DataNote';
import ShareButton from '../../components/ShareButton';
import { syncRemotePrices } from '../../shared/remotePrices';
import { isCloudConfigured } from '../../shared/cloudConfig';
import { useStore, getState } from '../../store';
import { statsOf, isMarketFresh, findServer } from '../../shared/engine';
import { CRIT_TIERS, buildEnergyComparison, buildSkillPortfolioBasket } from '../../shared/energyCompare';
import { getTrendData, loadTrendData, subscribeTrends } from '../../shared/trends';
import { getMarketCatalog, ensureMarketCatalog, subscribeMarketCatalog } from '../../shared/marketCatalog';
import { buildWatchlist, favKeyOf, isFavorited, fmtCompact } from '../../shared/watchlist';
import { fmt, fmtInt, fmtPct, fmtSigned } from '../../shared/format';
import { vibrate } from '../../shared/haptics';
import { getTheme, getThemeMeta } from '../../shared/theme';
import { getIconUri, getStarIconUri } from '../../shared/icons';
import { getStickerTitleSvgUri } from '../../shared/stickerArt';
import { usePageShare, buildPath } from '../../shared/share';
import { safeSwitchTab } from '../../shared/scene';

const IS_WEAPP = process.env.TARO_ENV === 'weapp' || process.env.TARO_ENV === 'h5';
const BUDGET_PRESETS = [
  { v: 1000, label: '1000 精' },
  { v: 3000, label: '3000 单号' },
  { v: 6000, label: '6000 双号' }
];
const CUSTOM_CRITS = [0, 5, 10, 15, 20, 25, 30, 40, 50, 60];

function Overview() {
  const [state, actions] = useStore();
  const budget = Math.max(100, Number(state.settings && state.settings.energyBudget) || 3000);
  const [expandedId, setExpandedId] = useState('');
  const [showZijiang, setShowZijiang] = useState(false);
  const [showAvoided, setShowAvoided] = useState(false);
  const [showCritSheet, setShowCritSheet] = useState(false);
  const [showPoster, setShowPoster] = useState(false);
  const [mascotPaused, setMascotPaused] = useState(false);
  const [mascotRefresh, setMascotRefresh] = useState(0);
  const [trendData, setTrendData] = useState(getTrendData);
  const [marketCat, setMarketCat] = useState(getMarketCatalog);

  const theme = getTheme(state);
  const meta = getThemeMeta(theme);
  const isStickerTheme = theme === 'peach' || theme === 'sticker';
  const isClassicTheme = Boolean(meta.isClassic);
  const hapticsOn = state.settings && state.settings.haptics !== false;
  const favKeys = Object.keys((state && state.favorites) || {});
  const favCount = favKeys.length;
  const hasDirFav = favKeys.some(function (k) { return k.indexOf('dir:') === 0; });

  const critRate = Number.isFinite(Number(state.settings && state.settings.critRate))
    ? Number(state.settings.critRate)
    : 0.1;
  const critPct = Math.round(critRate * 100);
  const realizableMode = !(state.settings && state.settings.realizableMode === false);
  const smartAvoidance = !(state.settings && state.settings.smartAvoidance === false);

  const shareIcon = useMemo(function () { return getIconUri('share', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);
  const refreshIcon = useMemo(function () { return getIconUri('refresh', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);
  const slidersIcon = useMemo(function () { return getIconUri('sliders', meta.primaryInk, meta.iconStroke); }, [meta.primaryInk, meta.iconStroke]);
  const toolSlidersIcon = useMemo(function () { return getIconUri('sliders', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);
  const toolTrendIcon = useMemo(function () { return getIconUri('trend', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);
  const toolServerIcon = useMemo(function () { return getIconUri('tabPrice', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);
  const toolFireIcon = useMemo(function () { return getIconUri('fire', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);
  const starIcon = useMemo(function () { return getStarIconUri(true, meta.star, meta.lineStrong, 2); }, [meta.star, meta.lineStrong]);
  const stickerTitleUri = useMemo(function () {
    return isStickerTheme ? getStickerTitleSvgUri(theme, '精力做什么', '收益对比') : '';
  }, [isStickerTheme, theme]);

  useEffect(function () {
    if (!favCount) return function () {};
    const unsub = subscribeTrends(function (d) { setTrendData(d); });
    loadTrendData(false).then(function () { setTrendData(getTrendData()); });
    return unsub;
  }, [favCount > 0]);

  useEffect(function () {
    if (!hasDirFav) return function () {};
    const unsub = subscribeMarketCatalog(function (c) { setMarketCat(c); });
    ensureMarketCatalog().then(function (c) { setMarketCat(c); });
    return unsub;
  }, [hasDirFav]);

  useDidShow(function () {
    setMascotPaused(false);
    if (!isCloudConfigured()) return;
    const t = setTimeout(function () {
      syncRemotePrices(actions, false, getState());
    }, 350);
    return function () { clearTimeout(t); };
  });

  useDidHide(function () {
    setMascotPaused(true);
  });

  const watchlist = useMemo(function () {
    if (!favCount) return { items: [], summary: { total: 0, hitCount: 0 } };
    return buildWatchlist(state, trendData, meta, { withSpark: false });
  }, [
    state.serverId, state.favorites, state.prices, state.fixedPrices, state.stonePrices,
    state.marketPrices, state.stoneMarketPrices, state.marketMeta, state.items,
    trendData, marketCat, favCount, meta.up, meta.down, meta.primaryInk
  ]);

  const stats = useMemo(function () {
    return statsOf(state, state.serverId);
  }, [state.items, state.serverId, state.prices, state.fixedPrices, state.marketPrices, state.marketMeta]);
  const server = findServer(state, state.serverId) || { name: '梦江南' };
  const marketFresh = isMarketFresh(state);
  const sourceText = marketFresh ? '云端报价' : (stats.quote ? '本服报价' : '示例价');

  const cmp = useMemo(function () {
    return buildEnergyComparison(state, {
      budget: budget,
      critRate: critRate,
      realizableMode: realizableMode,
      smartAvoidance: smartAvoidance
    });
  }, [
    state.serverId, state.settings, state.items, state.recipes, state.prices, state.fixedPrices,
    state.marketPrices, state.stonePrices, state.stoneMarketPrices, state.stoneChances,
    state.stoneRecipeEdits, state.stoneCustomRecipes, state.marketMeta,
    budget, critRate, realizableMode, smartAvoidance
  ]);

  const topPath = cmp.paths[0] || null;
  const maxAbsProfit = useMemo(function () {
    const posMax = Math.max.apply(null, cmp.paths.map(function (p) { return Math.max(0, p.profit); }).concat([1000]));
    return posMax;
  }, [cmp.paths]);
  const paodingProfit = cmp.paodingAnchor ? cmp.paodingAnchor.profit : 0;
  const anchorLeftPct = Math.min(92, Math.max(6, Math.round((Math.max(0, paodingProfit) / maxAbsProfit) * 100)));

  function selectCrit(rate) {
    vibrate('light', hapticsOn);
    actions.setCritRate(rate);
  }

  function selectBudget(b) {
    vibrate('light', hapticsOn);
    actions.setSetting('energyBudget', b);
  }

  function toggleRealizable() {
    vibrate('light', hapticsOn);
    const next = actions.setRealizableMode(!realizableMode);
    Taro.showToast({ title: next ? '已切实战到手（扣48h压价）' : '已切账面挂牌（仅扣5%税）', icon: 'none' });
  }

  function toggleSmartAvoid() {
    vibrate('light', hapticsOn);
    const next = actions.setSmartAvoidance(!smartAvoidance);
    Taro.showToast({ title: next ? '已开启智能避坑' : '已切固定全篮子对照', icon: 'none' });
  }

  function refreshAll() {
    vibrate('light', hapticsOn);
    setMascotRefresh(function (n) { return n + 1; });
    if (isCloudConfigured()) {
      syncRemotePrices(actions, true, getState()).then(function (res) {
        if (res && res.ok) Taro.showToast({ title: '云端行情已同步', icon: 'none' });
      });
    } else {
      Taro.showToast({ title: '已刷新当前收益对比', icon: 'none' });
    }
  }

  function addRecipeBasket(recipe) {
    vibrate('medium', hapticsOn);
    actions.addBasket(recipe.id, 1);
    Taro.showToast({ title: '已加入备料单 +1 次', icon: 'none' });
  }

  function applySkillPortfolio(entry) {
    const map = buildSkillPortfolioBasket(entry, budget);
    const keys = Object.keys(map);
    if (!keys.length) {
      Taro.showToast({ title: '当前无可配入的高流配方', icon: 'none' });
      return;
    }
    vibrate('medium', hapticsOn);
    actions.replaceBasket(map);
    Taro.showToast({ title: '已按分仓加入 ' + keys.length + ' 款配方', icon: 'none' });
  }

  function toggleStarItem(itemId, name) {
    vibrate('light', hapticsOn);
    const added = actions.toggleFavorite(favKeyOf('item', itemId));
    Taro.showToast({ title: added ? ('已关注「' + name + '」') : '已取消收藏关注', icon: 'none' });
  }

  function openSkillWorkshop(skillId) {
    vibrate('light', hapticsOn);
    try { Taro.setStorageSync('activeSkill', skillId); } catch (e) {}
    safeSwitchTab('/pages/skills/index');
  }

  function openRecipe(id) { Taro.navigateTo({ url: '/pages/recipe/index?id=' + id }); }
  function openAnalysis() { Taro.navigateTo({ url: '/analytics/pages/analysis/index' }); }
  function openPage(url) { Taro.navigateTo({ url: url }); }
  function openWatchlistPage(key) {
    vibrate('light', hapticsOn);
    actions.openWatchlist(key || '');
    safeSwitchTab('/pages/prices/index');
  }

  usePageShare(function () {
    const title = topPath
      ? '【' + server.name + '】' + fmtInt(budget) + '精力收益榜首「' + topPath.name + '」' + fmtSigned(topPath.profit, 0) + '金（' + critPct + '%暴击 · ' + (realizableMode ? '扣48h压价' : '账面') + '）'
      : '【' + server.name + '】精力做什么 · 生活技艺精力收益对比';
    return {
      title: title,
      path: buildPath('/pages/overview/index', { server: state.serverId })
    };
  });

  const isPresetCrit = CRIT_TIERS.some(function (t) { return Math.round(t.value * 100) === critPct; });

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
            <View className='v5-nav-icon v5-press' onClick={refreshAll}>
              <View className='v5-unskew'>
                <Image className='v5-ico' src={refreshIcon} mode='aspectFit' />
              </View>
            </View>
          </View>
        }
      />

      {/* 1. 焦点报头（国风主题用天工开物铭牌；轻绘本/漫画/甜心保留七秀看板娘） */}
      <View className='v5-hero'>
        {isClassicTheme ? (
          <View className='v5-classic-hero'>
            <View style={{ flex: 1, minWidth: 0 }}>
              <View className='v5-classic-kicker'>
                <View className='v5-classic-kicker-dot' />
                <Text>天工开物 · 苍生铸世</Text>
              </View>
              <Text className='v5-classic-title'>精力做什么 · 收益对比</Text>
              <Text className='v5-classic-sub'>
                {sourceText} · 扣 {fmtPct(state.settings.taxRate, 0)} 税{realizableMode ? ' · 实战扣压价' : ' · 账面挂牌'}
              </Text>
            </View>
            <View
              className='v5-classic-seal v5-press'
              onClick={function () { vibrate('light', hapticsOn); setShowCritSheet(true); }}
            >
              <Text className='v5-classic-seal-lbl'>当前暴击</Text>
              <Text className='v5-classic-seal-val v5-num'>{critPct}%</Text>
            </View>
          </View>
        ) : (
          <View className='v5-hero-row'>
            {isStickerTheme ? (
              <View style={{ flex: 1, minWidth: 0 }}>
                <Image className='v5-sticker-title' src={stickerTitleUri} mode='aspectFit' />
                <Text style={{ display: 'block', fontSize: '24rpx', fontWeight: 800, color: 'var(--ink-2)', marginTop: '4rpx' }}>
                  {sourceText} · 扣 {fmtPct(state.settings.taxRate, 0)} 税{realizableMode ? ' · 实战扣压价' : ' · 账面挂牌'}
                </Text>
              </View>
            ) : (
              <View style={{ flex: 1, minWidth: 0, paddingRight: '10rpx' }}>
                <View className='v5-brand-tag'>
                  <Text className='v5-unskew'>精力做什么 · 收益对比</Text>
                </View>
                <Text style={{ display: 'block', fontSize: '24rpx', fontWeight: 800, marginTop: '12rpx', opacity: 0.92 }}>
                  {sourceText} · 扣 {fmtPct(state.settings.taxRate, 0)} 税{realizableMode ? ' · 实战扣压价' : ' · 账面挂牌'}
                </Text>
              </View>
            )}
            <QixiuStickerMascot
              variant={theme}
              size='compact'
              mood='cheer'
              bubbleTextOverride={critPct + '%暴击!'}
              paused={mascotPaused}
              refreshTrigger={mascotRefresh}
              hapticsOn={hapticsOn}
            />
          </View>
        )}

        {/* 暴击快控台：1 行单选暴击 + 1 个预算与口径抽屉入口 */}
        <View className='v5-card' style={{ marginTop: '16rpx', marginBottom: 0, padding: '18rpx 18rpx 16rpx' }}>
          <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10rpx', marginBottom: '12rpx' }}>
            <Text style={{ fontSize: '25rpx', fontWeight: 900 }}>制造暴击</Text>
            <View
              className='v5-act-pill v5-press'
              onClick={function () { vibrate('light', hapticsOn); setShowCritSheet(true); }}
            >
              <View className='v5-unskew'>
                <Image className='v5-ico-sm' src={slidersIcon} mode='aspectFit' />
                <Text>{fmtInt(budget)}精 · {realizableMode ? '实战' : '账面'}{!isPresetCrit ? ' · ' + critPct + '%' : ''} ▾</Text>
              </View>
            </View>
          </View>

          <View style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10rpx' }}>
            {CRIT_TIERS.map(function (t) {
              const on = Math.round(t.value * 100) === critPct;
              return (
                <View
                  key={t.short}
                  className={'v5-chip v5-press' + (on ? ' on' : '')}
                  style={{ minHeight: '62rpx', padding: '0 6rpx' }}
                  onClick={function () { selectCrit(t.value); }}
                >
                  <Text className='v5-unskew'>{t.label}</Text>
                </View>
              );
            })}
          </View>
        </View>
      </View>

      {/* 1.5. 首页「★ 我的收藏关注」横滑快览条（有收藏时展示，无收藏自动隐藏零打扰） */}
      {watchlist.items.length > 0 ? (
        <View className='v5-card' style={{ padding: '20rpx 22rpx 18rpx' }}>
          <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14rpx' }}>
            <View style={{ display: 'flex', alignItems: 'center', gap: '8rpx' }}>
              <Image className='v5-ico-sm' src={starIcon} mode='aspectFit' />
              <Text style={{ fontSize: '26rpx', fontWeight: 900 }}>我的收藏关注</Text>
              {watchlist.summary.hitCount > 0 ? (
                <Text className='v5-pill pos'><Text className='v5-unskew'>{watchlist.summary.hitCount} 项好价</Text></Text>
              ) : null}
            </View>
            <Text className='v5-sec-s' onClick={function () { openWatchlistPage(''); }}>全部 {watchlist.summary.total} 项 ›</Text>
          </View>
          <ScrollView scrollX className='v5-wl-strip' showScrollbar={false}>
            {watchlist.items.slice(0, 8).map(function (it) {
              const p = it.price;
              const tone = it.alert ? (it.alert.type === 'low' ? ' low' : ' high') : '';
              return (
                <View
                  key={it.key}
                  className={'v5-wl-mini v5-press' + tone}
                  onClick={function () { openWatchlistPage(it.key); }}
                >
                  <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6rpx' }}>
                    <Text style={{ fontSize: '24rpx', fontWeight: 900, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>{it.name}</Text>
                    {it.alert ? (
                      <Text style={{ fontSize: '24rpx', fontWeight: 900, color: it.alert.type === 'low' ? 'var(--ok-ink)' : 'var(--warn-ink)', flexShrink: 0 }}>
                        {it.alert.short}
                      </Text>
                    ) : null}
                  </View>
                  <Text className='v5-num' style={{ display: 'block', fontSize: '28rpx', fontWeight: 900, marginTop: '6rpx' }}>
                    {p.missing ? '缺价' : fmtCompact(p.v) + '金'}
                  </Text>
                  <Text
                    className='v5-num'
                    style={{
                      display: 'block',
                      fontSize: '24rpx',
                      fontWeight: 800,
                      marginTop: '4rpx',
                      color: it.change24Pct == null ? 'var(--ink-3)' : it.change24Pct > 0.05 ? 'var(--danger-ink)' : it.change24Pct < -0.05 ? 'var(--ok-ink)' : 'var(--ink-3)'
                    }}
                  >
                    {it.change24Pct != null
                      ? ('24h ' + (it.change24Pct > 0.05 ? '↑' : it.change24Pct < -0.05 ? '↓' : '') + fmt(Math.abs(it.change24Pct), 1) + '%')
                      : it.source.text}
                  </Text>
                </View>
              );
            })}
          </ScrollView>
        </View>
      ) : null}

      {/* 2. 核心主卡：8 路精力真实收益对比榜（点行原地手风琴展开 70/30 分仓详卡） */}
      <View className='v5-card-featured' style={{ padding: '22rpx 22rpx 16rpx' }}>
        <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8rpx', gap: '10rpx' }}>
          <Text style={{ fontSize: '28rpx', fontWeight: 900 }}>
            8 路精力收益 <Text style={{ color: 'var(--primary-ink)' }}>· {fmtInt(budget)}精</Text>
          </Text>
          <View style={{ display: 'flex', alignItems: 'center', gap: '10rpx', flexShrink: 0 }}>
            <Text style={{ fontSize: '24rpx', fontWeight: 800, color: 'var(--danger-ink)' }}>┆ 庖丁线</Text>
            <View
              className='v5-act-pill v5-press'
              onClick={function () { vibrate('light', hapticsOn); setShowPoster(true); }}
            >
              <Text className='v5-unskew'>生成战报</Text>
            </View>
          </View>
        </View>

        {cmp.paths.map(function (item, idx) {
          const isOpen = expandedId === item.id;
          const isNeg = item.profit < 0;
          const barW = Math.min(100, Math.max(6, Math.round((Math.abs(item.profit) / maxAbsProfit) * 100)));
          const fillCls = isNeg
            ? 'v5-ec-fill-neg'
            : idx === 0
              ? 'v5-ec-fill-top'
              : item.kind === 'craft'
                ? 'v5-ec-fill-craft'
                : item.kind === 'gather'
                  ? 'v5-ec-fill-gather'
                  : 'v5-ec-fill-stone';
          const valColor = isNeg ? 'var(--danger-ink)' : (idx === 0 ? 'var(--ok-ink)' : 'var(--ink)');

          return (
            <View key={item.id} className={'v5-ec-row' + (idx === cmp.paths.length - 1 ? ' v5-ec-row-last' : '')}>
              <View
                className='v5-ec-head v5-press'
                onClick={function () {
                  vibrate('light', hapticsOn);
                  setShowAvoided(false);
                  setExpandedId(isOpen ? '' : item.id);
                }}
              >
                <View className={'v5-candy ' + item.candyCls} style={{ width: '54rpx', height: '54rpx', fontSize: '25rpx' }}>
                  <Text className='v5-unskew'>{item.ch}</Text>
                </View>

                <View className='v5-ec-mid'>
                  <View className='v5-ec-title-line'>
                    <Text className='v5-ec-name'>{item.name}</Text>
                    <Text className='v5-ec-sub'>{item.sub}</Text>
                  </View>
                  <View className={'v5-ec-track' + (isNeg ? ' v5-ec-track-neg' : '')}>
                    <View className={'v5-ec-fill ' + fillCls} style={{ width: barW + '%' }} />
                    {paodingProfit > 0 ? <View className='v5-ec-anchor' style={{ left: anchorLeftPct + '%' }} /> : null}
                  </View>
                </View>

                <View className='v5-ec-val-col'>
                  <Text className='v5-ec-profit v5-num' style={{ color: valColor }}>
                    {fmtSigned(item.profit, 0)}金
                  </Text>
                  <Text className='v5-ec-pere v5-num'>
                    {fmt(item.perEnergy, 2)}/精 {isOpen ? '▴' : '▾'}
                  </Text>
                </View>
              </View>

              {/* 展开详情：制造技艺 70/30 快主分仓卡 */}
              {isOpen && item.kind === 'craft' ? (
                <View className='v5-ec-detail'>
                  <View className='v5-ec-kpi3'>
                    <View className='v5-ec-kpi-box'>
                      <Text style={{ display: 'block', fontSize: '24rpx', color: 'var(--ink-3)', fontWeight: 700 }}>需本金</Text>
                      <Text className='v5-num' style={{ display: 'block', fontSize: '26rpx', fontWeight: 900, marginTop: '4rpx' }}>
                        {(item.capital / 10000).toFixed(2)}万金
                      </Text>
                    </View>
                    <View className='v5-ec-kpi-box' style={{ background: 'var(--star-bg)' }}>
                      <Text style={{ display: 'block', fontSize: '24rpx', color: 'var(--warn-ink)', fontWeight: 700 }}>回本/赢庖丁</Text>
                      <Text className='v5-num' style={{ display: 'block', fontSize: '25rpx', fontWeight: 900, color: 'var(--warn-ink)', marginTop: '4rpx' }}>
                        {item.breakEvenCrit != null ? item.breakEvenCrit + '%' : '—'} / {item.beatGatherCrit != null ? item.beatGatherCrit + '%' : '—'}
                      </Text>
                    </View>
                    <View className='v5-ec-kpi-box' style={{ background: 'var(--mint-bg)' }}>
                      <Text style={{ display: 'block', fontSize: '24rpx', color: 'var(--ok-ink)', fontWeight: 700 }}>暴击+5%</Text>
                      <Text className='v5-num' style={{ display: 'block', fontSize: '25rpx', fontWeight: 900, color: 'var(--ok-ink)', marginTop: '4rpx' }}>
                        +{fmtInt(item.deltaPer5Crit)}金
                      </Text>
                    </View>
                  </View>

                  {item.allNegativeAtTier ? (
                    <View className='v5-ec-alert'>
                      ⚠ 当前 {critPct}% 暴击下本艺高流篮子全员倒贴（低于回本线 {item.breakEvenCrit}%），建议提高专精或先做制药/采集。
                    </View>
                  ) : item.usedSmartAvoid && item.avoidedItems.length > 0 ? (
                    <View className='v5-ec-alert' onClick={function () { setShowAvoided(!showAvoided); }}>
                      ⚡ 已避坑 {item.avoidedItems.length} 款亏损品（多赚 +{fmtInt(item.smartGain)}金）{showAvoided ? ' ▴' : ' ▾'}
                      {showAvoided ? (
                        <View style={{ marginTop: '8rpx', fontWeight: 700, fontSize: '24rpx' }}>
                          {item.avoidedItems.map(function (av) {
                            const be = av.calc.breakEvenCrit != null ? Math.ceil(av.calc.breakEvenCrit * 100) + '%' : '—';
                            return '· ' + av.recipe.name + '（' + fmt(av.calc.perEnergy, 2) + '金/精，需≥' + be + '）';
                          }).join('\n')}
                        </View>
                      ) : null}
                    </View>
                  ) : null}

                  {/* 快销底仓池 */}
                  {item.tierA && item.tierA.length > 0 ? (
                    <View style={{ marginTop: '14rpx' }}>
                      <Text className='v5-pill pos'><Text className='v5-unskew'>快销底仓 · 占 {Math.round(item.wA * 100)}% 精力</Text></Text>
                      {item.tierA.slice(0, 3).map(function (r) {
                        const c = r.calc;
                        const circ = c.circ || {};
                        const inCnt = (state.basket && state.basket[r.recipe.id]) || 0;
                        const beTxt = c.breakEvenCrit != null ? Math.round(c.breakEvenCrit * 100) + '%' : '—';
                        return (
                          <View key={r.recipe.id} className='v5-ec-item-card'>
                            <View style={{ flex: 1, minWidth: 0 }} onClick={function () { openRecipe(r.recipe.id); }}>
                              <Text style={{ display: 'block', fontSize: '25rpx', fontWeight: 900 }}>{r.recipe.name}</Text>
                              <Text style={{ display: 'block', fontSize: '24rpx', color: 'var(--ink-3)', marginTop: '2rpx' }}>
                                买断 {circ.up14} 次 · 回本 {beTxt}
                              </Text>
                            </View>
                            <View style={{ textAlign: 'right', flexShrink: 0 }} onClick={function () { openRecipe(r.recipe.id); }}>
                              <Text className={'v5-num ' + (c.perEnergy >= 0 ? 'v5-pos' : 'v5-neg')} style={{ display: 'block', fontSize: '25rpx', fontWeight: 900 }}>
                                {fmtSigned(c.perEnergy, 2)}/精
                              </Text>
                            </View>
                            <View
                              className={'v5-add-mini v5-press' + (inCnt ? ' on' : '')}
                              onClick={function () { addRecipeBasket(r.recipe); }}
                            >
                              <Text className='v5-unskew'>{inCnt ? '×' + inCnt : '＋'}</Text>
                            </View>
                          </View>
                        );
                      })}
                    </View>
                  ) : null}

                  {/* 主力附魔池 */}
                  {item.tierB && item.tierB.length > 0 ? (
                    <View style={{ marginTop: '14rpx' }}>
                      <Text className='v5-pill info'><Text className='v5-unskew'>主力附魔 · 占 {Math.round(item.wB * 100)}% 精力</Text></Text>
                      {item.tierB.slice(0, 3).map(function (r) {
                        const c = r.calc;
                        const circ = c.circ || {};
                        const inCnt = (state.basket && state.basket[r.recipe.id]) || 0;
                        const beTxt = c.breakEvenCrit != null ? Math.round(c.breakEvenCrit * 100) + '%' : '—';
                        return (
                          <View key={r.recipe.id} className='v5-ec-item-card'>
                            <View style={{ flex: 1, minWidth: 0 }} onClick={function () { openRecipe(r.recipe.id); }}>
                              <Text style={{ display: 'block', fontSize: '25rpx', fontWeight: 900 }}>{r.recipe.name}</Text>
                              <Text style={{ display: 'block', fontSize: '24rpx', color: 'var(--ink-3)', marginTop: '2rpx' }}>
                                买断 {circ.up14} 次 · 回本 {beTxt}
                              </Text>
                            </View>
                            <View style={{ textAlign: 'right', flexShrink: 0 }} onClick={function () { openRecipe(r.recipe.id); }}>
                              <Text className={'v5-num ' + (c.perEnergy >= 0 ? 'v5-pos' : 'v5-neg')} style={{ display: 'block', fontSize: '25rpx', fontWeight: 900 }}>
                                {fmtSigned(c.perEnergy, 2)}/精
                              </Text>
                            </View>
                            <View
                              className={'v5-add-mini v5-press' + (inCnt ? ' on' : '')}
                              onClick={function () { addRecipeBasket(r.recipe); }}
                            >
                              <Text className='v5-unskew'>{inCnt ? '×' + inCnt : '＋'}</Text>
                            </View>
                          </View>
                        );
                      })}
                    </View>
                  ) : null}

                  {/* 本艺核心原料点星关注 */}
                  {item.hubMaterials && item.hubMaterials.length > 0 ? (
                    <View className='v5-ec-hub-wrap'>
                      <Text style={{ fontSize: '24rpx', fontWeight: 900, color: 'var(--warn-ink)' }}>
                        核心原料
                      </Text>
                      <View className='v5-ec-hub-row'>
                        {item.hubMaterials.map(function (m) {
                          const starred = isFavorited(state, favKeyOf('item', m.itemId));
                          return (
                            <View
                              key={m.itemId}
                              className={'v5-ec-hub-pill v5-press' + (starred ? ' on' : '')}
                              onClick={function () { toggleStarItem(m.itemId, m.name); }}
                            >
                              <View className='v5-unskew'>
                                <Text>{starred ? '★' : '☆'} {m.name}</Text>
                                <Text className='v5-num'>{fmt(m.price, 1)}金</Text>
                              </View>
                            </View>
                          );
                        })}
                      </View>
                    </View>
                  ) : null}

                  <View style={{ display: 'grid', gridTemplateColumns: '1.45fr 1fr', gap: '12rpx', marginTop: '14rpx' }}>
                    <View className='v5-btn v5-btn-sm v5-press' style={{ minHeight: '72rpx' }} onClick={function () { applySkillPortfolio(item); }}>
                      <Text className='v5-unskew-lg'>生成分仓备料单</Text>
                    </View>
                    <View className='v5-btn v5-btn-sm v5-btn-soft v5-press' style={{ minHeight: '72rpx' }} onClick={function () { openSkillWorkshop(item.id); }}>
                      <Text className='v5-unskew-lg'>{item.name}工坊 ›</Text>
                    </View>
                  </View>
                </View>
              ) : null}

              {/* 展开详情：采集 30 级实测拆解 */}
              {isOpen && item.kind === 'gather' ? (
                <View className='v5-ec-detail'>
                  <Text style={{ display: 'block', fontSize: '24rpx', fontWeight: 800, color: 'var(--ink-2)' }}>
                    30 级综合实测：{item.formulaDesc}
                  </Text>
                  <Text style={{ display: 'block', fontSize: '22rpx', color: 'var(--ink-3)', marginTop: '4rpx' }}>
                    注：综合实测仅计高价值主/伴生产出，工坊单点采集另含基础草矿与示例掉率。
                  </Text>
                  {(item.breakdown || []).map(function (b) {
                    const starred = isFavorited(state, favKeyOf('item', b.itemId));
                    return (
                      <View key={b.itemId} className='v5-ec-item-card'>
                        <View style={{ flex: 1, minWidth: 0 }}>
                          <Text style={{ display: 'block', fontSize: '25rpx', fontWeight: 900 }}>{b.name} ×{fmt(b.qty, 1)}</Text>
                          <Text style={{ display: 'block', fontSize: '24rpx', color: 'var(--ink-3)', marginTop: '2rpx' }}>
                            单价 {b.missing ? '缺价' : fmt(b.unitPrice, 2) + ' 金'}
                          </Text>
                        </View>
                        <Text className='v5-num v5-pos' style={{ fontSize: '26rpx', fontWeight: 900 }}>+{fmtInt(b.netGold)}金</Text>
                        <View
                          className={'v5-ec-hub-pill v5-press' + (starred ? ' on' : '')}
                          onClick={function () { toggleStarItem(b.itemId, b.name); }}
                        >
                          <Text className='v5-unskew'>{starred ? '★ 已关注' : '☆ 关注'}</Text>
                        </View>
                      </View>
                    );
                  })}
                  <View className='v5-btn v5-btn-sm v5-btn-soft v5-btn-block v5-press' style={{ marginTop: '14rpx', minHeight: '70rpx' }} onClick={function () { openSkillWorkshop(item.id); }}>
                    <Text className='v5-unskew-lg'>查看{item.name}全部采集点 ›</Text>
                  </View>
                </View>
              ) : null}

              {/* 展开详情：合五行石多路线保底锚 */}
              {isOpen && item.kind === 'stone' ? (
                <View className='v5-ec-detail'>
                  <Text style={{ display: 'block', fontSize: '24rpx', fontWeight: 800, color: 'var(--ink-2)' }}>
                    0 技艺门槛 · 按 {server.name} 时价折算 {fmtInt(budget)} 精力
                  </Text>
                  {(item.routes || []).map(function (rt) {
                    const neg = rt.profit < 0;
                    return (
                      <View key={rt.key} className='v5-ec-item-card'>
                        <View style={{ flex: 1, minWidth: 0 }}>
                          <Text style={{ display: 'block', fontSize: '25rpx', fontWeight: 900 }}>{rt.label}</Text>
                          <Text style={{ display: 'block', fontSize: '24rpx', color: 'var(--ink-3)', marginTop: '2rpx' }}>
                            本金 {fmtInt(rt.capital)} 金 · {rt.unitEnergy} 精/颗
                          </Text>
                        </View>
                        <View style={{ textAlign: 'right' }}>
                          <Text className={'v5-num ' + (neg ? 'v5-neg' : 'v5-pos')} style={{ display: 'block', fontSize: '26rpx', fontWeight: 900 }}>
                            {fmtSigned(rt.profit, 0)}金
                          </Text>
                          <Text className='v5-num' style={{ fontSize: '24rpx', color: 'var(--ink-3)' }}>{fmt(rt.perEnergy, 2)}/精</Text>
                        </View>
                      </View>
                    );
                  })}
                  {IS_WEAPP ? (
                    <View
                      className='v5-btn v5-btn-sm v5-btn-block v5-press'
                      style={{ marginTop: '14rpx', minHeight: '70rpx' }}
                      onClick={function () { safeSwitchTab('/pages/stones/index'); }}
                    >
                      <Text className='v5-unskew-lg'>进入五行石精炼测算 ›</Text>
                    </View>
                  ) : null}
                </View>
              ) : null}
            </View>
          );
        })}

        {/* 底部折叠参考：梓匠 · 家园快销 */}
        <View style={{ marginTop: '10rpx', paddingTop: '14rpx', borderTop: '2rpx dashed var(--line)' }}>
          <View
            className='v5-press'
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
            onClick={function () { vibrate('light', hapticsOn); setShowZijiang(!showZijiang); }}
          >
            <View>
              <Text style={{ fontSize: '25rpx', fontWeight: 800, color: 'var(--ink-2)' }}>梓匠 · 家园快销参考</Text>
              <Text style={{ display: 'block', fontSize: '24rpx', color: 'var(--ink-3)', marginTop: '2rpx' }}>
                家园快销件 {cmp.zijiangRef.count} 款
              </Text>
            </View>
            <Text className='v5-sec-s'>{showZijiang ? '收起 ▴' : '展开 ›'}</Text>
          </View>

          {showZijiang ? (
            <View className='v5-ec-detail' style={{ marginTop: '12rpx' }}>
              {cmp.zijiangRef.items.length > 0 ? cmp.zijiangRef.items.map(function (r) {
                const c = r.calc;
                const circ = c.circ || {};
                return (
                  <View key={r.recipe.id} className='v5-ec-item-card' onClick={function () { openRecipe(r.recipe.id); }}>
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text style={{ display: 'block', fontSize: '25rpx', fontWeight: 900 }}>{r.recipe.name}</Text>
                      <Text style={{ display: 'block', fontSize: '24rpx', color: 'var(--ink-3)', marginTop: '2rpx' }}>
                        买断 {circ.up14} 次 · 穿价 {circ.fill48}%
                      </Text>
                    </View>
                    <Text className={'v5-num ' + (c.perEnergy >= 0 ? 'v5-pos' : 'v5-neg')} style={{ fontSize: '25rpx', fontWeight: 900 }}>
                      {fmtSigned(c.perEnergy, 2)}/精 ›
                    </Text>
                  </View>
                );
              }) : (
                <Text style={{ fontSize: '24rpx', color: 'var(--ink-3)' }}>暂无满足高覆盖标准的梓匠快销件。</Text>
              )}
              <View className='v5-btn v5-btn-sm v5-btn-soft v5-btn-block v5-press' style={{ marginTop: '12rpx', minHeight: '68rpx' }} onClick={function () { openSkillWorkshop('zijiang'); }}>
                <Text className='v5-unskew-lg'>进入梓匠工坊 ›</Text>
              </View>
            </View>
          ) : null}
        </View>
      </View>

      {/* 3. 本服多暴击档位速查表（0% / 10%★ / 25% / 50%） */}
      <View className='v5-card' style={{ padding: '20rpx 20rpx 16rpx' }}>
        <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10rpx' }}>
          <Text style={{ fontSize: '26rpx', fontWeight: 900 }}>
            多暴击档位速查（{fmtInt(budget)}精）
          </Text>
        </View>

        <View className='v5-matrix-row head'>
          <Text>档位</Text>
          <Text style={{ textAlign: 'right' }}>制药</Text>
          <Text style={{ textAlign: 'right' }}>锻造</Text>
          <Text style={{ textAlign: 'right' }}>缝纫</Text>
          <Text style={{ textAlign: 'right' }}>烹饪</Text>
        </View>

        {cmp.critMatrix.map(function (row) {
          const isCur = Math.round(row.crit * 100) === critPct;
          return (
            <View
              key={row.label}
              className={'v5-matrix-row v5-press' + (isCur ? ' active' : '')}
              onClick={function () { selectCrit(row.crit); }}
            >
              <Text style={{ fontWeight: 900 }}>{row.label}</Text>
              {['zhiyao', 'duanzao', 'fengren', 'pengren'].map(function (skId) {
                const v = row.values[skId] || 0;
                return (
                  <Text
                    key={skId}
                    className='v5-num'
                    style={{
                      textAlign: 'right',
                      fontWeight: 800,
                      color: v < 0 ? 'var(--danger-ink)' : (v > paodingProfit ? 'var(--ok-ink)' : 'var(--ink)')
                    }}
                  >
                    {fmtSigned(v, 0)}
                  </Text>
                );
              })}
            </View>
          );
        })}

        <Text style={{ display: 'block', fontSize: '24rpx', color: 'var(--ink-3)', marginTop: '10rpx', lineHeight: 1.4 }}>
          绿字跑赢庖丁（+{fmtInt(paodingProfit)}金） · 红字亏损
        </Text>
      </View>

      {/* 4. 高频工具入口条（主题化图标按钮） */}
      <View className={'v5-tool-grid' + (IS_WEAPP ? '' : ' v5-tool-grid-2')}>
        <View className='v5-tool-btn v5-press' onClick={openAnalysis}>
          <View className='v5-unskew-lg v5-tool-inner'>
            <View className='v5-tool-ic v5-tool-ic-1'>
              <Image className='v5-ico' src={toolSlidersIcon} mode='aspectFit' />
            </View>
            <Text className='v5-tool-lbl'>收益分析</Text>
          </View>
        </View>
        {IS_WEAPP ? (
          <View className='v5-tool-btn v5-press' onClick={function () { openPage('/analytics/pages/trends/index'); }}>
            <View className='v5-unskew-lg v5-tool-inner'>
              <View className='v5-tool-ic v5-tool-ic-2'>
                <Image className='v5-ico' src={toolTrendIcon} mode='aspectFit' />
              </View>
              <Text className='v5-tool-lbl'>物价走势</Text>
            </View>
          </View>
        ) : null}
        {IS_WEAPP ? (
          <View className='v5-tool-btn v5-press' onClick={function () { openPage('/analytics/pages/server-trends/index'); }}>
            <View className='v5-unskew-lg v5-tool-inner'>
              <View className='v5-tool-ic v5-tool-ic-3'>
                <Image className='v5-ico' src={toolServerIcon} mode='aspectFit' />
              </View>
              <Text className='v5-tool-lbl'>17服趋势</Text>
            </View>
          </View>
        ) : null}
        <View className='v5-tool-btn v5-press' onClick={function () { openPage('/analytics/pages/breakthrough/index'); }}>
          <View className='v5-unskew-lg v5-tool-inner'>
            <View className='v5-tool-ic v5-tool-ic-4'>
              <Image className='v5-ico' src={toolFireIcon} mode='aspectFit' />
            </View>
            <Text className='v5-tool-lbl'>晋秩冲级</Text>
          </View>
        </View>
      </View>

      <DataNote />
      <BasketBar />

      <PosterSheet
        open={showPoster}
        mode='overview'
        overview={cmp}
        serverName={server.name}
        budget={budget}
        critPct={critPct}
        realizableMode={realizableMode}
        onClose={function () { setShowPoster(false); }}
      />

      {/* 暴击与计算口径抽屉 */}
      <Sheet
        open={showCritSheet}
        title='暴击与计算口径'
        onClose={function () { setShowCritSheet(false); }}
        footer={
          <View
            className='v5-btn v5-btn-block v5-press'
            style={{ minHeight: '80rpx' }}
            onClick={function () { setShowCritSheet(false); }}
          >
            <Text className='v5-unskew-lg'>完成</Text>
          </View>
        }
      >
        <View style={{ padding: '4rpx 0 12rpx' }}>
          <Text className='v2-tiny' style={{ marginBottom: '10rpx', fontWeight: 800 }}>精力预算</Text>
          <Seg
            value={String(budget)}
            options={BUDGET_PRESETS.map(function (bp) { return { value: String(bp.v), label: bp.label }; })}
            onChange={function (v) { selectBudget(Number(v)); }}
          />

          <View style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: '22rpx' }}>
            <Text style={{ fontSize: '26rpx', fontWeight: 800 }}>制造暴击率</Text>
            <Text className='v5-num' style={{ fontSize: '40rpx', fontWeight: 900, color: 'var(--primary-ink)' }}>{critPct}%</Text>
          </View>
          <Text style={{ display: 'block', fontSize: '24rpx', color: 'var(--ink-3)', marginTop: '4rpx' }}>
            仅作用于制造技艺，采集与合五行石不受影响。
          </Text>
          <View style={{ marginTop: '14rpx' }}>
            <Slider
              min={0}
              max={60}
              step={5}
              value={Math.min(60, critPct)}
              activeColor={meta.primary}
              backgroundColor={meta.sliderTrackBg || 'rgba(92,79,106,0.18)'}
              blockSize={20}
              onChange={function (e) { selectCrit(Number(e.detail.value) / 100); }}
            />
          </View>
          <View style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '10rpx', marginTop: '12rpx' }}>
            {CUSTOM_CRITS.map(function (pct) {
              const on = pct === critPct;
              return (
                <View
                  key={pct}
                  className={'v5-chip v5-press' + (on ? ' on' : '')}
                  style={{ minHeight: '60rpx', padding: '0 4rpx' }}
                  onClick={function () { selectCrit(pct / 100); }}
                >
                  <Text className='v5-unskew'>{pct}%</Text>
                </View>
              );
            })}
          </View>

          <View className='divider' />
          <Toggle
            label='实战到手（扣除 48h 压价滑点）'
            value={realizableMode}
            onChange={toggleRealizable}
          />
          <View style={{ marginTop: '8rpx' }}>
            <Toggle
              label='智能避坑（剔除当档亏损配方）'
              value={smartAvoidance}
              onChange={toggleSmartAvoid}
            />
          </View>
        </View>
      </Sheet>
    </View>
  );
}

export default withTheme(Overview);
