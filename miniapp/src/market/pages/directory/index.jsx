import './index.css';
import withTheme from '../../../components/withTheme';
import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, Image, Input, ScrollView } from '@tarojs/components';
import Taro, { useReachBottom } from '@tarojs/taro';
import StageHeader from '../../../components/StageHeader';
import BasketBar from '../../../components/BasketBar';
import BackTop from '../../../components/BackTop';
import ShareButton from '../../../components/ShareButton';
import PriceKeypadSheet from '../../../components/PriceKeypadSheet';
import WatchDetailSheet from '../../../components/WatchDetailSheet';
import Empty from '../../../components/Empty';
import { useStore } from '../../../store';
import { findServer } from '../../../shared/engine';
import { fmt } from '../../../shared/format';
import { vibrate } from '../../../shared/haptics';
import { getTheme, getThemeMeta } from '../../../shared/theme';
import { getIconUri, getStarIconUri } from '../../../shared/icons';
import { favKeyOf, isFavorited, resolveWatchItem } from '../../../shared/watchlist';
import {
  getMarketCatalog, ensureMarketCatalog, subscribeMarketCatalog, isMarketCatalogReady,
  dirPriceOf, dirMetaOf, dirCategoryName, dirTierName
} from '../../../shared/marketCatalog';
import { syncRemotePrices } from '../../../shared/remotePrices';
import { isCloudConfigured } from '../../../shared/cloudConfig';
import { usePageShare, buildPath } from '../../../shared/share';

const PAGE_SIZE = 50;

function sourceOf(state, serverId, item, catalog) {
  const p = dirPriceOf(state, item, serverId, catalog);
  if (p.missing) return { v: null, label: '缺价', cls: 'neg' };
  if (p.user) return { v: p.v, label: '已核', cls: 'stamp' };
  if (p.market) return { v: p.v, label: '云端', cls: 'info' };
  if (p.quote) return { v: p.v, label: '报价', cls: 'info' };
  return { v: p.v, label: '示例', cls: 'warn' };
}

const DirectoryRow = memo(function DirectoryRow(props) {
  const item = props.item;
  const priceVal = props.priceVal;
  const starred = props.starred;
  return (
    <View className='v5-row'>
      <View
        className={'v5-star-btn v5-press' + (starred ? ' on' : '')}
        onClick={function () { props.onToggleStar(item); }}
      >
        <View className='v5-unskew'>
          <Image className='v5-ico-sm' src={starred ? props.starOnUri : props.starOffUri} mode='aspectFit' />
        </View>
      </View>
      <View className='v5-row-main' onClick={function () { props.onOpenDetail(item); }}>
        <View style={{ display: 'flex', alignItems: 'center', gap: '8rpx' }}>
          <Text className='v5-row-nm'>{item.name}</Text>
          <Text className={'v5-pill ' + props.priceCls}><Text className='v5-unskew'>{props.priceLabel}</Text></Text>
        </View>
        <Text className='v5-row-ds'>{props.catName} · {props.tierLabel} · {item.source || '交易行目录'}</Text>
      </View>
      <View
        className={'v5-price-pill v5-press' + (priceVal == null ? ' missing' : '')}
        onClick={function () { props.onOpenKeypad(item); }}
      >
        <View className='v5-unskew'>
          <Text>{priceVal == null ? '填价' : fmt(priceVal, 2)}</Text>
          <Image className='v5-ico-sm' src={props.editIcon} mode='aspectFit' />
        </View>
      </View>
    </View>
  );
});

function Directory() {
  const [state, actions] = useStore();
  const [catalog, setCatalog] = useState(getMarketCatalog);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('all');
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [kpTarget, setKpTarget] = useState(null);
  const [detailMeta, setDetailMeta] = useState(null);
  const [syncing, setSyncing] = useState(false);

  useEffect(function () {
    let alive = true;
    const unsub = subscribeMarketCatalog(function (next) {
      if (alive) setCatalog(next);
    });
    if (!isMarketCatalogReady()) {
      ensureMarketCatalog().then(function (loaded) {
        if (alive && loaded) setCatalog(loaded);
      });
    }
    return function () {
      alive = false;
      unsub();
    };
  }, []);

  const serverId = state.serverId;
  const server = findServer(state, serverId);
  const userMap = (state.prices && state.prices[serverId]) || {};
  const hapticsOn = state.settings && state.settings.haptics !== false;
  const themeMeta = getThemeMeta(getTheme(state));
  const shareIcon = useMemo(function () { return getIconUri('share', themeMeta.ink, themeMeta.iconStroke); }, [themeMeta.ink, themeMeta.iconStroke]);
  const refreshIcon = useMemo(function () { return getIconUri('refresh', themeMeta.ink, themeMeta.iconStroke); }, [themeMeta.ink, themeMeta.iconStroke]);
  const searchIcon = useMemo(function () { return getIconUri('search', themeMeta.muted, themeMeta.iconStroke); }, [themeMeta.muted, themeMeta.iconStroke]);
  const editIcon = useMemo(function () { return getIconUri('edit', themeMeta.primaryInk, themeMeta.iconStroke); }, [themeMeta.primaryInk, themeMeta.iconStroke]);
  const starOnUri = useMemo(function () { return getStarIconUri(true, themeMeta.onStar, themeMeta.lineStrong, 2); }, [themeMeta.onStar, themeMeta.lineStrong]);
  const starOffUri = useMemo(function () { return getStarIconUri(false, 'none', themeMeta.lineStrong, 2); }, [themeMeta.lineStrong]);

  const indexedItems = useMemo(function () {
    return (catalog.items || []).map(function (item) {
      const catName = dirCategoryName(item.category, catalog);
      return {
        item: item,
        catName: catName,
        tierLabel: dirTierName(item.tier, catalog) || (item.tier + ' 品'),
        hay: (item.name + ' ' + catName + ' ' + (item.source || '')).toLowerCase()
      };
    });
  }, [catalog]);

  const toggleDirStar = useCallback(function (item) {
    vibrate('light', hapticsOn);
    const added = actions.toggleFavorite(favKeyOf('dir', item.id), dirMetaOf(item, serverId, catalog));
    Taro.showToast({ title: added ? '已加入收藏关注' : '已取消收藏关注', icon: 'none' });
  }, [actions, hapticsOn, serverId, catalog]);

  const openKeypad = useCallback(function (item) {
    const meta = dirMetaOf(item, serverId, catalog);
    const refBase = Number(meta.quote) > 0 ? Number(meta.quote) : (Number(meta.base) > 0 ? Number(meta.base) : 10);
    setKpTarget({
      kind: 'dir',
      id: item.id,
      name: item.name,
      base: refBase,
      meta: meta
    });
  }, [serverId, catalog]);

  const openDetail = useCallback(function (item) {
    setDetailMeta(dirMetaOf(item, serverId, catalog));
  }, [serverId, catalog]);

  async function syncNow() {
    if (syncing) return;
    if (!isCloudConfigured()) {
      Taro.showToast({ title: '已使用包内本服行情', icon: 'none' });
      return;
    }
    setSyncing(true);
    Taro.showLoading({ title: '同步行情...' });
    const res = await syncRemotePrices(actions, true, state);
    Taro.hideLoading();
    setSyncing(false);
    if (res.ok && res.stale) Taro.showToast({ title: '云端较旧，已用包内价', icon: 'none' });
    else if (res.ok) Taro.showToast({ title: '行情已更新', icon: 'none' });
    else Taro.showToast({ title: res.error || '同步失败', icon: 'none' });
  }

  usePageShare(function () {
    const serverName = (server && server.name) || '本服';
    return {
      title: '【' + serverName + '】家园 / 强化 / 消耗品全目录查价 · 精力做什么',
      path: buildPath('/market/pages/directory/index', { server: serverId })
    };
  });

  useEffect(function () { setLimit(PAGE_SIZE); }, [q, category]);

  const filtered = useMemo(function () {
    const keyword = q.trim().toLowerCase();
    const out = [];
    for (let i = 0; i < indexedItems.length; i++) {
      const entry = indexedItems[i];
      const item = entry.item;
      if (category === 'fav') {
        if (!isFavorited(state, favKeyOf('dir', item.id))) continue;
      } else if (category !== 'all' && item.category !== category) {
        continue;
      }
      if (keyword && entry.hay.indexOf(keyword) === -1) continue;
      out.push({ entry: entry, p: sourceOf(state, serverId, item, catalog) });
    }
    out.sort(function (a, b) {
      const am = a.p.v == null;
      const bm = b.p.v == null;
      if (am !== bm) return am ? 1 : -1;
      return 0;
    });
    return out;
  }, [indexedItems, catalog, q, category, serverId, state.favorites, state.prices, state.marketPrices, state.marketMeta]);

  const visible = filtered.slice(0, limit);
  useReachBottom(function () {
    if (filtered.length > limit) {
      setLimit(function (n) { return Math.min(filtered.length, n + PAGE_SIZE); });
    }
  });
  const userCount = useMemo(function () {
    let n = 0;
    (catalog.items || []).forEach(function (item) {
      const p = userMap[item.id];
      if (p && Number.isFinite(Number(p.v))) n++;
    });
    return n;
  }, [catalog, userMap]);

  const detailItem = useMemo(function () {
    if (!detailMeta) return null;
    return resolveWatchItem(state, favKeyOf('dir', detailMeta.id), null, themeMeta, detailMeta);
  }, [
    detailMeta, state.serverId, state.prices, state.fixedPrices, state.marketPrices, state.marketMeta,
    state.favorites, state.items, state.recipes, state.stonePrices, state.stoneMarketPrices, state.settings,
    themeMeta.up, themeMeta.down, themeMeta.primaryInk
  ]);

  const chips = useMemo(function () {
    return [{ id: 'all', name: '全部' }, { id: 'fav', name: '★ 已关注' }].concat(catalog.categories || []);
  }, [catalog.categories]);

  const ready = !!(catalog && Array.isArray(catalog.items) && catalog.items.length);

  return (
    <View className='v5-page'>
      <StageHeader
        back
        title='行情目录'
        right={
          <View style={{ display: 'flex', alignItems: 'center', gap: '10rpx' }}>
            <ShareButton className='v5-nav-icon v5-press'>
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

      {!ready ? (
        <View className='v5-card-featured' style={{ padding: '36rpx 24rpx', textAlign: 'center' }}>
          <Text className='v5-title-md'>正在加载全目录行情…</Text>
          <Text className='v2-tiny' style={{ marginTop: '8rpx' }}>首次挂载分包目录后即时展示 556 项家园与强化物品</Text>
        </View>
      ) : (
        <View>
          <View className='v5-card'>
            <View className='v5-search'>
              <Image className='v5-ico' src={searchIcon} mode='aspectFit' />
              <Input
                className='v2-input'
                value={q}
                placeholder='搜索物品名称或分类'
                placeholderStyle={'color:' + themeMeta.muted}
                onInput={function (e) { setQ(e.detail.value); }}
              />
              {q ? (
                <View className='v5-search-clear v5-press' onClick={function () { setQ(''); }}>
                  <Text>×</Text>
                </View>
              ) : null}
            </View>
            <ScrollView scrollX className='market-chips-scroll' showScrollbar={false}>
              <View className='market-chips'>
                {chips.map(function (c) {
                  return (
                    <View
                      key={c.id}
                      className={'v5-chip v5-press' + (category === c.id ? ' on' : '')}
                      style={{ minHeight: '56rpx', padding: '0 20rpx' }}
                      onClick={function () { setCategory(c.id); }}
                    >
                      <Text className='v5-unskew'>{c.name}</Text>
                    </View>
                  );
                })}
              </View>
            </ScrollView>
          </View>

          <View className='v5-sec-h'>
            <Text className='v5-sec-t'>目录物品 ({filtered.length})</Text>
            {userCount > 0 ? <Text className='v5-sec-s'>已核 {userCount} 项</Text> : null}
          </View>

          <View className='v5-card' style={{ padding: '6rpx 22rpx' }}>
            {visible.length ? visible.map(function (row) {
              const entry = row.entry;
              const item = entry.item;
              const starred = isFavorited(state, favKeyOf('dir', item.id));
              return (
                <DirectoryRow
                  key={item.id}
                  item={item}
                  priceVal={row.p.v}
                  priceLabel={row.p.label}
                  priceCls={row.p.cls}
                  catName={entry.catName}
                  tierLabel={entry.tierLabel}
                  starred={starred}
                  starOnUri={starOnUri}
                  starOffUri={starOffUri}
                  editIcon={editIcon}
                  onToggleStar={toggleDirStar}
                  onOpenDetail={openDetail}
                  onOpenKeypad={openKeypad}
                />
              );
            }) : <Empty title='没有匹配的物品' desc='换一个关键词或分类；也可以先清空搜索。' />}
          </View>

          {filtered.length > visible.length ? (
            <View className='v5-btn v5-btn-soft v5-btn-block v5-press' style={{ marginTop: '14rpx' }} onClick={function () { setLimit(limit + PAGE_SIZE); }}>
              <Text className='v5-unskew-lg'>加载更多 · {visible.length} / {filtered.length}</Text>
            </View>
          ) : null}
        </View>
      )}

      <WatchDetailSheet
        open={!!detailItem && !kpTarget}
        item={detailItem}
        onClose={function () { setDetailMeta(null); }}
        onEditPrice={function (target) { setKpTarget(target); }}
      />

      <PriceKeypadSheet
        open={!!kpTarget}
        target={kpTarget}
        onClose={function () { setKpTarget(null); }}
      />
      <BasketBar />
      <BackTop subPage />
    </View>
  );
}

export default withTheme(Directory);
