import withTheme from '../../components/withTheme';
import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, Image, ScrollView, Input, Picker } from '@tarojs/components';
import Taro, { useDidShow, useReachBottom, useRouter } from '@tarojs/taro';
import StageHeader from '../../components/StageHeader';
import BasketBar from '../../components/BasketBar';
import BackTop from '../../components/BackTop';
import PriceKeypadSheet from '../../components/PriceKeypadSheet';
import WatchDetailSheet from '../../components/WatchDetailSheet';
import Sheet from '../../components/Sheet';
import Seg from '../../components/Seg';
import Toggle from '../../components/Toggle';
import Empty from '../../components/Empty';
import DataNote from '../../components/DataNote';
import ShareButton from '../../components/ShareButton';
import { useStore } from '../../store';
import { DATA, priceForCalc, rowsOf, filterRows, sortRows, findItem, findServer, sameNameItemIds } from '../../shared/engine';
import { CRIT_TIERS, evaluateGatherBenchmark } from '../../shared/energyCompare';
import { fmt, fmtInt, fmtPct, fmtSigned, compareZh } from '../../shared/format';
import { gradeOf, isVisibleGrade, gradeCounts } from '../../shared/landability';
import { vibrate } from '../../shared/haptics';
import { getTheme, getThemeMeta } from '../../shared/theme';
import { getIconUri, getStarIconUri } from '../../shared/icons';
import { getTrendData, loadTrendData, subscribeTrends } from '../../shared/trends';
import { favKeyOf, isFavorited, resolveWatchItem } from '../../shared/watchlist';
import { usePageShare, buildPath } from '../../shared/share';

const PAGE_SIZE = 24;

function priceLabelOf(p) {
  if (p.missing) return { text: '缺价', cls: 'neg' };
  if (p.user) return { text: '已核', cls: 'stamp' };
  if (p.fixed) return { text: '固定', cls: 'gold' };
  if (p.market) return { text: '云端', cls: 'info' };
  if (p.quote) return { text: '报价', cls: 'info' };
  return { text: '示例', cls: 'warn' };
}

const SkillRecipeRow = memo(function SkillRecipeRow(props) {
  const r = props.row;
  const c = r.calc;
  const g = props.grade;
  const circ = c.circ || null;
  const primary = props.primary;
  const beText = c.breakEvenCrit != null
    ? (c.breakEvenCrit > 1 ? '>100%' : Math.round(c.breakEvenCrit * 100) + '%')
    : '—';
  return (
    <View className='v5-row'>
      {primary ? (
        <View
          className={'v5-star-btn v5-press' + (props.outStarred ? ' on' : '')}
          onClick={function () { props.onToggleFav(primary.id, primary.name); }}
        >
          <View className='v5-unskew'>
            <Image className='v5-ico-sm' src={props.outStarred ? props.starOnUri : props.starOffUri} mode='aspectFit' />
          </View>
        </View>
      ) : null}
      <View className='v5-row-main' onClick={function () { props.onOpenRecipe(r.recipe.id); }}>
        <View style={{ display: 'flex', alignItems: 'center', gap: '8rpx', flexWrap: 'wrap' }}>
          <Text className='v5-num' style={{ fontSize: '24rpx', fontWeight: 900, color: props.index === 0 ? 'var(--primary-ink)' : 'var(--ink-3)' }}>{props.index + 1}</Text>
          <Text className='v5-row-nm'>{r.recipe.name}</Text>
          {props.isCraft && circ ? (
            <Text className={'v5-pill ' + (c.emptyBook ? 'neg' : (circ.cls || 'info'))}>
              <Text className='v5-unskew'>{c.emptyBook ? '空盘虚高' : circ.shortLabel}</Text>
            </Text>
          ) : (
            <Text className={'v5-pill ' + (g.cls || 'info')}><Text className='v5-unskew'>{g.label}</Text></Text>
          )}
        </View>
        <Text className='v5-row-ds'>
          {props.isCraft && circ
            ? ('成本 ' + fmt(c.totalCost, 0) + ' 金 · 回本 ' + beText)
            : (r.tier.name + ' · ' + fmtInt(c.energy) + ' 精力')}
        </Text>
      </View>
      <View style={{ textAlign: 'right', flexShrink: 0 }} onClick={function () { props.onOpenRecipe(r.recipe.id); }}>
        <Text className={'v5-num ' + (c.missing ? 'v5-muted' : c.perEnergy >= 0 ? 'v5-pos' : 'v5-neg')} style={{ display: 'block', fontSize: '28rpx', fontWeight: 900 }}>
          {c.missing ? '待补' : fmtSigned(c.perEnergy, 2)}
        </Text>
        <Text className='v5-muted'>{props.realizableMode && props.isCraft ? '实战/精' : '金/点'}</Text>
      </View>
      <View className={'v5-btn v5-btn-sm v5-press' + (props.inCnt ? '' : ' v5-btn-soft')} onClick={function () { props.onAddBasket(r.recipe); }}>
        <Text className='v5-unskew-lg'>{props.inCnt ? '×' + props.inCnt + '＋' : '＋备料'}</Text>
      </View>
    </View>
  );
});

const SkillMaterialRow = memo(function SkillMaterialRow(props) {
  const it = props.item;
  const p = props.price;
  const lb = priceLabelOf(p);
  return (
    <View className='v5-row'>
      <View
        className={'v5-star-btn v5-press' + (props.starred ? ' on' : '')}
        onClick={function () { props.onToggleFav(it.id, it.name); }}
      >
        <View className='v5-unskew'>
          <Image className='v5-ico-sm' src={props.starred ? props.starOnUri : props.starOffUri} mode='aspectFit' />
        </View>
      </View>
      <View className='v5-row-main' onClick={function () { props.onOpenDetail(it.id); }}>
        <View style={{ display: 'flex', alignItems: 'center', gap: '8rpx' }}>
          <Text className='v5-row-nm'>{it.name}</Text>
          <Text className={'v5-pill ' + lb.cls}><Text className='v5-unskew'>{lb.text}</Text></Text>
        </View>
        <Text className='v5-row-ds'>
          {(props.roleGroup === 'product' ? (props.isGather ? '采集产出' : '成品') : '所需材料') + (props.sameCount > 1 ? (' · 共 ' + props.sameCount + ' 个同名变体（改价同步）') : '')}
        </Text>
      </View>
      <View
        className={'v5-price-pill v5-press' + (p.missing ? ' missing' : '')}
        onClick={function () { props.onOpenKeypad(it.id, it.name); }}
      >
        <View className='v5-unskew'>
          <Text>{p.missing ? '去填价' : fmt(p.v, 2)}</Text>
          <Image className='v5-ico-sm' src={props.editIcon} mode='aspectFit' />
        </View>
      </View>
    </View>
  );
});

function primaryOutputItem(state, recipe) {
  const first = recipe && recipe.outputs && recipe.outputs[0];
  if (!first || !first.item) return null;
  return findItem(state, first.item) || { id: first.item, name: recipe.name };
}

function recipeHasFavorite(state, recipe) {
  if (!recipe || !state || !state.favorites) return false;
  const outs = recipe.outputs || [];
  for (let i = 0; i < outs.length; i++) {
    if (outs[i] && outs[i].item && isFavorited(state, favKeyOf('item', outs[i].item))) return true;
  }
  const mats = recipe.materials || [];
  for (let j = 0; j < mats.length; j++) {
    if (mats[j] && mats[j].item && isFavorited(state, favKeyOf('item', mats[j].item))) return true;
  }
  return false;
}

function Skills() {
  const [state, actions] = useStore();
  const router = useRouter();
  const [activeSkill, setActiveSkill] = useState(function () {
    const paramSkill = router.params && router.params.skill;
    if (paramSkill && DATA.skills.some(function (x) { return x.id === paramSkill; })) return paramSkill;
    const s = Taro.getStorageSync('activeSkill');
    return DATA.skills.some(function (x) { return x.id === s; }) ? s : 'pengren';
  });
  const [subTab, setSubTab] = useState('recipes');
  const [q, setQ] = useState('');
  const [tier, setTier] = useState('');
  const [onlyProfit, setOnlyProfit] = useState(false);
  const [onlyComplete, setOnlyComplete] = useState(false);
  const [scopeMode, setScopeMode] = useState('liquid'); // 'liquid' | 'ab' | 'all' | 'fav'
  const [itemFilter, setItemFilter] = useState('all'); // 'all' | 'product' | 'material' | 'fav'
  const [showFilter, setShowFilter] = useState(false);
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [kpTarget, setKpTarget] = useState(null);
  const [detailKey, setDetailKey] = useState('');
  const [trendData, setTrendData] = useState(getTrendData);

  const meta = getThemeMeta(getTheme(state));
  const hapticsOn = state.settings && state.settings.haptics !== false;
  const critRate = Number.isFinite(Number(state.settings && state.settings.critRate)) ? Number(state.settings.critRate) : 0.1;
  const critPct = Math.round(critRate * 100);
  const realizableMode = !(state.settings && state.settings.realizableMode === false);
  const shareIcon = useMemo(function () { return getIconUri('share', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);
  const searchIcon = useMemo(function () { return getIconUri('search', meta.muted, meta.iconStroke); }, [meta.muted, meta.iconStroke]);
  const filterIcon = useMemo(function () { return getIconUri('filter', (tier || onlyProfit || onlyComplete) ? meta.onPrimary : meta.ink, meta.iconStroke); }, [meta.onPrimary, meta.ink, meta.iconStroke, tier, onlyProfit, onlyComplete]);
  const editIcon = useMemo(function () { return getIconUri('edit', meta.primaryInk, meta.iconStroke); }, [meta.primaryInk, meta.iconStroke]);
  const starOnUri = useMemo(function () { return getStarIconUri(true, meta.onStar, meta.lineStrong, 2); }, [meta.onStar, meta.lineStrong]);
  const starOffUri = useMemo(function () { return getStarIconUri(false, 'none', meta.lineStrong, 2); }, [meta.lineStrong]);

  useEffect(function () { setLimit(PAGE_SIZE); }, [activeSkill, q, tier, onlyProfit, onlyComplete, scopeMode, itemFilter, subTab]);

  useEffect(function () {
    if (!detailKey) return function () {};
    const unsub = subscribeTrends(function (d) { setTrendData(d); });
    loadTrendData(false).then(function () { setTrendData(getTrendData()); });
    return unsub;
  }, [detailKey]);

  useDidShow(function () {
    const s = Taro.getStorageSync('activeSkill');
    if (s && DATA.skills.some(function (x) { return x.id === s; })) {
      setActiveSkill(s);
      Taro.removeStorageSync('activeSkill');
    }
  });

  const sk = DATA.skills.find(function (s) { return s.id === activeSkill; }) || DATA.skills[0];
  const allRows = useMemo(function () {
    return rowsOf(state, { serverId: state.serverId, basis: state.settings.basis });
  }, [state.items, state.recipes, state.serverId, state.settings, state.prices, state.fixedPrices, state.marketPrices, state.marketMeta]);
  const rows = useMemo(function () {
    return allRows.filter(function (r) { return r.recipe.skillId === sk.id; });
  }, [allRows, sk.id]);
  const grades = useMemo(function () { return gradeCounts(rows, state.serverId); }, [rows, state.serverId]);
  const liquidCount = useMemo(function () {
    return rows.filter(function (r) {
      return !r.calc.emptyBook && r.calc.circ && r.calc.circ.isViablePool;
    }).length;
  }, [rows]);
  const favRecipeCount = useMemo(function () {
    return rows.filter(function (r) { return recipeHasFavorite(state, r.recipe); }).length;
  }, [rows, state.favorites]);
  const effectiveScope = (scopeMode === 'liquid' && (sk.type === 'gather' || liquidCount === 0)) ? 'ab' : scopeMode;

  const filtered = useMemo(function () {
    const scoped = rows.filter(function (r) {
      if (effectiveScope === 'fav') {
        return recipeHasFavorite(state, r.recipe);
      }
      if (effectiveScope === 'liquid') {
        return !r.calc.emptyBook && r.calc.circ && r.calc.circ.isViablePool;
      }
      if (effectiveScope === 'ab') {
        return isVisibleGrade(gradeOf(r.recipe, state.serverId, r.calc).grade);
      }
      return true;
    });
    return sortRows(filterRows(scoped, {
      q: q, tier: tier, onlyProfit: onlyProfit, complete: onlyComplete
    }), 'perEnergy', 'desc');
  }, [rows, effectiveScope, state.serverId, state.favorites, q, tier, onlyProfit, onlyComplete]);
  const visible = filtered.slice(0, limit);
  const complete = useMemo(function () {
    return rows.filter(function (r) { return !r.calc.missing && r.calc.perEnergy != null; });
  }, [rows]);
  const best = useMemo(function () {
    const liquidBest = complete.filter(function (r) {
      return !r.calc.emptyBook && r.calc.circ && r.calc.circ.isViablePool;
    }).sort(function (x, y) { return y.calc.perEnergy - x.calc.perEnergy; })[0];
    if (liquidBest) return liquidBest;
    const doable = complete.filter(function (r) {
      const g = gradeOf(r.recipe, state.serverId, r.calc).grade;
      return !r.calc.emptyBook && (g === 'A' || g === 'B' || g === 'G');
    });
    return doable.slice().sort(function (x, y) { return y.calc.perEnergy - x.calc.perEnergy; })[0] || filtered[0] || null;
  }, [complete, state.serverId, filtered]);

  const tierNames = ['全部品阶'].concat(DATA.tiers.map(function (t) { return t.name; }));
  const tierIdx = tier ? DATA.tiers.findIndex(function (t) { return String(t.id) === String(tier); }) + 1 : 0;

  // 本艺全部关联物品（成品 / 采集产出 + 所需材料），支持收藏置顶与搜索筛选
  const skillItems = useMemo(function () {
    const seenId = Object.create(null);
    const seenNameRole = Object.create(null);
    const out = [];

    function pushItem(id, roleGroup) {
      if (!id || seenId[id]) return;
      const it = findItem(state, id);
      if (!it) return;
      const nameKey = roleGroup + '|' + it.name;
      if (roleGroup === 'product' && seenNameRole[nameKey]) return;
      seenId[id] = true;
      seenNameRole[nameKey] = true;
      out.push({ item: it, roleGroup: roleGroup });
    }

    rows.forEach(function (r) {
      const outs = r.recipe.outputs || [];
      if (sk.type === 'gather') {
        outs.forEach(function (o) { pushItem(o.item, 'product'); });
      } else if (outs[0]) {
        pushItem(outs[0].item, 'product');
        for (let k = 1; k < outs.length; k++) {
          pushItem(outs[k].item, 'product');
        }
      }
      (r.recipe.materials || []).forEach(function (m) {
        pushItem(m.item, 'material');
      });
    });

    out.sort(function (a, b) {
      const af = isFavorited(state, favKeyOf('item', a.item.id)) ? 1 : 0;
      const bf = isFavorited(state, favKeyOf('item', b.item.id)) ? 1 : 0;
      if (af !== bf) return bf - af;
      if (a.roleGroup !== b.roleGroup) return a.roleGroup === 'product' ? -1 : 1;
      return compareZh(a.item.name, b.item.name);
    });
    return out;
  }, [rows, sk.type, state.items, state.favorites]);

  const itemCounts = useMemo(function () {
    let prod = 0;
    let mat = 0;
    let fav = 0;
    skillItems.forEach(function (entry) {
      if (entry.roleGroup === 'product') prod++;
      else mat++;
      if (isFavorited(state, favKeyOf('item', entry.item.id))) fav++;
    });
    return { total: skillItems.length, prod: prod, mat: mat, fav: fav };
  }, [skillItems, state.favorites]);

  const filteredItems = useMemo(function () {
    const kw = q.trim().toLowerCase();
    return skillItems.filter(function (entry) {
      if (itemFilter === 'product' && entry.roleGroup !== 'product') return false;
      if (itemFilter === 'material' && entry.roleGroup !== 'material') return false;
      if (itemFilter === 'fav' && !isFavorited(state, favKeyOf('item', entry.item.id))) return false;
      if (kw && entry.item.name.toLowerCase().indexOf(kw) === -1) return false;
      return true;
    });
  }, [skillItems, itemFilter, q, state.favorites]);
  const visibleItems = filteredItems.slice(0, limit);

  const detailItem = useMemo(function () {
    if (!detailKey) return null;
    return resolveWatchItem(state, detailKey, trendData, meta);
  }, [
    detailKey, state.serverId, state.favorites, state.prices, state.fixedPrices,
    state.stonePrices, state.marketPrices, state.stoneMarketPrices, state.marketMeta,
    state.items, trendData, meta.up, meta.down, meta.primaryInk
  ]);

  const budget = Math.max(100, Number(state.settings && state.settings.energyBudget) || 3000);
  const gatherBench = useMemo(function () {
    if (sk.type !== 'gather') return null;
    return evaluateGatherBenchmark(state, sk.id, budget, state.serverId);
  }, [state.items, state.serverId, state.settings, state.prices, state.fixedPrices, state.marketPrices, state.marketMeta, sk.id, sk.type, budget]);

  useReachBottom(function () {
    const total = subTab === 'recipes' ? filtered.length : filteredItems.length;
    if (total > limit) {
      setLimit(function (n) { return Math.min(total, n + PAGE_SIZE); });
    }
  });

  const openRecipe = useCallback(function (id) { Taro.navigateTo({ url: '/pages/recipe/index?id=' + id }); }, []);
  function openAnalysis() { Taro.navigateTo({ url: '/analytics/pages/analysis/index?skill=' + sk.id }); }
  const addToPrepList = useCallback(function (recipe) {
    vibrate('medium', hapticsOn);
    actions.addBasket(recipe.id, 1);
    Taro.showToast({ title: '已加入备料单 +1 次', icon: 'none' });
  }, [hapticsOn]);
  const toggleItemFavorite = useCallback(function (itemId, name) {
    if (!itemId) return;
    vibrate('light', hapticsOn);
    const added = actions.toggleFavorite(favKeyOf('item', itemId));
    Taro.showToast({ title: added ? ('已关注「' + (name || '物品') + '」') : '已取消收藏关注', icon: 'none' });
  }, [hapticsOn]);
  const openItemDetail = useCallback(function (itemId) {
    if (!itemId) return;
    vibrate('light', hapticsOn);
    setDetailKey(favKeyOf('item', itemId));
  }, [hapticsOn]);
  const openItemKeypad = useCallback(function (itemId, name) {
    setKpTarget({ kind: 'item', id: itemId, name: name });
  }, []);
  function resetFilter() { setQ(''); setTier(''); setOnlyProfit(false); setOnlyComplete(false); }

  usePageShare(function () {
    const server = findServer(state, state.serverId) || { name: '本服' };
    const topStr = best && !best.calc.missing && best.calc.perEnergy != null
      ? ' · 首选「' + best.recipe.name + '」' + fmt(best.calc.perEnergy, 2) + ' 金/点'
      : '';
    return {
      title: '【' + server.name + '】' + sk.name + '工坊收益表' + topStr,
      path: buildPath('/pages/skills/index', { skill: sk.id, server: state.serverId })
    };
  });

  const bestPrimary = best ? primaryOutputItem(state, best.recipe) : null;
  const bestStarred = bestPrimary ? isFavorited(state, favKeyOf('item', bestPrimary.id)) : false;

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
            <View className='v5-nav-pill v5-press' onClick={openAnalysis}>
              <Text className='v5-unskew'>收益分析</Text>
            </View>
          </View>
        }
      />

      {/* 8 技艺 5 色马卡龙圆章横滑条 */}
      <ScrollView scrollX className='v5-skills-scroll' scrollIntoView={'tab-' + sk.id}>
        {DATA.skills.map(function (s, idx) {
          const on = s.id === sk.id;
          const candyCls = 'v5-candy v5-candy-' + ((idx % 5) + 1) + (on ? ' on' : '');
          return (
            <View
              key={s.id}
              id={'tab-' + s.id}
              className={'v5-skill-chip v5-press' + (on ? ' on' : '')}
              onClick={function () { vibrate('light', hapticsOn); setActiveSkill(s.id); setQ(''); setTier(''); setItemFilter('all'); }}
            >
              <View className={candyCls}>
                <Text className='v5-unskew'>{s.name.slice(0, 1)}</Text>
              </View>
              <Text className='v5-skill-nm'>{s.name}</Text>
            </View>
          );
        })}
      </ScrollView>

      {/* 本艺高流首选焦点卡 */}
      {best ? (
        <View className='v5-card-featured'>
          <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '14rpx' }}>
            <View style={{ flex: 1, minWidth: 0 }} onClick={function () { openRecipe(best.recipe.id); }}>
              <View style={{ display: 'flex', alignItems: 'center', gap: '8rpx', flexWrap: 'wrap' }}>
                <Text className='v5-pill pos'><Text className='v5-unskew'>{sk.type === 'craft' ? (sk.name + '高流首选') : (sk.name + '当前首选')}</Text></Text>
                {best.calc.circ && sk.type === 'craft' ? (
                  <Text className={'v5-pill ' + (best.calc.circ.cls || 'info')}><Text className='v5-unskew'>{best.calc.circ.label}</Text></Text>
                ) : null}
              </View>
              <Text className='v5-title-lg' style={{ marginTop: '10rpx', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {best.recipe.name}
              </Text>
              <Text className={'v5-num ' + (best.calc.perEnergy >= 0 ? 'v5-pos' : 'v5-neg')} style={{ display: 'block', fontSize: '25rpx', fontWeight: 800, marginTop: '6rpx' }}>
                {best.calc.missing ? '待补价' : fmtSigned(best.calc.perEnergy, 2) + ' 金/精' + (sk.type === 'craft' ? (' · ' + critPct + '%暴击 · ' + (realizableMode ? '实战' : '账面')) : ' · 单点理论')}
              </Text>
            </View>
            <View style={{ display: 'flex', alignItems: 'center', gap: '10rpx', flexShrink: 0 }}>
              {bestPrimary ? (
                <View
                  className={'v5-star-btn v5-press' + (bestStarred ? ' on' : '')}
                  onClick={function () { toggleItemFavorite(bestPrimary.id, bestPrimary.name); }}
                >
                  <View className='v5-unskew'>
                    <Image className='v5-ico-sm' src={bestStarred ? starOnUri : starOffUri} mode='aspectFit' />
                  </View>
                </View>
              ) : null}
              <View className='v5-btn v5-btn-sm v5-press' onClick={function () { addToPrepList(best.recipe); }}>
                <Text className='v5-unskew-lg'>＋备料</Text>
              </View>
            </View>
          </View>
          {gatherBench ? (
            <View style={{ marginTop: '14rpx', paddingTop: '12rpx', borderTop: '2rpx dashed var(--line)' }}>
              <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10rpx' }}>
                <Text style={{ fontSize: '24rpx', fontWeight: 800, color: 'var(--ink-2)' }}>首页 8 路同源 · 30级综合实测</Text>
                <Text className='v5-num v5-pos' style={{ fontSize: '24rpx', fontWeight: 900 }}>
                  {fmt(gatherBench.perEnergy, 2)} 金/精（{fmtSigned(gatherBench.profit, 0)}金）
                </Text>
              </View>
              <Text style={{ display: 'block', fontSize: '22rpx', color: 'var(--ink-3)', marginTop: '4rpx' }}>
                {gatherBench.formulaDesc}；下方单点另含基础草矿与示例掉率，点入详情可按实测微调。
              </Text>
            </View>
          ) : null}
        </View>
      ) : null}

      {/* 搜索与筛选 */}
      <View className='v5-search'>
        <Image className='v5-ico' src={searchIcon} mode='aspectFit' />
        <Input
          className='v2-input'
          value={q}
          placeholder={'搜索' + sk.name + (subTab === 'recipes' ? '配方或产物' : '成品或材料')}
          placeholderStyle={'color:' + meta.muted}
          onInput={function (e) { setQ(e.detail.value); }}
        />
        {q ? (
          <View className='v5-search-clear v5-press' onClick={function () { setQ(''); }}>
            <Text>×</Text>
          </View>
        ) : null}
        {subTab === 'recipes' ? (
          <View className={'v2-filter-btn v5-press' + (tier || onlyProfit || onlyComplete ? ' on' : '')} onClick={function () { setShowFilter(true); }}>
            <View className='v5-unskew'>
              <Image className='v5-ico-sm' src={filterIcon} mode='aspectFit' />
              <Text>筛选{sk.type === 'craft' ? '·' + critPct + '%' : ''}</Text>
            </View>
          </View>
        ) : null}
      </View>

      <Seg
        style={{ marginTop: '16rpx' }}
        value={subTab}
        options={[
          { value: 'recipes', label: '配方与收益 (' + filtered.length + ')' },
          { value: 'materials', label: '本艺物品 (' + filteredItems.length + ')' }
        ]}
        onChange={setSubTab}
      />

      {subTab === 'recipes' ? (
        <View style={{ marginTop: '16rpx' }}>
          <View style={{ display: 'flex', alignItems: 'center', gap: '12rpx', marginBottom: '14rpx' }}>
            <ScrollView scrollX showScrollbar={false} style={{ flex: 1, minWidth: 0, whiteSpace: 'nowrap' }}>
              <View style={{ display: 'inline-flex', alignItems: 'center', gap: '10rpx', padding: '4rpx 2rpx' }}>
                {sk.type === 'craft' && liquidCount > 0 ? (
                  <View className={'v5-chip v5-chip-xs v5-press' + (effectiveScope === 'liquid' ? ' on' : '')} onClick={function () { setScopeMode('liquid'); }}>
                    <Text className='v5-unskew'>主力 {liquidCount}</Text>
                  </View>
                ) : null}
                <View className={'v5-chip v5-chip-xs v5-press' + (effectiveScope === 'ab' ? ' on' : '')} onClick={function () { setScopeMode('ab'); }}>
                  <Text className='v5-unskew'>可做 {grades.A + grades.B + grades.G}</Text>
                </View>
                <View className={'v5-chip v5-chip-xs v5-press' + (effectiveScope === 'all' ? ' on' : '')} onClick={function () { setScopeMode('all'); }}>
                  <Text className='v5-unskew'>全部 {rows.length}</Text>
                </View>
                <View className={'v5-chip v5-chip-xs v5-press' + (effectiveScope === 'fav' ? ' on' : '')} onClick={function () { setScopeMode('fav'); }}>
                  <Text className='v5-unskew'>★ 关注 {favRecipeCount}</Text>
                </View>
              </View>
            </ScrollView>
            <View className='v5-act-pill v5-press' onClick={function () { Taro.navigateTo({ url: '/pages/recipe/index?new=1&skill=' + sk.id }); }}>
              <Text className='v5-unskew'>＋ 新配方</Text>
            </View>
          </View>

          <View className='v5-card' style={{ padding: '8rpx 22rpx' }}>
            {visible.map(function (r, i) {
              const g = gradeOf(r.recipe, state.serverId, r.calc);
              const inCnt = (state.basket && state.basket[r.recipe.id]) || 0;
              const primary = primaryOutputItem(state, r.recipe);
              const outStarred = primary ? isFavorited(state, favKeyOf('item', primary.id)) : false;
              return (
                <SkillRecipeRow
                  key={r.recipe.id}
                  index={i}
                  row={r}
                  grade={g}
                  isCraft={sk.type === 'craft'}
                  realizableMode={realizableMode}
                  inCnt={inCnt}
                  primary={primary}
                  outStarred={outStarred}
                  starOnUri={starOnUri}
                  starOffUri={starOffUri}
                  onToggleFav={toggleItemFavorite}
                  onOpenRecipe={openRecipe}
                  onAddBasket={addToPrepList}
                />
              );
            })}
            {!filtered.length ? (
              <Empty
                title={effectiveScope === 'fav' ? '本技艺暂无已关注配方' : '没有匹配的配方'}
                desc={effectiveScope === 'fav' ? '点击任意配方或「本艺物品」左侧星标即可加入收藏关注。' : '换个关键词、品阶，或新建自定义配方。'}
              />
            ) : null}
          </View>
          {filtered.length > visible.length ? (
            <View className='v5-btn v5-btn-soft v5-btn-block v5-press' style={{ marginTop: '14rpx' }} onClick={function () { setLimit(limit + PAGE_SIZE); }}>
              <Text className='v5-unskew-lg'>加载更多 · {visible.length} / {filtered.length}</Text>
            </View>
          ) : null}
        </View>
      ) : (
        <View style={{ marginTop: '16rpx' }}>
          <View className='v5-chip-row' style={{ marginBottom: '14rpx' }}>
            <View className={'v5-chip v5-press' + (itemFilter === 'all' ? ' on' : '')} onClick={function () { setItemFilter('all'); }}>
              <Text className='v5-unskew'>全部 {itemCounts.total}</Text>
            </View>
            {sk.type === 'craft' ? (
              <View className={'v5-chip v5-press' + (itemFilter === 'product' ? ' on' : '')} onClick={function () { setItemFilter('product'); }}>
                <Text className='v5-unskew'>成品 {itemCounts.prod}</Text>
              </View>
            ) : null}
            {sk.type === 'craft' ? (
              <View className={'v5-chip v5-press' + (itemFilter === 'material' ? ' on' : '')} onClick={function () { setItemFilter('material'); }}>
                <Text className='v5-unskew'>材料 {itemCounts.mat}</Text>
              </View>
            ) : null}
            <View className={'v5-chip v5-press' + (itemFilter === 'fav' ? ' on' : '')} onClick={function () { setItemFilter('fav'); }}>
              <Text className='v5-unskew'>★ 已关注 {itemCounts.fav}</Text>
            </View>
          </View>

          <View className='v5-card' style={{ padding: '8rpx 22rpx' }}>
            {visibleItems.map(function (entry) {
              const it = entry.item;
              const p = priceForCalc(state, it.id, state.serverId);
              const starred = isFavorited(state, favKeyOf('item', it.id));
              const sameCount = sameNameItemIds(state, it.id).length;
              return (
                <SkillMaterialRow
                  key={it.id}
                  item={it}
                  price={p}
                  roleGroup={entry.roleGroup}
                  isGather={sk.type === 'gather'}
                  sameCount={sameCount}
                  starred={starred}
                  starOnUri={starOnUri}
                  starOffUri={starOffUri}
                  editIcon={editIcon}
                  onToggleFav={toggleItemFavorite}
                  onOpenDetail={openItemDetail}
                  onOpenKeypad={openItemKeypad}
                />
              );
            })}
            {!filteredItems.length ? (
              <Empty
                title={itemFilter === 'fav' ? '本技艺暂无已收藏物品' : '没有匹配的本艺物品'}
                desc={itemFilter === 'fav' ? '切回「全部」点击左侧星标即可加入收藏关注。' : '换个关键词或切换分类。'}
              />
            ) : null}
          </View>
          {filteredItems.length > visibleItems.length ? (
            <View className='v5-btn v5-btn-soft v5-btn-block v5-press' style={{ marginTop: '14rpx' }} onClick={function () { setLimit(limit + PAGE_SIZE); }}>
              <Text className='v5-unskew-lg'>加载更多 · {visibleItems.length} / {filteredItems.length}</Text>
            </View>
          ) : null}
        </View>
      )}

      <DataNote extra={'成本 = 材料 + 手续费 · 售价扣 ' + fmtPct(state.settings.taxRate, 0) + ' 交易税'} />

      <Sheet
        open={showFilter}
        title='筛选与计价口径'
        onClose={function () { setShowFilter(false); }}
        footer={[
          <View key='reset' className='v5-btn v5-btn-soft v5-press' style={{ flex: 1 }} onClick={resetFilter}>
            <Text className='v5-unskew-lg'>清空筛选</Text>
          </View>,
          <View key='ok' className='v5-btn v5-press' style={{ flex: 1.6 }} onClick={function () { setShowFilter(false); }}>
            <Text className='v5-unskew-lg'>查看 {filtered.length} 条结果</Text>
          </View>
        ]}
      >
        {sk.type === 'craft' ? (
          <View style={{ marginBottom: '18rpx' }}>
            <View className='v2-tiny' style={{ marginBottom: '10rpx' }}>制造暴击档位</View>
            <View style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10rpx' }}>
              {CRIT_TIERS.map(function (t) {
                const on = Math.round(t.value * 100) === critPct;
                return (
                  <View
                    key={t.short}
                    className={'v5-chip v5-chip-xs v5-press' + (on ? ' on' : '')}
                    style={{ minHeight: '60rpx', padding: '0 6rpx' }}
                    onClick={function () { vibrate('light', hapticsOn); actions.setCritRate(t.value); }}
                  >
                    <Text className='v5-unskew'>{t.short}</Text>
                  </View>
                );
              })}
            </View>
            <View style={{ marginTop: '12rpx' }}>
              <Toggle
                label='实战到手（扣除 48h 压价）'
                value={realizableMode}
                onChange={function (v) { vibrate('light', hapticsOn); actions.setRealizableMode(v); }}
              />
            </View>
            <View className='divider' />
          </View>
        ) : null}
        <View className='v2-tiny' style={{ marginBottom: '10rpx' }}>品阶</View>
        <Picker mode='selector' range={tierNames} value={tierIdx}
          onChange={function (e) { const i = Number(e.detail.value); setTier(i === 0 ? '' : String(DATA.tiers[i - 1].id)); }}>
          <View className='picker'>
            <Text>{tierIdx === 0 ? '全部品阶' : DATA.tiers[tierIdx - 1].name}</Text>
            <Text className='arrow'>▾</Text>
          </View>
        </Picker>
        <View style={{ marginTop: '18rpx' }}>
          <Toggle label='仅看盈利' value={onlyProfit} onChange={setOnlyProfit} />
        </View>
        <View style={{ marginTop: '10rpx' }}>
          <Toggle label='仅看数据完整（排除缺价）' value={onlyComplete} onChange={setOnlyComplete} />
        </View>
      </Sheet>

      <WatchDetailSheet
        open={!!detailItem && !kpTarget}
        item={detailItem}
        onClose={function () { setDetailKey(''); }}
        onEditPrice={function (target) { setKpTarget(target); }}
      />

      <PriceKeypadSheet
        open={!!kpTarget}
        target={kpTarget}
        onClose={function () { setKpTarget(null); }}
      />
      <BasketBar />
      <BackTop />
    </View>
  );
}

export default withTheme(Skills);
