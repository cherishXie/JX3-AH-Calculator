import withTheme from '../../components/withTheme';
import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, Image, Input, Picker, Textarea } from '@tarojs/components';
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
import { useStore, getState, getUiState, subscribeUi } from '../../store';
import { DATA, priceForCalc, statsOf, serverSpreads, skillOf, isMarketFresh, rowsOf, findServer, itemDisambigTag } from '../../shared/engine';
import { syncRemotePrices } from '../../shared/remotePrices';
import { isCloudConfigured } from '../../shared/cloudConfig';
import { getTrendData, loadTrendData, subscribeTrends } from '../../shared/trends';
import { getMarketCatalog, subscribeMarketCatalog, ensureMarketCatalog, dirPriceOf, dirMetaOf, dirTierName } from '../../shared/marketCatalog';
import { buildWatchlist, favKeyOf, fmtCompact, isFavorited, resolveWatchItem } from '../../shared/watchlist';
import { fmt, fmtPct, fmtTime, compareZh } from '../../shared/format';
import { vibrate } from '../../shared/haptics';
import { getTheme, getThemeMeta } from '../../shared/theme';
import { getIconUri, getStarIconUri } from '../../shared/icons';
import { usePageShare, buildPath, buildWatchlistSharePayload } from '../../shared/share';

const PAGE_SIZE = 20;
const IS_WEAPP = process.env.TARO_ENV === 'weapp';
const WATCH_SORTS = [
  { id: 'default', label: '置顶优先' },
  { id: 'change', label: '24h 涨跌' },
  { id: 'price', label: '价格高低' }
];

function categoryNameOf(id) {
  const hit = (DATA.meta.categories || []).find(function (c) { return c.id === id; });
  return hit ? hit.name : '其他';
}

function sourceBadgeOf(p) {
  if (p.missing) return { text: '缺价', cls: 'neg' };
  if (p.user) return { text: '已核', cls: 'stamp' };
  if (p.fixed) return { text: '固定', cls: 'gold' };
  if (p.market) return { text: '云端', cls: 'info' };
  if (p.quote) return { text: '报价', cls: 'info' };
  return { text: '示例', cls: 'warn' };
}

const WatchCardRow = memo(function WatchCardRow(props) {
  const it = props.item;
  const p = it.price;
  const hasTrend = it.low7d != null && it.high7d != null && it.pos7dPct != null;
  return (
    <View
      className='v5-wl-card v5-press'
      onClick={function () { props.onOpenDetail(it.key); }}
    >
      <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12rpx' }}>
        <View style={{ display: 'flex', alignItems: 'center', gap: '10rpx', flex: 1, minWidth: 0 }}>
          <View className={'v5-candy v5-candy-sm v5-candy-' + it.candyIdx} style={{ width: '48rpx', height: '48rpx', fontSize: '24rpx' }}>
            <Text className='v5-unskew'>{it.badgeChar}</Text>
          </View>
          <Text className='v5-row-nm' style={{ fontSize: '29rpx', flexShrink: 1 }}>{it.name}</Text>
          {it.alert ? (
            <Text className={'v5-pill ' + it.alert.cls}><Text className='v5-unskew'>{it.alert.label}</Text></Text>
          ) : (
            <Text className={'v5-pill ' + it.source.cls}><Text className='v5-unskew'>{it.pinned ? '置顶' : it.source.text}</Text></Text>
          )}
        </View>

        <View
          className={'v5-price-pill v5-press' + (p.missing ? ' missing' : '')}
          style={{ minHeight: '54rpx', padding: '0 16rpx' }}
          onClick={function (e) {
            e.stopPropagation();
            props.onEditPrice(it.kpTarget);
          }}
        >
          <View className='v5-unskew'>
            <Text>{p.missing ? '补价' : fmtCompact(p.v)}</Text>
            <Image className='v5-ico-sm' src={props.editIcon} mode='aspectFit' />
          </View>
        </View>
      </View>

      {hasTrend || it.sparkUri ? (
        <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '14rpx', marginTop: '14rpx' }}>
          <View style={{ display: 'flex', alignItems: 'center', gap: '8rpx', flexShrink: 0 }}>
            {it.sparkUri ? <Image className='v5-wl-spark' src={it.sparkUri} mode='aspectFit' /> : null}
            {it.change24Pct != null ? (
              <Text
                className='v5-num'
                style={{
                  fontSize: '24rpx',
                  fontWeight: 800,
                  color: it.change24Pct > 0.05 ? 'var(--danger-ink)' : it.change24Pct < -0.05 ? 'var(--ok-ink)' : 'var(--ink-3)'
                }}
              >
                {it.change24Pct > 0.05 ? '↑' : it.change24Pct < -0.05 ? '↓' : ''}{fmt(Math.abs(it.change24Pct), 1)}%
              </Text>
            ) : null}
          </View>

          {hasTrend ? (
            <View style={{ flex: 1, minWidth: 0 }}>
              <View style={{ display: 'flex', justifyContent: 'space-between', fontSize: '24rpx', fontWeight: 700, color: 'var(--ink-3)' }}>
                <Text className='v5-num'>7日低 {fmtCompact(it.low7d)}</Text>
                <Text className='v5-num'>高 {fmtCompact(it.high7d)}</Text>
              </View>
              <View className='v5-caliper-bar' style={{ height: '16rpx', marginTop: '6rpx' }}>
                <View className='v5-caliper-track'>
                  <View
                    className={it.pos7dPct >= 75 ? 'v5-caliper-warn' : 'v5-caliper-ok'}
                    style={{ left: 0, width: it.pos7dPct + '%' }}
                  />
                  {it.targetThresholdPct != null ? (
                    <View className='v5-caliper-threshold' style={{ left: it.targetThresholdPct + '%' }} />
                  ) : null}
                </View>
                <View className='v5-caliper-pin' style={{ left: it.pos7dPct + '%' }}>
                  <View className='v5-caliper-pin-head' style={{ width: '14rpx', height: '14rpx', left: '-7rpx', top: '0' }} />
                </View>
              </View>
            </View>
          ) : <View style={{ flex: 1 }} />}

          <Text style={{ fontSize: '28rpx', fontWeight: 900, color: 'var(--ink-3)', flexShrink: 0 }}>›</Text>
        </View>
      ) : (
        <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '10rpx' }}>
          <Text className='v2-tiny'>{it.sub}</Text>
          <Text style={{ fontSize: '28rpx', fontWeight: 900, color: 'var(--ink-3)', flexShrink: 0 }}>›</Text>
        </View>
      )}
    </View>
  );
});

const PriceItemRow = memo(function PriceItemRow(props) {
  const x = props.entry;
  const p = x.p;
  const badge = sourceBadgeOf(p);
  return (
    <View className='v5-row'>
      <View
        className={'v5-star-btn v5-press' + (props.starred ? ' on' : '')}
        onClick={function () { props.onToggleStar(x); }}
      >
        <View className='v5-unskew'>
          <Image className='v5-ico-sm' src={props.starred ? props.starOnUri : props.starOffUri} mode='aspectFit' />
        </View>
      </View>
      <View className='v5-row-main' onClick={function () { props.onOpenDetail(x); }}>
        <View style={{ display: 'flex', alignItems: 'center', gap: '8rpx' }}>
          <Text className='v5-row-nm'>{x.it.name}</Text>
          <Text className={'v5-pill ' + badge.cls}><Text className='v5-unskew'>{badge.text}</Text></Text>
        </View>
        <Text className='v5-row-ds'>
          {x.isDir
            ? (categoryNameOf(x.it.category) + (x.tierLabel ? ' · ' + x.tierLabel : '') + ' · ' + (x.it.source || '行情目录') + ' · ' + (x.it.kind === 'product' ? '成品' : '材料'))
            : (categoryNameOf(x.it.category) + ' · ' + x.skName + ' · ' + (x.it.kind === 'product' ? '成品' : '材料') + (x.disambig ? (' · ' + x.disambig) : ''))}
        </Text>
      </View>
      <View
        className={'v5-price-pill v5-press' + (p.missing ? ' missing' : '')}
        onClick={function () { props.onOpenKeypad(x); }}
      >
        <View className='v5-unskew'>
          <Text>{p.missing ? '补报价' : fmt(p.v, 2)}</Text>
          <Image className='v5-ico-sm' src={props.editIcon} mode='aspectFit' />
        </View>
      </View>
    </View>
  );
});

function Prices() {
  const [state, actions] = useStore();
  const router = useRouter();
  const [subTab, setSubTab] = useState(function () {
    const ui = getUiState();
    if (ui.pricesSubTab === 'fav' || (router && router.params && router.params.tab === 'fav')) return 'fav';
    return 'all';
  });
  const [q, setQ] = useState('');
  const [scope, setScope] = useState(''); // '' | 'core' | 'dir'
  const [category, setCategory] = useState('');
  const [kind, setKind] = useState('');
  const [skillId, setSkillId] = useState('');
  const [onlyMissing, setOnlyMissing] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [showBulk, setShowBulk] = useState(false);
  const [bulk, setBulk] = useState('');
  const [syncing, setSyncing] = useState(false);
  const [kpTarget, setKpTarget] = useState(null);
  const [dominoMsg, setDominoMsg] = useState('');
  const [marketCat, setMarketCat] = useState(getMarketCatalog);

  // 自选看板状态
  const [trendData, setTrendData] = useState(getTrendData);
  const [watchFilter, setWatchFilter] = useState('all'); // all | hit | material | product | other
  const [watchSort, setWatchSort] = useState('default'); // default | change | price
  const [detailKey, setDetailKey] = useState('');
  const [detailFallbackMeta, setDetailFallbackMeta] = useState(null);

  const meta = getThemeMeta(getTheme(state));
  const hapticsOn = state.settings && state.settings.haptics !== false;
  const stats = useMemo(function () {
    return statsOf(state, state.serverId);
  }, [state.items, state.serverId, state.prices, state.fixedPrices, state.marketPrices, state.marketMeta]);
  const spreads = useMemo(function () {
    return serverSpreads(state).slice(0, 5);
  }, [state.items, state.servers, state.prices, state.fixedPrices, state.marketPrices, state.marketMeta]);
  const marketFresh = isMarketFresh(state);
  const marketStamp = marketFresh ? Date.parse(state.marketMeta.priceUpdatedAt || '') : NaN;
  const seedStamp = Date.parse(DATA.meta.priceUpdatedAt || '');
  const priceStamp = Number.isFinite(marketStamp) ? marketStamp : seedStamp;
  const isStaleOver24h = Number.isFinite(priceStamp) && Date.now() - priceStamp > 24 * 3600 * 1000;
  const priceSource = marketFresh ? '云端行情' : (stats.quote ? '包内本服报价' : '包内示例');
  const categories = [{ id: '', name: '全部' }].concat(DATA.meta.categories || []);
  const skillNames = ['全部技艺'].concat(DATA.skills.map(function (s) { return s.name; }));
  const skillIdx = skillId ? DATA.skills.findIndex(function (s) { return s.id === skillId; }) + 1 : 0;
  const filterCount = (scope ? 1 : 0) + (category ? 1 : 0) + (kind ? 1 : 0) + (skillId ? 1 : 0) + (onlyMissing ? 1 : 0);

  const shareIcon = useMemo(function () { return getIconUri('share', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);
  const refreshIcon = useMemo(function () { return getIconUri('refresh', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);
  const searchIcon = useMemo(function () { return getIconUri('search', meta.muted, meta.iconStroke); }, [meta.muted, meta.iconStroke]);
  const filterIcon = useMemo(function () { return getIconUri('filter', filterCount ? meta.onPrimary : meta.ink, meta.iconStroke); }, [meta.onPrimary, meta.ink, meta.iconStroke, filterCount]);
  const editIcon = useMemo(function () { return getIconUri('edit', meta.primaryInk, meta.iconStroke); }, [meta.primaryInk, meta.iconStroke]);
  const starOnUri = useMemo(function () { return getStarIconUri(true, meta.onStar, meta.lineStrong, 2); }, [meta.onStar, meta.lineStrong]);
  const starOffUri = useMemo(function () { return getStarIconUri(false, 'none', meta.lineStrong, 2); }, [meta.lineStrong]);
  const starTabOnUri = useMemo(function () { return getStarIconUri(true, meta.onPrimary, meta.onPrimary, 1.8); }, [meta.onPrimary]);
  const starTabOffUri = useMemo(function () { return getStarIconUri(true, meta.star, meta.lineStrong, 1.8); }, [meta.star, meta.lineStrong]);

  // 同步外部跳转意图（如首页点自选盯盘直达自选/详卡）
  useEffect(function () {
    function syncUiIntent() {
      const ui = getUiState();
      if (ui.pricesSubTab === 'fav') {
        setSubTab('fav');
      } else if (ui.pricesSubTab === 'all') {
        setSubTab('all');
      }
      if (ui.pendingWatchKey) {
        const k = actions.consumePendingWatchKey();
        if (k) {
          setSubTab('fav');
          setDetailKey(k);
        }
      }
    }
    syncUiIntent();
    return subscribeUi(syncUiIntent);
  }, []);

  useEffect(function () {
    const unsub = subscribeTrends(function (d) { setTrendData(d); });
    loadTrendData(false).then(function () { setTrendData(getTrendData()); });
    return unsub;
  }, []);

  useEffect(function () {
    const unsub = subscribeMarketCatalog(function (c) { setMarketCat(c); });
    ensureMarketCatalog().then(function (c) { setMarketCat(c); });
    return unsub;
  }, []);

  useDidShow(function () {
    const ui = getUiState();
    if (ui.pricesSubTab === 'fav') setSubTab('fav');
    if (ui.pendingWatchKey) {
      const k = actions.consumePendingWatchKey();
      if (k) {
        setSubTab('fav');
        setDetailKey(k);
      }
    }
    if (!isCloudConfigured()) return;
    setTimeout(function () {
      syncRemotePrices(actions, false, getState());
      loadTrendData(false).then(function () { setTrendData(getTrendData()); });
    }, 350);
  });

  useEffect(function () { setLimit(PAGE_SIZE); }, [q, category, kind, skillId, onlyMissing, scope]);

  const watchlist = useMemo(function () {
    return buildWatchlist(state, trendData, meta);
  }, [
    state.serverId, state.favorites, state.prices, state.fixedPrices, state.stonePrices,
    state.marketPrices, state.stoneMarketPrices, state.marketMeta, state.items,
    trendData, marketCat, meta.up, meta.down, meta.primaryInk
  ]);

  const filteredWatch = useMemo(function () {
    const list = watchlist.items.filter(function (it) {
      if (watchFilter === 'hit') return !!it.alert;
      if (watchFilter === 'material') return it.group === 'material';
      if (watchFilter === 'product') return it.group === 'product';
      if (watchFilter === 'other') return it.group === 'other';
      return true;
    });
    if (watchSort === 'change') {
      return list.slice().sort(function (a, b) {
        const av = a.change24Pct == null ? -1e9 : Math.abs(a.change24Pct);
        const bv = b.change24Pct == null ? -1e9 : Math.abs(b.change24Pct);
        return bv - av;
      });
    }
    if (watchSort === 'price') {
      return list.slice().sort(function (a, b) {
        const av = a.price.missing ? -1 : a.price.v;
        const bv = b.price.missing ? -1 : b.price.v;
        return bv - av;
      });
    }
    return list;
  }, [watchlist.items, watchFilter, watchSort]);

  const detailItem = useMemo(function () {
    if (!detailKey) return null;
    const hit = watchlist.items.find(function (x) { return x.key === detailKey; });
    if (hit) return hit;
    return resolveWatchItem(state, detailKey, trendData, meta, detailFallbackMeta);
  }, [
    detailKey, detailFallbackMeta, watchlist.items, state.serverId, state.favorites, state.prices,
    state.fixedPrices, state.stonePrices, state.marketPrices, state.stoneMarketPrices,
    state.marketMeta, state.items, trendData, meta.up, meta.down, meta.primaryInk
  ]);

  const starterItems = useMemo(function () {
    const picks = [];
    ['羊皮', '兄弟宴', '银砂', '猫眼石'].forEach(function (nm) {
      const hit = (state.items || []).find(function (it) { return it.name === nm; });
      if (hit) picks.push({ key: 'item:' + hit.id, name: hit.name });
    });
    picks.push({ key: 'stone:6', name: '6级五行石' });
    return picks;
  }, [state.items]);

  const sortedItems = useMemo(function () {
    const coreIds = Object.create(null);
    const list = state.items.map(function (it) {
      coreIds[it.id] = true;
      const skName = skillOf(it.skillId).name;
      const catName = categoryName(it.category);
      const disambig = itemDisambigTag(state, it.id);
      return {
        it: it,
        isDir: false,
        p: priceForCalc(state, it.id, state.serverId),
        skName: skName,
        disambig: disambig,
        tierLabel: '',
        searchKey: (it.name + ' ' + skName + ' ' + catName + ' ' + disambig).toLowerCase()
      };
    });
    const dirItems = (marketCat && marketCat.items) || [];
    for (let i = 0; i < dirItems.length; i++) {
      const it = dirItems[i];
      if (!it || !it.id || coreIds[it.id]) continue;
      const catName = categoryName(it.category);
      const tierLabel = dirTierName(it.tier, marketCat);
      list.push({
        it: it,
        isDir: true,
        p: dirPriceOf(state, it, state.serverId, marketCat),
        skName: '行情目录',
        tierLabel: tierLabel,
        searchKey: (it.name + ' ' + catName + ' ' + (it.source || '')).toLowerCase()
      });
    }
    list.sort(function (a, b) {
      if (a.p.missing !== b.p.missing) return a.p.missing ? 1 : -1;
      return compareZh(a.it.name, b.it.name);
    });
    return list;
  }, [state.items, state.serverId, state.prices, state.fixedPrices, state.marketPrices, state.marketMeta, marketCat]);

  const allStats = useMemo(function () {
    let user = 0, fixed = 0, market = 0, quote = 0, seed = 0, missing = 0;
    for (let i = 0; i < sortedItems.length; i++) {
      const p = sortedItems[i].p;
      if (p.user) user++;
      else if (p.fixed) fixed++;
      else if (p.market) market++;
      else if (p.quote) quote++;
      else if (p.v > 0) seed++;
      else missing++;
    }
    return {
      total: sortedItems.length,
      user: user,
      fixed: fixed,
      market: market,
      quote: quote,
      quoted: market + quote + fixed,
      seed: seed,
      missing: missing
    };
  }, [sortedItems]);

  const coveragePct = allStats.total ? Math.round(((allStats.total - allStats.missing) / allStats.total) * 1000) / 10 : 100;
  const coverageBarPct = Math.max(4, Math.min(98, Math.round(coveragePct)));
  const dirCount = Math.max(0, sortedItems.length - state.items.length);

  const items = useMemo(function () {
    const needle = q ? q.toLowerCase() : '';
    return sortedItems.filter(function (x) {
      if (scope === 'core' && x.isDir) return false;
      if (scope === 'dir' && !x.isDir) return false;
      if (category && x.it.category !== category) return false;
      if (kind && x.it.kind !== kind) return false;
      if (skillId && (x.isDir || x.it.skillId !== skillId)) return false;
      if (onlyMissing && !x.p.missing) return false;
      if (needle && x.searchKey.indexOf(needle) === -1) return false;
      return true;
    });
  }, [sortedItems, q, category, kind, skillId, onlyMissing, scope]);

  const visible = items.slice(0, limit);

  useReachBottom(function () {
    if (subTab === 'all' && items.length > limit) {
      setLimit(function (n) { return Math.min(items.length, n + PAGE_SIZE); });
    }
  });

  function categoryName(id) {
    return categoryNameOf(id);
  }

  function switchSubTab(next) {
    vibrate('light', hapticsOn);
    setSubTab(next);
    actions.setPricesSubTab(next);
  }

  const toggleRowStar = useCallback(function (x) {
    vibrate('light', hapticsOn);
    const key = favKeyOf(x.isDir ? 'dir' : 'item', x.it.id);
    const added = x.isDir
      ? actions.toggleFavorite(key, dirMetaOf(x.it, state.serverId, marketCat))
      : actions.toggleFavorite(key);
    Taro.showToast({ title: added ? '已加入收藏关注' : '已取消收藏关注', icon: 'none' });
  }, [hapticsOn, state.serverId, marketCat]);

  const openRowKeypad = useCallback(function (x) {
    if (x.isDir) {
      const m = dirMetaOf(x.it, state.serverId, marketCat);
      const refBase = Number(m.quote) > 0 ? Number(m.quote) : (Number(m.base) > 0 ? Number(m.base) : 10);
      setKpTarget({
        kind: 'dir',
        id: x.it.id,
        name: x.it.name,
        base: refBase,
        meta: m
      });
      return;
    }
    setKpTarget({ kind: 'item', id: x.it.id, name: x.it.name });
  }, [state.serverId, marketCat]);

  const openRowDetail = useCallback(function (x) {
    vibrate('light', hapticsOn);
    if (x.isDir) {
      setDetailFallbackMeta(dirMetaOf(x.it, state.serverId, marketCat));
      setDetailKey(favKeyOf('dir', x.it.id));
      return;
    }
    setDetailFallbackMeta(null);
    setDetailKey(favKeyOf('item', x.it.id));
  }, [hapticsOn, state.serverId, marketCat]);

  const openWatchDetail = useCallback(function (key) {
    vibrate('light', hapticsOn);
    setDetailKey(key);
  }, [hapticsOn]);

  function cycleWatchSort() {
    vibrate('light', hapticsOn);
    const idx = WATCH_SORTS.findIndex(function (s) { return s.id === watchSort; });
    const next = WATCH_SORTS[(idx + 1) % WATCH_SORTS.length];
    setWatchSort(next.id);
    Taro.showToast({ title: '排序：' + next.label, icon: 'none' });
  }

  async function syncNow() {
    if (syncing) return;
    if (!isCloudConfigured()) {
      Taro.showToast({ title: '未配置云环境', icon: 'none' });
      return;
    }
    setSyncing(true);
    Taro.showLoading({ title: '同步行情...' });
    const res = await syncRemotePrices(actions, true, getState());
    if (subTab === 'fav') {
      await loadTrendData(true);
      setTrendData(getTrendData());
    }
    Taro.hideLoading();
    setSyncing(false);
    if (res.ok && res.stale) Taro.showToast({ title: '云端较旧，已用包内价', icon: 'none' });
    else if (res.ok) Taro.showToast({ title: res.updatedAt ? '行情已更新' : '已是最新', icon: 'none' });
    else if (res.skipped) Taro.showToast({ title: '未配置云环境', icon: 'none' });
    else Taro.showToast({ title: res.error || '同步失败', icon: 'none' });
  }

  function onPriceSaved(target) {
    if (!target || target.kind !== 'item') return;
    const nextState = getState();
    const sorted = rowsOf(nextState, { serverId: nextState.serverId, basis: nextState.settings.basis })
      .filter(function (r) { return !r.calc.missing && r.calc.perEnergy != null; })
      .sort(function (a, b) { return b.calc.perEnergy - a.calc.perEnergy; });
    if (sorted[0]) {
      setDominoMsg('全站已重算 · 当前榜首：' + sorted[0].recipe.name + ' (' + fmt(sorted[0].calc.perEnergy, 2) + ' 金/点)');
    }
  }

  function applyBulk() {
    const res = actions.importPrices(bulk, state.serverId, marketCat && marketCat.items);
    if (!res.applied && !res.unmatched.length && !res.invalid.length) {
      Taro.showToast({ title: '没有可导入的内容', icon: 'none' });
      return;
    }
    vibrate('medium', hapticsOn);
    let msg = '导入 ' + res.applied + ' 项';
    if (res.unmatched.length) msg += '，未匹配 ' + res.unmatched.length + ' 项';
    if (res.invalid.length) msg += '，格式错误 ' + res.invalid.length + ' 行';
    Taro.showToast({ title: msg, icon: 'none' });
    if (res.applied) { setBulk(''); setShowBulk(false); }
  }

  function copyCsv() {
    const lines = ['物品名,本服价格,来源,分类,技艺'];
    items.forEach(function (x) {
      const p = x.p;
      const source = p.missing ? '缺价' : p.user ? '已校准' : p.fixed ? '固定价' : p.market ? '云端' : p.quote ? '本服报价' : '示例';
      lines.push([x.it.name, p.missing ? '' : p.v, source, categoryName(x.it.category), x.skName].join(','));
    });
    Taro.setClipboardData({ data: lines.join('\n') });
    Taro.showToast({ title: '已复制 ' + items.length + ' 行 CSV', icon: 'none' });
  }

  function sourceBadge(p) {
    if (p.missing) return { text: '缺价', cls: 'neg' };
    if (p.user) return { text: '已核', cls: 'stamp' };
    if (p.fixed) return { text: '固定', cls: 'gold' };
    if (p.market) return { text: '云端', cls: 'info' };
    if (p.quote) return { text: '报价', cls: 'info' };
    return { text: '示例', cls: 'warn' };
  }

  function resetFilter() { setScope(''); setCategory(''); setKind(''); setSkillId(''); setOnlyMissing(false); }

  usePageShare(function () {
    if (subTab === 'fav') return buildWatchlistSharePayload(state);
    const server = findServer(state, state.serverId) || { name: '本服' };
    return {
      title: '【' + server.name + '】苍生铸世实时物价行情 · ' + sortedItems.length + (dirCount > 0 ? ' 项全目录物品' : ' 项核心物品'),
      path: buildPath('/pages/prices/index', { server: state.serverId })
    };
  });

  const curSortObj = WATCH_SORTS.find(function (s) { return s.id === watchSort; }) || WATCH_SORTS[0];

  return (
    <View className='v5-page'>
      <StageHeader
        right={
          <View style={{ display: 'flex', alignItems: 'center', gap: '10rpx' }}>
            <ShareButton
              className='v5-nav-icon v5-press'
              id={subTab === 'fav' ? 'share-watchlist-top' : 'share-prices-top'}
              scene={subTab === 'fav' ? 'watchlist' : undefined}
            >
              <View className='v5-unskew'>
                <Image className='v5-ico' src={shareIcon} mode='aspectFit' />
              </View>
            </ShareButton>
            <View className='v5-nav-icon v5-press' onClick={syncNow}>
              <View className='v5-unskew'>
                <Image className='v5-ico' src={refreshIcon} mode='aspectFit' />
              </View>
            </View>
          </View>
        }
      />

      {/* 方案 A 核心双栏切换：全部物价 | ★ 自选收藏 */}
      <Seg
        silent
        style={{ marginBottom: '18rpx' }}
        value={subTab}
        options={[
          { value: 'all', label: '全部物价 (' + sortedItems.length + ')' },
          { value: 'fav', label: '收藏关注 (' + watchlist.summary.total + ')', icon: subTab === 'fav' ? starTabOnUri : starTabOffUri }
        ]}
        onChange={switchSubTab}
      />

      {subTab === 'fav' ? (
        <View>
          {/* 收藏关注汇总焦点卡 */}
          <View className='v5-card-featured'>
            <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '14rpx' }}>
              <View style={{ flex: 1, minWidth: 0 }}>
                <View style={{ display: 'flex', alignItems: 'center', gap: '10rpx', flexWrap: 'wrap' }}>
                  <Text className='v5-title-lg'>我的收藏关注</Text>
                  {watchlist.summary.hitCount > 0 ? (
                    <Text className='v5-pill pos'><Text className='v5-unskew'>{watchlist.summary.hitCount} 项达好价!</Text></Text>
                  ) : null}
                </View>
                <Text className='v5-num' style={{ display: 'block', fontSize: '24rpx', fontWeight: 700, color: 'var(--ink-2)', marginTop: '8rpx' }}>
                  {watchlist.summary.total > 0
                    ? ('24h：↑' + watchlist.summary.upCount + ' 涨 · ↓' + watchlist.summary.downCount + ' 跌 · ' + watchlist.summary.flatCount + ' 平 · ' + priceSource)
                    : '覆盖 561 核心物品 + 1–8 级五行石 + 556 目录物品'}
                </Text>
              </View>
              {watchlist.items.length > 0 ? (
                <ShareButton className='v5-act-pill v5-press' id='share-watchlist-btn' scene='watchlist'>
                  <Text className='v5-unskew'>分享清单</Text>
                </ShareButton>
              ) : null}
            </View>
          </View>

          {watchlist.items.length > 0 ? (
            <View>
              {/* 筛选与排序条 */}
              <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10rpx', marginBottom: '14rpx' }}>
                <View className='v5-chip-row' style={{ flex: 1 }}>
                  <View className={'v5-chip' + (watchFilter === 'all' ? ' on' : '')} style={{ minHeight: '56rpx', padding: '0 18rpx' }} onClick={function () { setWatchFilter('all'); }}>
                    <Text className='v5-unskew'>全部 {watchlist.summary.total}</Text>
                  </View>
                  {watchlist.summary.hitCount > 0 ? (
                    <View className={'v5-chip' + (watchFilter === 'hit' ? ' on' : '')} style={{ minHeight: '56rpx', padding: '0 18rpx' }} onClick={function () { setWatchFilter('hit'); }}>
                      <Text className='v5-unskew'>好价 {watchlist.summary.hitCount}</Text>
                    </View>
                  ) : null}
                  {watchlist.summary.matCount > 0 ? (
                    <View className={'v5-chip' + (watchFilter === 'material' ? ' on' : '')} style={{ minHeight: '56rpx', padding: '0 18rpx' }} onClick={function () { setWatchFilter('material'); }}>
                      <Text className='v5-unskew'>材料 {watchlist.summary.matCount}</Text>
                    </View>
                  ) : null}
                  {watchlist.summary.prodCount > 0 ? (
                    <View className={'v5-chip' + (watchFilter === 'product' ? ' on' : '')} style={{ minHeight: '56rpx', padding: '0 18rpx' }} onClick={function () { setWatchFilter('product'); }}>
                      <Text className='v5-unskew'>成品 {watchlist.summary.prodCount}</Text>
                    </View>
                  ) : null}
                  {watchlist.summary.otherCount > 0 ? (
                    <View className={'v5-chip' + (watchFilter === 'other' ? ' on' : '')} style={{ minHeight: '56rpx', padding: '0 18rpx' }} onClick={function () { setWatchFilter('other'); }}>
                      <Text className='v5-unskew'>石/目录 {watchlist.summary.otherCount}</Text>
                    </View>
                  ) : null}
                </View>
                <View className='v5-act-pill v5-press' onClick={cycleWatchSort}>
                  <Text className='v5-unskew'>排序：{curSortObj.label} ▾</Text>
                </View>
              </View>

              {/* 自选物价盯盘卡列表 */}
              {filteredWatch.map(function (it) {
                return (
                  <WatchCardRow
                    key={it.key}
                    item={it}
                    editIcon={editIcon}
                    onOpenDetail={openWatchDetail}
                    onEditPrice={setKpTarget}
                  />
                );
              })}

              {!filteredWatch.length ? (
                <Empty title='当前筛选下暂无自选物品' desc='切换「全部」分类或为收藏物品设置心理价位提醒。' />
              ) : null}
            </View>
          ) : (
            <View className='v5-card' style={{ textAlign: 'center', padding: '36rpx 24rpx' }}>
              <Text className='v5-title-md'>还没有收藏任何物品</Text>
              <Text className='v2-tiny' style={{ marginTop: '10rpx' }}>
                点击任意物品左侧星标即可加入关注，支持设置心理好价提醒。
              </Text>
              <View className='v5-chip-row' style={{ justifyContent: 'center', marginTop: '20rpx' }}>
                {starterItems.map(function (st) {
                  return (
                    <View
                      key={st.key}
                      className='v5-chip v5-press'
                      onClick={function () {
                        vibrate('light', hapticsOn);
                        actions.toggleFavorite(st.key);
                        Taro.showToast({ title: '已收藏「' + st.name + '」', icon: 'none' });
                      }}
                    >
                      <Text className='v5-unskew'>＋ {st.name}</Text>
                    </View>
                  );
                })}
              </View>
              <View className='v5-btn v5-btn-block v5-press' style={{ marginTop: '24rpx' }} onClick={function () { switchSubTab('all'); }}>
                <Text className='v5-unskew-lg'>去全部物价点星挑选</Text>
              </View>
            </View>
          )}

          <DataNote extra={'自选数据存于本机 · 行情 ' + fmtTime(priceStamp)} />
        </View>
      ) : (
        <View>
          {/* 行情覆盖率游标卡尺焦点卡 */}
          <View className='v5-card-featured'>
            <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '14rpx' }}>
              <View style={{ flex: 1, minWidth: 0 }}>
                <View style={{ display: 'flex', alignItems: 'center', gap: '8rpx', flexWrap: 'wrap' }}>
                  <Text style={{ fontSize: '24rpx', fontWeight: 800, color: 'var(--primary-ink)' }}>
                    本服交易行行情 · {priceSource}
                  </Text>
                  {isStaleOver24h ? (
                    <Text className='v5-pill warn'><Text className='v5-unskew'>超24h未更新</Text></Text>
                  ) : null}
                </View>
                <Text className='v5-title-lg v5-num' style={{ marginTop: '6rpx' }}>
                  覆盖率 {coveragePct}%
                </Text>
                <Text className='v5-muted v5-num' style={{ display: 'block', marginTop: '4rpx' }}>
                  已核 {allStats.user} · 报价 {allStats.quoted} · 缺价 {allStats.missing} · {fmtTime(priceStamp)}
                </Text>
              </View>
              <View
                className={'v5-chip v5-press' + (onlyMissing ? ' on' : allStats.missing ? ' danger' : '')}
                onClick={function () { vibrate('light', hapticsOn); setOnlyMissing(!onlyMissing); }}
              >
                <Text className='v5-unskew'>{onlyMissing ? '只看缺价' : '缺价 ' + allStats.missing}</Text>
              </View>
            </View>

            <View className='v5-caliper-bar' style={{ marginTop: '16rpx' }}>
              <View className='v5-caliper-track'>
                <View className='v5-caliper-ok' style={{ width: coverageBarPct + '%' }} />
                {coverageBarPct < 100 ? (
                  <View className='v5-caliper-warn' style={{ left: coverageBarPct + '%', width: (100 - coverageBarPct) + '%' }} />
                ) : null}
              </View>
              <View className='v5-caliper-pin' style={{ left: coverageBarPct + '%' }}>
                <View className='v5-caliper-pin-stem' />
                <View className='v5-caliper-pin-head' />
              </View>
            </View>

            {dominoMsg ? (
              <View
                className='v4-kp-impact'
                style={{ marginTop: '16rpx' }}
                onClick={function () { setDominoMsg(''); }}
              >
                {dominoMsg}
              </View>
            ) : null}
          </View>

          {/* 搜索与筛选 */}
          <View className='v5-search'>
            <Image className='v5-ico' src={searchIcon} mode='aspectFit' />
            <Input
              className='v2-input'
              value={q}
              placeholder='搜索物品名称或技艺'
              placeholderStyle={'color:' + meta.muted}
              onInput={function (e) { setQ(e.detail.value); }}
            />
            {q ? (
              <View className='v5-search-clear v5-press' onClick={function () { setQ(''); }}>
                <Text>×</Text>
              </View>
            ) : null}
            <View className={'v2-filter-btn v5-press' + (filterCount ? ' on' : '')} onClick={function () { setShowFilter(true); }}>
              <View className='v5-unskew'>
                <Image className='v5-ico-sm' src={filterIcon} mode='aspectFit' />
                <Text>筛选{filterCount ? '·' + filterCount : ''}</Text>
              </View>
            </View>
          </View>

          <View className='v5-sec-h'>
            <Text className='v5-sec-t'>物品价格 ({items.length})</Text>
            <View style={{ display: 'flex', gap: '10rpx' }}>
              <View className='v5-act-pill v5-press' onClick={function () { setShowBulk(true); }}>
                <Text className='v5-unskew'>批量录入</Text>
              </View>
              <View className='v5-act-pill v5-press' onClick={copyCsv}>
                <Text className='v5-unskew'>导出 CSV</Text>
              </View>
            </View>
          </View>

          <View className='v5-card' style={{ padding: '8rpx 22rpx' }}>
            {visible.map(function (x) {
              const key = favKeyOf(x.isDir ? 'dir' : 'item', x.it.id);
              return (
                <PriceItemRow
                  key={key}
                  entry={x}
                  starred={isFavorited(state, key)}
                  starOnUri={starOnUri}
                  starOffUri={starOffUri}
                  editIcon={editIcon}
                  onToggleStar={toggleRowStar}
                  onOpenDetail={openRowDetail}
                  onOpenKeypad={openRowKeypad}
                />
              );
            })}
          </View>

          {!visible.length ? <Empty title='没有匹配的物品' desc='换个关键词或清空筛选。' /> : null}
          {items.length > visible.length ? (
            <View className='v5-btn v5-btn-soft v5-btn-block v5-press' style={{ marginTop: '14rpx' }} onClick={function () { setLimit(limit + PAGE_SIZE); }}>
              <Text className='v5-unskew-lg'>加载更多 · {visible.length} / {items.length}</Text>
            </View>
          ) : null}

          {spreads.length ? (
            <View>
              <View className='v5-sec-h'>
                <Text className='v5-sec-t'>跨服价差 Top 5</Text>
                {IS_WEAPP ? <Text className='v5-sec-s' onClick={function () { Taro.navigateTo({ url: '/analytics/pages/server-trends/index' }); }}>17服趋势 ›</Text> : null}
              </View>
              <View className='v5-card' style={{ padding: '8rpx 22rpx' }}>
                {spreads.map(function (s) {
                  return (
                    <View
                      className='v5-row v5-press'
                      key={s.item.id}
                      onClick={function () {
                        vibrate('light', hapticsOn);
                        setDetailFallbackMeta(null);
                        setDetailKey(favKeyOf('item', s.item.id));
                      }}
                    >
                      <View className='v5-row-main'>
                        <Text className='v5-row-nm'>{s.item.name}</Text>
                        <Text className='v5-row-ds'>{s.min.server.name} {fmt(s.min.price, 2)} → {s.max.server.name} {fmt(s.max.price, 2)}</Text>
                      </View>
                      <Text className='v5-num v5-pos' style={{ fontSize: '28rpx', fontWeight: 900 }}>{fmtPct(s.ratio, 1)}</Text>
                    </View>
                  );
                })}
              </View>
            </View>
          ) : null}

          <DataNote extra={'行情 ' + fmtTime(priceStamp) + ' · ' + priceSource} />
        </View>
      )}

      <Sheet
        open={showFilter}
        title='筛选物品'
        onClose={function () { setShowFilter(false); }}
        footer={[
          <View key='reset' className='v5-btn v5-btn-soft v5-press' style={{ flex: 1 }} onClick={resetFilter}>
            <Text className='v5-unskew-lg'>清空筛选</Text>
          </View>,
          <View key='ok' className='v5-btn v5-press' style={{ flex: 1.6 }} onClick={function () { setShowFilter(false); }}>
            <Text className='v5-unskew-lg'>查看 {items.length} 项</Text>
          </View>
        ]}
      >
        {dirCount > 0 ? (
          <View>
            <View className='v2-tiny' style={{ marginBottom: '10rpx' }}>范围</View>
            <View className='v5-chip-row' style={{ marginBottom: '18rpx' }}>
              {[
                { v: '', t: '全部 (' + sortedItems.length + ')' },
                { v: 'core', t: '生活技艺 (' + state.items.length + ')' },
                { v: 'dir', t: '扩展目录 (' + dirCount + ')' }
              ].map(function (sc) {
                return (
                  <View key={sc.v || 'all'} className={'v5-chip' + (scope === sc.v ? ' on' : '')} onClick={function () { setScope(sc.v); }}>
                    <Text className='v5-unskew'>{sc.t}</Text>
                  </View>
                );
              })}
            </View>
          </View>
        ) : null}
        <View className='v2-tiny' style={{ marginBottom: '10rpx' }}>分类</View>
        <View className='v5-chip-row'>
          {categories.map(function (c) {
            return (
              <View key={c.id || 'all'} className={'v5-chip' + (category === c.id ? ' on' : '')} onClick={function () { setCategory(c.id); }}>
                <Text className='v5-unskew'>{c.name}</Text>
              </View>
            );
          })}
        </View>
        <View className='v2-tiny' style={{ margin: '18rpx 0 10rpx' }}>类型 / 技艺</View>
        <View className='v5-chip-row'>
          {[{ v: '', t: '全部' }, { v: 'material', t: '材料' }, { v: 'product', t: '成品' }].map(function (k) {
            return (
              <View key={k.v || 'all'} className={'v5-chip' + (kind === k.v ? ' on' : '')} onClick={function () { setKind(k.v); }}>
                <Text className='v5-unskew'>{k.t}</Text>
              </View>
            );
          })}
        </View>
        <View style={{ marginTop: '14rpx' }}>
          <Picker mode='selector' range={skillNames} value={skillIdx}
            onChange={function (e) { const i = Number(e.detail.value); setSkillId(i ? DATA.skills[i - 1].id : ''); }}>
            <View className='picker'>
              <Text>{skillIdx ? DATA.skills[skillIdx - 1].name : '全部技艺'}</Text>
              <Text className='arrow'>▾</Text>
            </View>
          </Picker>
        </View>
        <View style={{ marginTop: '18rpx' }}>
          <Toggle label='仅看缺价物品' value={onlyMissing} onChange={setOnlyMissing} />
        </View>
      </Sheet>

      <Sheet
        open={showBulk}
        title='批量录入价格'
        onClose={function () { setShowBulk(false); }}
        footer={<View className='v5-btn v5-btn-block v5-press' onClick={applyBulk}><Text className='v5-unskew-lg'>解析并应用</Text></View>}
      >
        <View className='v2-tiny' style={{ marginBottom: '10rpx' }}>每行一个「物品名 价格」，支持空格、逗号或制表符分隔。</View>
        <Textarea
          className='textarea'
          value={bulk}
          placeholder={'例：\n粗铁矿 12.5\n银砂 85'}
          placeholderStyle={'color:' + meta.muted}
          maxlength={20000}
          onInput={function (e) { setBulk(e.detail.value); }}
        />
      </Sheet>

      <WatchDetailSheet
        open={!!detailItem && !kpTarget}
        item={detailItem}
        onClose={function () { setDetailKey(''); setDetailFallbackMeta(null); }}
        onEditPrice={function (target) { setKpTarget(target); }}
      />

      <PriceKeypadSheet
        open={!!kpTarget}
        target={kpTarget}
        onClose={function () { setKpTarget(null); }}
        onSaved={onPriceSaved}
      />
      <BasketBar />
      <BackTop />
    </View>
  );
}

export default withTheme(Prices);
