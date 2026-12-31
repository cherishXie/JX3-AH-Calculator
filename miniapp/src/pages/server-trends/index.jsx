import { useEffect, useMemo, useState } from 'react';
import { View, Text, Image, ScrollView, Input } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import StageHeader from '../../components/StageHeader';
import StatGrid from '../../components/StatGrid';
import Seg from '../../components/Seg';
import Empty from '../../components/Empty';
import DataNote from '../../components/DataNote';
import { useStore } from '../../store';
import { loadTrendData, getTrendData, getTrendMeta, subscribeTrends } from '../../shared/trends';
import { buildServerTrends, buildItemTrends, serverItems, prewarmServerTrends } from '../../shared/serverTrends';
import { isFavorited } from '../../shared/watchlist';
import { fmt, fmtPct } from '../../shared/format';
import { getTheme, getThemeMeta } from '../../shared/theme';
import { getIconUri } from '../../shared/icons';
import { usePageShare, buildPath } from '../../shared/share';
import withTheme from '../../components/withTheme';

const IS_WEAPP = process.env.TARO_ENV === 'weapp';

const RANGE_OPTIONS = [
  { value: 'today', label: '今日' },
  { value: '3d', label: '近 3 日' },
  { value: '7d', label: '近 7 日' }
];
const RECENT_KEY = 'jx3-mp-server-items-v1';
const QUICK_NAMES = ['羊皮', '骨头', '猫眼石', '鱼肉'];

function pct(v) {
  return v == null || !Number.isFinite(v) ? '—' : fmtPct(v, 1);
}
function timeText(at, multiDay) {
  const text = String(at || '');
  if (text.length < 16) return text;
  return multiDay ? text.slice(5, 16).replace('T', ' ') : text.slice(11, 16);
}
function heatColor(v) {
  if (v == null || !Number.isFinite(v)) return 'transparent';
  if (Math.abs(v) < 0.0005) return 'transparent';
  const alpha = Math.min(0.28, 0.07 + Math.abs(v) / 0.06 * 0.21);
  return v > 0 ? 'rgba(16,185,129,' + alpha.toFixed(3) + ')' : 'rgba(225,29,72,' + alpha.toFixed(3) + ')';
}
function toneClass(v) {
  return v > 0.0005 ? 'v5-pos' : v < -0.0005 ? 'v5-neg' : 'v5-muted';
}
function readRecent() {
  try {
    const raw = Taro.getStorageSync(RECENT_KEY);
    const list = typeof raw === 'string' ? JSON.parse(raw) : raw;
    return Array.isArray(list) ? list.filter(function (k) { return typeof k === 'string'; }).slice(0, 8) : [];
  } catch (e) {
    return [];
  }
}
function writeRecent(list) {
  try { Taro.setStorageSync(RECENT_KEY, list.slice(0, 8)); } catch (e) { /* ignore */ }
}

function ServerTrends() {
  const [state, actions] = useStore();
  const router = useRouter();
  const initItem = (router && router.params && router.params.item) ? decodeURIComponent(String(router.params.item)) : '';
  const allItems = useMemo(function () { return serverItems(); }, []);
  const allItemsIndex = useMemo(function () {
    const byKey = Object.create(null);
    const searchable = new Array(allItems.length);
    for (let i = 0; i < allItems.length; i++) {
      const it = allItems[i];
      byKey[it.key] = it;
      searchable[i] = {
        item: it,
        hay: (it.name + ' ' + it.skillName + ' ' + it.tierName).toLowerCase().replace(/\s+/g, '')
      };
    }
    return { byKey: byKey, searchable: searchable };
  }, [allItems]);
  const [trendData, setTrendData] = useState(getTrendData());
  const [meta, setMeta] = useState(getTrendMeta());
  const [view, setView] = useState(initItem ? 'item' : 'server');
  const [range, setRange] = useState('today');
  const [selectedIds, setSelectedIds] = useState(function () { return state.servers.map(function (s) { return s.id; }); });
  const [selectedServerId, setSelectedServerId] = useState('');
  const [focusKey, setFocusKey] = useState(initItem);
  const [query, setQuery] = useState('');
  const [recent, setRecent] = useState(readRecent);
  const [loading, setLoading] = useState(false);

  const themeMeta = getThemeMeta(getTheme(state));
  const refreshIcon = useMemo(function () { return getIconUri('refresh', themeMeta.ink, themeMeta.iconStroke); }, [themeMeta.ink, themeMeta.iconStroke]);
  const searchIcon = useMemo(function () { return getIconUri('search', themeMeta.muted, themeMeta.iconStroke); }, [themeMeta.muted, themeMeta.iconStroke]);

  usePageShare(function () {
    return {
      title: '剑网3 17服物价趋势热力图 · 跨服涨跌对比',
      path: buildPath('/pages/server-trends/index', { server: state.serverId })
    };
  });

  useEffect(function () {
    let alive = true;
    const unsub = subscribeTrends(function () {
      if (!alive) return;
      setTrendData(getTrendData());
      setMeta(getTrendMeta());
    });
    const hasWarm = !!(getTrendData() && getTrendData().days && getTrendData().days.length);
    if (!hasWarm) setLoading(true);
    loadTrendData(false).then(function () {
      if (!alive) return;
      setTrendData(getTrendData());
      setMeta(getTrendMeta());
      if (!hasWarm) setLoading(false);
    });
    return function () { alive = false; unsub(); };
  }, []);

  async function refreshTrends() {
    if (loading) return;
    setLoading(true);
    Taro.showLoading({ title: '同步历史...' });
    const res = await loadTrendData(true);
    Taro.hideLoading();
    setTrendData(getTrendData());
    setMeta(getTrendMeta());
    setLoading(false);
    if (res && res.ok && res.source === 'cloud') Taro.showToast({ title: '云端历史已更新', icon: 'none' });
    else if (res && res.error) Taro.showToast({ title: '云端不可用，已用本地快照', icon: 'none' });
    else Taro.showToast({ title: '已是最新', icon: 'none' });
  }

  const selectedSet = useMemo(function () {
    const map = Object.create(null);
    selectedIds.forEach(function (id) { map[id] = true; });
    return map;
  }, [selectedIds]);

  const serversStateView = useMemo(function () {
    return { servers: state.servers };
  }, [state.servers]);

  const serverCtx = useMemo(function () {
    return buildServerTrends(serversStateView, trendData, selectedIds, range);
  }, [serversStateView, trendData, selectedIds, range]);

  // 首屏「今日」渲染后，空闲分帧预编译历史日并预算 3 日 / 7 日结果（含原生热力图矩阵）
  useEffect(function () {
    if (!trendData || !trendData.days || trendData.days.length <= 1) return function () {};
    return prewarmServerTrends(serversStateView, trendData, selectedIds);
  }, [trendData, serversStateView, selectedIds]);

  const itemCtx = useMemo(function () {
    if (view !== 'item') return null;
    return buildItemTrends(serversStateView, trendData, focusKey, selectedIds, range, serverCtx);
  }, [view, serversStateView, trendData, focusKey, selectedIds, range, serverCtx]);

  const selectedServer = useMemo(function () {
    if (!serverCtx.servers.length) return null;
    return serverCtx.servers.filter(function (s) { return s.id === selectedServerId; })[0] || serverCtx.servers[0];
  }, [serverCtx, selectedServerId]);

  const quickKeys = useMemo(function () {
    const keys = [];
    const favKeys = Object.keys((state && state.favorites) || {});
    const fallback = recent.length ? recent : QUICK_NAMES.map(function (name) {
      const item = allItems.find(function (i) { return i.name === name; });
      return item ? item.key : '';
    }).concat(['stone:6']);
    favKeys.concat(fallback).forEach(function (key) {
      if (key && allItemsIndex.byKey[key] && keys.indexOf(key) === -1) keys.push(key);
    });
    return keys.slice(0, 12);
  }, [recent, allItems, allItemsIndex, state.favorites]);

  const searchItems = useMemo(function () {
    const q = String(query || '').trim().toLowerCase().replace(/\s+/g, '');
    if (!q) return [];
    const list = allItemsIndex.searchable;
    const out = [];
    for (let i = 0; i < list.length && out.length < 12; i++) {
      if (list[i].hay.indexOf(q) !== -1) out.push(list[i].item);
    }
    return out;
  }, [query, allItemsIndex]);

  const multiDay = range !== 'today' && serverCtx.columns.length > 1;
  const heatColStyle = multiDay ? { width: '142rpx' } : undefined;

  const toggleServer = function (id) {
    setSelectedIds(function (list) {
      if (list.indexOf(id) !== -1) return list.filter(function (x) { return x !== id; });
      return list.concat(id);
    });
  };
  const rememberItem = function (key) {
    if (!key) return;
    setRecent(function (list) {
      const next = [key].concat(list.filter(function (k) { return k !== key; })).slice(0, 8);
      writeRecent(next);
      return next;
    });
  };
  const chooseItem = function (key) {
    setFocusKey(key);
    setQuery('');
    rememberItem(key);
  };

  if (!meta.points) {
    return (
      <View className='v5-page'>
        <StageHeader back title='跨服行情趋势' sub='17 服对比' />
        <Empty title='暂无历史数据' desc='等待快照同步。' />
        <DataNote />
      </View>
    );
  }

  return (
    <View className='v5-page st-page'>
      <StageHeader
        back
        title='跨服行情趋势'
        sub={'17 服对比 · ' + (meta.updatedAt ? meta.updatedAt.slice(5, 16).replace('T', ' ') : meta.sourceLabel)}
        right={
          <View className='v5-nav-icon v5-press' onClick={refreshTrends}>
            <View className='v5-unskew'>
              <Image className='v5-ico' src={refreshIcon} mode='aspectFit' />
            </View>
          </View>
        }
      />

      <View className='v5-card'>
        <View className='v5-seg'>
          <View className={'v5-seg-it' + (view === 'server' ? ' on' : '')} onClick={function () { setView('server'); }}>区服视角</View>
          <View className={'v5-seg-it' + (view === 'item' ? ' on' : '')} onClick={function () { setView('item'); }}>物品视角</View>
        </View>
        <View style={{ marginTop: '14rpx' }}>
          <Seg value={range} options={RANGE_OPTIONS} onChange={setRange} />
        </View>
        <View className='st-filter-head'>
          <Text className='v2-tiny'>区服 {selectedIds.length}/{state.servers.length}</Text>
          <View className='st-filter-actions'>
            <View className={'v5-act-pill v5-press' + (loading ? ' disabled' : '')} onClick={refreshTrends}>
              <Text className='v5-unskew'>{loading ? '同步中…' : '刷新'}</Text>
            </View>
            <View className='v5-act-pill v5-press' onClick={function () { setSelectedIds(state.servers.map(function (s) { return s.id; })); }}>
              <Text className='v5-unskew'>全选</Text>
            </View>
            <View className='v5-act-pill v5-press' onClick={function () { setSelectedIds([]); }}>
              <Text className='v5-unskew'>清空</Text>
            </View>
          </View>
        </View>
        <ScrollView scrollX className='st-server-scroll' showScrollbar={false}>
          <View className='st-server-chips'>
            {state.servers.map(function (s) {
              return (
                <View
                  className={'v5-chip v5-press' + (selectedSet[s.id] ? ' on' : '')}
                  style={{ minHeight: '54rpx', padding: '0 18rpx' }}
                  key={s.id}
                  onClick={function () { toggleServer(s.id); }}
                >
                  <Text className='v5-unskew'>{s.name}</Text>
                </View>
              );
            })}
          </View>
        </ScrollView>
        {!selectedIds.length ? <Text className='v2-tiny' style={{ marginTop: '8rpx' }}>至少选择一个区服后查看趋势。</Text> : null}
        <Text className='v2-tiny' style={{ marginTop: '10rpx' }}>{meta.sourceLabel} · 最多 7 天 · {meta.points} 个节点</Text>
      </View>

      {view === 'server' ? (
        <View>
          <StatGrid
            items={[
              { k: '净广度正 / 负', v: serverCtx.positive + ' / ' + serverCtx.negative, u: '服', m: '上涨 ' + serverCtx.globalUp + ' · 下跌 ' + serverCtx.globalDown },
              { k: '全服净广度', v: pct(serverCtx.globalBreadth), m: '逐物品上涨/下跌净占比', tone: serverCtx.globalBreadth > 0 ? 'v2-pos' : serverCtx.globalBreadth < 0 ? 'v2-neg' : '' },
              { k: '最强区服', v: serverCtx.rank[0] ? serverCtx.rank[0].name : '—', m: serverCtx.rank[0] ? pct(serverCtx.rank[0].score) : '', tone: 'v2-pos' },
              { k: '最弱区服', v: serverCtx.rank.length ? serverCtx.rank[serverCtx.rank.length - 1].name : '—', m: serverCtx.rank.length ? pct(serverCtx.rank[serverCtx.rank.length - 1].score) : '', tone: 'v2-neg' }
            ]}
          />

          <View className='v5-sec-h'>
            <Text className='v5-sec-t'>区服净广度热力图</Text>
            <Text className='v5-sec-s'>
              {serverCtx.totalPoints > serverCtx.columns.length
                ? ('采样 ' + serverCtx.columns.length + '/' + serverCtx.totalPoints + ' 节点 · 左右滑动')
                : '左右滑动查看'}
            </Text>
          </View>
          <View className='v5-card' style={{ padding: '14rpx 18rpx' }}>
            {IS_WEAPP ? (
              <st-heat-table
                wide={serverCtx.heatTable.wide}
                skill={false}
                columns={serverCtx.heatTable.columns}
                rows={serverCtx.heatTable.rows}
              />
            ) : (
              <ScrollView scrollX className='st-heat-scroll' showScrollbar={false}>
                <View className='st-heat-table'>
                  <View className='st-heat-row'>
                    <Text className='st-heat-name'>区服</Text>
                    {serverCtx.columns.map(function (at, idx) {
                      return <Text className='st-heat-head' style={heatColStyle} key={idx}>{timeText(at, multiDay)}</Text>;
                    })}
                  </View>
                  {serverCtx.servers.map(function (s, rIdx) {
                    return (
                      <View className='st-heat-row' key={rIdx}>
                        <Text className='st-heat-name'>{s.name}</Text>
                        {s.heat.map(function (v, i) {
                          const cellStyle = multiDay
                            ? { width: '142rpx', background: heatColor(v) }
                            : { background: heatColor(v) };
                          return <View className='st-heat-cell' key={i} style={cellStyle}><Text className={'st-heat-val ' + toneClass(v)}>{v == null ? '—' : pct(v)}</Text></View>;
                        })}
                      </View>
                    );
                  })}
                </View>
              </ScrollView>
            )}
          </View>

          <View className='v5-sec-h'>
            <Text className='v5-sec-t'>技艺 × 区服净广度</Text>
            <Text className='v5-sec-s'>制造 / 采集</Text>
          </View>
          <View className='v5-card' style={{ padding: '14rpx 18rpx' }}>
            {IS_WEAPP ? (
              <st-heat-table
                wide={false}
                skill={true}
                columns={serverCtx.skillTable.columns}
                rows={serverCtx.skillTable.rows}
              />
            ) : (
              <ScrollView scrollX className='st-heat-scroll' showScrollbar={false}>
                <View className='st-heat-table'>
                  <View className='st-heat-row'>
                    <Text className='st-heat-name'>区服</Text>
                    {serverCtx.skills.map(function (sk, idx) { return <Text className='st-heat-head st-skill-head' key={idx}>{sk.name}</Text>; })}
                  </View>
                  {serverCtx.servers.map(function (s, rIdx) {
                    return (
                      <View className='st-heat-row' key={rIdx}>
                        <Text className='st-heat-name'>{s.name}</Text>
                        {(s.skills || []).map(function (sk, kIdx) {
                          return <View className='st-heat-cell st-skill-cell' key={kIdx} style={{ background: heatColor(sk.net) }}><Text className={'st-heat-val ' + toneClass(sk.net)}>{sk.net == null ? '—' : pct(sk.net)}</Text></View>;
                        })}
                      </View>
                    );
                  })}
                </View>
              </ScrollView>
            )}
          </View>

          <View className='v5-sec-h'>
            <Text className='v5-sec-t'>区服净广度榜</Text>
            <Text className='v5-sec-s'>点选查看变动</Text>
          </View>
          <View className='v5-card' style={{ padding: '8rpx 20rpx' }}>
            {serverCtx.rank.map(function (s, i) {
              return (
                <View className={'st-rank-row' + (selectedServer && selectedServer.id === s.id ? ' active' : '')} key={i} onClick={function () { setSelectedServerId(s.id); }}>
                  <Text className='st-rank-index'>{i + 1}</Text>
                  <View className='main'>
                    <Text className='nm'>{s.name}<Text className='v2-tiny' style={{ display: 'inline', marginLeft: '8rpx' }}>{s.region}</Text></Text>
                    <Text className='ds'>涨 {s.up} · 跌 {s.down} · 平 {s.flat} · 覆盖 {Math.round(s.coverage * 100)}%</Text>
                  </View>
                  <Text className={'st-rank-value ' + toneClass(s.score)}>{pct(s.score)}</Text>
                </View>
              );
            })}
          </View>

          {selectedServer ? (
            <View className='v5-card'>
              <Text className='v5-title-md'>{selectedServer.name} · 主要变动</Text>
              <Text className='v2-tiny' style={{ marginBottom: '14rpx' }}>覆盖 {selectedServer.comparable}/{serverCtx.items.length} 项</Text>
              <View className='st-movers'>
                <View className='st-mover-col'>
                  <Text className='st-mover-title v5-pos'>涨幅前 5</Text>
                  {selectedServer.topUp.length ? selectedServer.topUp.map(function (r) {
                    return <View className='st-mover-row' key={r.item.key}><Text className='st-mover-name'>{r.item.name}</Text><Text className='v5-pos v5-num'>{pct(r.ret)}</Text></View>;
                  }) : <Text className='v2-tiny'>无上涨物品</Text>}
                </View>
                <View className='st-mover-col'>
                  <Text className='st-mover-title v5-neg'>跌幅前 5</Text>
                  {selectedServer.topDown.length ? selectedServer.topDown.map(function (r) {
                    return <View className='st-mover-row' key={r.item.key}><Text className='st-mover-name'>{r.item.name}</Text><Text className='v5-neg v5-num'>{pct(r.ret)}</Text></View>;
                  }) : <Text className='v2-tiny'>无下跌物品</Text>}
                </View>
              </View>
            </View>
          ) : null}
        </View>
      ) : (
        <View>
          <View className='v5-card'>
            <Text className='v5-title-md'>选择关注物品</Text>
            <ScrollView scrollX className='st-server-scroll' showScrollbar={false}>
              <View className='st-server-chips'>
                {quickKeys.map(function (key) {
                  const item = allItemsIndex.byKey[key];
                  if (!item) return null;
                  const fav = isFavorited(state, key);
                  const on = itemCtx && itemCtx.item && itemCtx.item.key === key;
                  return (
                    <View
                      className={'v5-chip v5-press' + (on ? ' on' : '')}
                      style={{ minHeight: '54rpx', padding: '0 18rpx' }}
                      key={key}
                      onClick={function () { chooseItem(key); }}
                    >
                      <Text className='v5-unskew'>{(fav ? '★ ' : '') + item.name}</Text>
                    </View>
                  );
                })}
              </View>
            </ScrollView>
            <View className='v5-search' style={{ marginTop: '14rpx' }}>
              <Image className='v5-ico' src={searchIcon} mode='aspectFit' />
              <Input
                className='v2-input'
                value={query}
                placeholder='搜索物品 / 技艺 / 品阶'
                placeholderStyle={'color:' + themeMeta.muted}
                onInput={function (e) { setQuery(e.detail.value); }}
              />
            </View>
            {query ? (
              <View className='st-search-results'>
                {searchItems.length ? searchItems.map(function (item) {
                  return <View className='st-search-row' key={item.key} onClick={function () { chooseItem(item.key); }}><Text>{item.name}</Text><Text className='v2-tiny'>{item.skillName}</Text></View>;
                }) : <Text className='v2-tiny' style={{ padding: '16rpx' }}>没有匹配物品</Text>}
              </View>
            ) : null}
          </View>

          {itemCtx && itemCtx.item && itemCtx.stats ? (
            <View>
              <StatGrid
                items={[
                  { k: '有报价区服', v: itemCtx.stats.comparable + ' / ' + itemCtx.selectedServers.length, u: '服', m: '覆盖 ' + Math.round(itemCtx.stats.coverage * 100) + '%' },
                  { k: '上涨 / 下跌', v: itemCtx.stats.up + ' / ' + itemCtx.stats.down, u: '服', m: itemCtx.stats.flat + ' 服持平', tone: itemCtx.stats.up > itemCtx.stats.down ? 'v2-pos' : itemCtx.stats.up < itemCtx.stats.down ? 'v2-neg' : '' },
                  { k: '跨服中位', v: pct(itemCtx.stats.median), m: '等权统计 17 服', tone: itemCtx.stats.median > 0.0005 ? 'v2-pos' : itemCtx.stats.median < -0.0005 ? 'v2-neg' : '' },
                  { k: '区间极值', v: itemCtx.stats.max ? pct(itemCtx.stats.max.row.ret) : '—', m: itemCtx.stats.max ? itemCtx.stats.max.server.name : '' }
                ]}
              />

              <View className='v5-card'>
                <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12rpx', marginBottom: '12rpx' }}>
                  <View className='flex1'>
                    <Text className='v5-title-md'>{itemCtx.item.name} · 区服涨跌</Text>
                    <Text className='v2-tiny'>{itemCtx.item.skillName} · {itemCtx.item.tierName}</Text>
                  </View>
                  <View
                    className={'v5-chip v5-press' + (isFavorited(state, itemCtx.item.key) ? ' on' : '')}
                    style={{ minHeight: '54rpx', padding: '0 18rpx' }}
                    onClick={function () {
                      const added = actions.toggleFavorite(itemCtx.item.key);
                      Taro.showToast({ title: added ? '已加入收藏关注' : '已取消收藏关注', icon: 'none' });
                    }}
                  >
                    <Text className='v5-unskew'>{isFavorited(state, itemCtx.item.key) ? '★ 已关注' : '☆ 关注'}</Text>
                  </View>
                </View>
                {itemCtx.stats.rows.map(function (row, idx) {
                  const ret = row.row ? row.row.ret : null;
                  const width = ret == null ? 0 : Math.min(100, Math.abs(ret) * 100);
                  return (
                    <View className='st-dist-row' key={idx}>
                      <Text className='st-dist-name'>{row.server.name}</Text>
                      <View className='st-dist-track'>
                        <View className={'st-dist-bar ' + (ret == null ? 'missing' : ret >= 0 ? 'pos' : 'neg')} style={{ width: width + '%' }} />
                      </View>
                      <Text className={'st-dist-val ' + (row.status === 'up' ? 'v5-pos' : row.status === 'down' ? 'v5-neg' : 'v5-muted')}>{ret == null ? '缺价' : pct(ret)}</Text>
                    </View>
                  );
                })}
                <Text className='v2-tiny' style={{ marginTop: '12rpx' }}>
                  中位 {pct(itemCtx.stats.median)} · 上涨均值 {pct(itemCtx.stats.upAvg)} · 下跌均值 {pct(itemCtx.stats.downAvg)}
                </Text>
              </View>

              <View className='v5-sec-h'>
                <Text className='v5-sec-t'>物品跨服统计</Text>
                <Text className='v5-sec-s'>按上涨服数</Text>
              </View>
              <View className='v5-card' style={{ padding: '8rpx 20rpx' }}>
                {itemCtx.ranking.slice(0, 18).map(function (r, idx) {
                  return (
                    <View className={'st-rank-row' + (r.item.key === itemCtx.item.key ? ' active' : '')} key={idx} onClick={function () { chooseItem(r.item.key); }}>
                      <View className='main'><Text className='nm'>{r.item.name}</Text><Text className='ds'>涨 {r.up} · 跌 {r.down} · 覆盖 {r.comparable}/{itemCtx.selectedServers.length}</Text></View>
                      <Text className={'st-rank-value ' + toneClass(r.median)}>{pct(r.median)}</Text>
                    </View>
                  );
                })}
              </View>

              <View className='v5-sec-h'>
                <Text className='v5-sec-t'>{itemCtx.item.name} · 区服明细</Text>
                <Text className='v5-sec-s'>起始 / 当前 / 涨跌</Text>
              </View>
              <View className='v5-card' style={{ padding: '8rpx 20rpx' }}>
                {itemCtx.stats.rows.map(function (row, idx) {
                  return (
                    <View className='st-detail-row' key={idx}>
                      <Text className='st-detail-name'>{row.server.name}</Text>
                      <Text className='st-detail-num'>{row.row ? fmt(row.row.p0, 2) : '—'}</Text>
                      <Text className='st-detail-num'>{row.row ? fmt(row.row.p1, 2) : '—'}</Text>
                      <Text className={'st-detail-change ' + (row.status === 'up' ? 'v5-pos' : row.status === 'down' ? 'v5-neg' : 'v5-muted')}>{row.row ? pct(row.row.ret) : '缺价'}</Text>
                    </View>
                  );
                })}
              </View>
            </View>
          ) : <Empty title='当前筛选没有可比物品' desc='调整筛选条件后再试。' />}
        </View>
      )}

      <DataNote />
    </View>
  );
}

export default withTheme(ServerTrends);
