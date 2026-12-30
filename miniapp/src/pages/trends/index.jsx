import withTheme from '../../components/withTheme';
import { useEffect, useMemo, useState } from 'react';
import { View, Text, Image, Picker, Canvas, ScrollView } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import StageHeader from '../../components/StageHeader';
import StatGrid from '../../components/StatGrid';
import Seg from '../../components/Seg';
import Empty from '../../components/Empty';
import DataNote from '../../components/DataNote';
import ItemPicker from '../../components/ItemPicker';
import { useStore } from '../../store';
import { DATA, findServer } from '../../shared/engine';
import {
  getTrendData, getTrendMeta, loadTrendData, subscribeTrends, trendItems, buildPoints, filterPoints,
  seriesOf, summarize, rankItems, priceOfPoint, trendAtText
} from '../../shared/trends';
import { fmt, fmtPct } from '../../shared/format';
import { getTheme, getThemeMeta } from '../../shared/theme';
import { getIconUri, getStarIconUri } from '../../shared/icons';
import { getFavoriteEntry, isFavorited, fmtCompact } from '../../shared/watchlist';
import { vibrate } from '../../shared/haptics';
import { usePageShare, buildPath } from '../../shared/share';

const RANGE_OPTIONS = [
  { value: '24h', label: '近 24 小时' },
  { value: 'all', label: '全部快照' }
];
const TYPE_OPTIONS = [
  { value: 'all', label: '全部' },
  { value: 'material', label: '材料' },
  { value: 'product', label: '成品' },
  { value: 'stone', label: '五行石' }
];

function timeText(at) {
  const text = String(at || '');
  return text.length >= 16 ? text.slice(11, 16) : '';
}

function drawChart(series, theme, favEntry) {
  series = (series || []).filter(function (p) { return p && Number.isFinite(Number(p.price)); });
  if (!series.length) return;
  setTimeout(function () {
    const query = Taro.createSelectorQuery();
    query.select('#trend-canvas').fields({ node: true, size: true }).exec(function (res) {
      const info = res && res[0];
      if (!info || !info.node) return;
      const canvas = info.node;
      const width = Math.max(1, Number(info.width) || 0);
      const height = Math.max(1, Number(info.height) || 0);
      const dpr = (Taro.getSystemInfoSync().pixelRatio) || 2;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const CHART_THEMES = {
        peach: { grid: 'rgba(138, 108, 92, 0.16)', label: '#866D5E', line: '#D97B38', fillTop: 'rgba(248, 185, 134, 0.34)', fillBot: 'rgba(248, 185, 134, 0.02)', stroke: '#FFFFFF' },
        sticker: { grid: 'rgba(116, 128, 178, 0.18)', label: '#6B7490', line: '#2E7CC8', fillTop: 'rgba(125, 198, 255, 0.34)', fillBot: 'rgba(125, 198, 255, 0.02)', stroke: '#FFFFFF' },
        parchment: { grid: 'rgba(17, 19, 26, 0.14)', label: '#555A6B', line: '#2458E6', fillTop: 'rgba(36, 88, 230, 0.22)', fillBot: 'rgba(36, 88, 230, 0.02)', stroke: '#FFFFFF' },
        kawaii: { grid: 'rgba(196, 118, 148, 0.18)', label: '#9C5C78', line: '#D62872', fillTop: 'rgba(214, 40, 114, 0.22)', fillBot: 'rgba(214, 40, 114, 0.02)', stroke: '#FFFFFF' }
      };
      const pal = CHART_THEMES[theme] || CHART_THEMES.peach;
      const padL = 58;
      const padR = 12;
      const padT = 16;
      const padB = 24;
      const plotW = Math.max(1, width - padL - padR);
      const plotH = Math.max(1, height - padT - padB);
      let min = series[0].price;
      let max = series[0].price;
      series.forEach(function (p) {
        if (p.price < min) min = p.price;
        if (p.price > max) max = p.price;
      });
      if (favEntry && favEntry.targetLow != null) {
        min = Math.min(min, favEntry.targetLow);
        max = Math.max(max, favEntry.targetLow);
      }
      if (favEntry && favEntry.targetHigh != null) {
        min = Math.min(min, favEntry.targetHigh);
        max = Math.max(max, favEntry.targetHigh);
      }
      if (max === min) {
        max = max * 1.08 + 0.01;
        min = Math.max(0, min * 0.92 - 0.01);
      }
      const yOf = function (v) { return padT + (1 - (v - min) / (max - min)) * plotH; };
      const xOf = function (i) { return series.length <= 1 ? padL + plotW / 2 : padL + (i / (series.length - 1)) * plotW; };

      ctx.font = '10px sans-serif';
      ctx.fillStyle = pal.label;
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let i = 0; i < 3; i++) {
        const y = padT + (plotH / 2) * i;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(width - padR, y);
        ctx.stroke();
      }
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(fmt(max, 2), padL - 6, padT);
      ctx.fillText(fmt((max + min) / 2, 2), padL - 6, padT + plotH / 2);
      ctx.fillText(fmt(min, 2), padL - 6, padT + plotH);

      const grad = ctx.createLinearGradient(0, padT, 0, padT + plotH);
      grad.addColorStop(0, pal.fillTop);
      grad.addColorStop(1, pal.fillBot);
      ctx.beginPath();
      series.forEach(function (p, i) {
        const x = xOf(i);
        const y = yOf(p.price);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.lineTo(xOf(series.length - 1), padT + plotH);
      ctx.lineTo(xOf(0), padT + plotH);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.beginPath();
      series.forEach(function (p, i) {
        const x = xOf(i);
        const y = yOf(p.price);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = pal.line;
      ctx.lineWidth = 2;
      ctx.stroke();

      series.forEach(function (p, i) {
        const x = xOf(i);
        const y = yOf(p.price);
        ctx.beginPath();
        ctx.arc(x, y, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = pal.line;
        ctx.fill();
        ctx.strokeStyle = pal.stroke;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      ctx.fillStyle = pal.label;
      ctx.textBaseline = 'top';
      ctx.textAlign = 'left';
      ctx.fillText(timeText(series[0].at), padL, padT + plotH + 8);
      if (series.length > 1) {
        ctx.textAlign = 'right';
        ctx.fillText(timeText(series[series.length - 1].at), width - padR, padT + plotH + 8);
      }

      function drawTargetLine(val, label, strokeColor) {
        if (val == null || !Number.isFinite(val)) return;
        const ty = yOf(val);
        ctx.save();
        if (typeof ctx.setLineDash === 'function') ctx.setLineDash([4, 3]);
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(padL, ty);
        ctx.lineTo(width - padR, ty);
        ctx.stroke();
        if (typeof ctx.setLineDash === 'function') ctx.setLineDash([]);
        ctx.font = 'bold 10px sans-serif';
        ctx.fillStyle = strokeColor;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'bottom';
        ctx.fillText(label + ' ' + fmtCompact(val), padL + 4, Math.max(padT + 10, ty - 2));
        ctx.restore();
      }
      if (favEntry && favEntry.targetLow != null) drawTargetLine(favEntry.targetLow, '低价线', '#12664e');
      if (favEntry && favEntry.targetHigh != null) drawTargetLine(favEntry.targetHigh, '出货线', '#b45309');
    });
  }, 40);
}

function Trends() {
  const [state, actions] = useStore();
  const router = useRouter();
  const [range, setRange] = useState('24h');
  const [type, setType] = useState('all');
  const [skillId, setSkillId] = useState('');
  const [focusKey, setFocusKey] = useState((router.params && router.params.item) || '');
  const [trendData, setTrendData] = useState(getTrendData());
  const [meta, setMeta] = useState(getTrendMeta());
  const [loading, setLoading] = useState(false);
  const [showItemPicker, setShowItemPicker] = useState(false);
  const [rankFilter, setRankFilter] = useState('all');
  const [rankLimit, setRankLimit] = useState(30);

  const themeMeta = getThemeMeta(getTheme(state));
  const hapticsOn = state.settings && state.settings.haptics !== false;
  const refreshIcon = useMemo(function () { return getIconUri('refresh', themeMeta.ink, themeMeta.iconStroke); }, [themeMeta.ink, themeMeta.iconStroke]);

  useEffect(function () {
    let alive = true;
    const unsub = subscribeTrends(function () {
      if (!alive) return;
      setTrendData(getTrendData());
      setMeta(getTrendMeta());
    });
    setLoading(true);
    loadTrendData(false).then(function () {
      if (!alive) return;
      setTrendData(getTrendData());
      setMeta(getTrendMeta());
      setLoading(false);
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
    if (res.ok && res.source === 'cloud') Taro.showToast({ title: '云端历史已更新', icon: 'none' });
    else if (res.error) Taro.showToast({ title: '云端不可用，已用本地快照', icon: 'none' });
    else Taro.showToast({ title: '已是最新', icon: 'none' });
  }

  const skillOptions = ['全部技艺'].concat(DATA.skills.map(function (s) { return s.name; })).concat(['五行石']);
  const skillIdx = skillId === 'stone' ? skillOptions.length - 1 : (skillId ? DATA.skills.findIndex(function (s) { return s.id === skillId; }) + 1 : 0);

  const allItems = useMemo(function () {
    return trendItems({ type: type, skillId: skillId });
  }, [type, skillId]);

  const points = useMemo(function () {
    return buildPoints(state.serverId, trendData);
  }, [state.serverId, trendData]);

  const viewPoints = useMemo(function () {
    return filterPoints(points, range);
  }, [points, range]);

  const ranked = useMemo(function () {
    return rankItems(viewPoints, allItems, 12);
  }, [viewPoints, allItems]);

  const focusItem = useMemo(function () {
    const found = allItems.find(function (i) { return i.key === focusKey; });
    if (found) return found;
    if (ranked.length) {
      const products = ranked.filter(function (r) { return r.item.kind === 'product'; });
      const pool = products.length ? products : ranked;
      return pool.slice().sort(function (a, b) { return b.summary.last - a.summary.last; })[0].item;
    }
    return allItems[0] || null;
  }, [allItems, focusKey, ranked]);

  const focusSeries = useMemo(function () {
    return seriesOf(viewPoints, focusItem);
  }, [viewPoints, focusItem]);

  usePageShare(function () {
    const server = findServer(state, state.serverId) || { name: '本服' };
    const title = focusItem
      ? '【' + server.name + '】' + focusItem.name + '物价走势 · 涨跌对比'
      : '【' + server.name + '】苍生铸世物价走势快照';
    return {
      title: title,
      path: buildPath('/pages/trends/index', { server: state.serverId, item: focusItem ? focusItem.key : undefined })
    };
  });

  const summary = useMemo(function () {
    return summarize(focusSeries);
  }, [focusSeries]);

  const isCustom = meta.serverIds.indexOf(state.serverId) === -1;
  const serverName = (state.servers.find(function (s) { return s.id === state.serverId; }) || {}).name || '—';
  const focusStarred = focusItem ? isFavorited(state, focusItem.key) : false;
  const focusFavEntry = focusItem ? getFavoriteEntry(state, focusItem.key) : null;
  const starUri = useMemo(function () {
    return getStarIconUri(focusStarred, themeMeta.onStar, themeMeta.lineStrong, 2);
  }, [focusStarred, themeMeta.onStar, themeMeta.lineStrong]);
  const favQuickItems = useMemo(function () {
    const favs = (state && state.favorites) || {};
    return Object.keys(favs).map(function (k) {
      return allItems.find(function (it) { return it.key === k; }) || null;
    }).filter(Boolean).slice(0, 12);
  }, [state.favorites, allItems]);

  useEffect(function () {
    drawChart(focusSeries, state.settings.theme || 'peach', focusFavEntry);
  }, [focusSeries, focusItem, state.settings.theme, focusFavEntry]);

  function copyNodes() {
    const lines = ['时间,价格,有价物品,变化物品,来源'];
    viewPoints.slice().reverse().forEach(function (point) {
      const price = focusItem ? priceOfPoint(point, focusItem) : null;
      lines.push([trendAtText(point.at), price == null ? '' : price, point.pricedCount, point.changed, point.source === 'seed' ? '基准' : '更新'].join(','));
    });
    Taro.setClipboardData({ data: lines.join('\n') });
    Taro.showToast({ title: '已复制历史节点 CSV', icon: 'none' });
  }

  const rankedFiltered = ranked.filter(function (r) {
    if (rankFilter === 'fav') return isFavorited(state, r.item.key);
    if (rankFilter === 'up') return r.summary.changePct > 0;
    if (rankFilter === 'down') return r.summary.changePct < 0;
    return true;
  });

  if (!meta.points) {
    return (
      <View className='v5-page'>
        <StageHeader back title='物价走势' sub={serverName} />
        <Empty title='暂无物价历史' desc='等待下次快照同步。' />
        <DataNote />
      </View>
    );
  }

  return (
    <View className='v5-page'>
      <StageHeader
        back
        title='物价走势'
        sub={serverName + ' · ' + meta.days + ' 天 · ' + meta.points + ' 节点'}
        right={
          <View className='v5-nav-icon v5-press' onClick={refreshTrends}>
            <View className='v5-unskew'>
              <Image className='v5-ico' src={refreshIcon} mode='aspectFit' />
            </View>
          </View>
        }
      />

      <View className='v5-card-featured'>
        <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12rpx' }}>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={{ display: 'block', fontSize: '23rpx', fontWeight: 800, color: 'var(--primary-ink)' }}>
              {meta.sourceLabel}{focusItem ? ' · ' + focusItem.skillName : ''}
            </Text>
            <Text className='v5-title-lg' style={{ marginTop: '4rpx', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {focusItem ? focusItem.name : '本服物价'}
            </Text>
          </View>
          {focusItem ? (
            <View
              className={'v5-star-pill v5-press' + (focusStarred ? ' on' : '')}
              onClick={function () {
                vibrate('light', hapticsOn);
                const added = actions.toggleFavorite(focusItem.key);
                Taro.showToast({ title: added ? '已加入收藏关注' : '已取消收藏关注', icon: 'none' });
              }}
            >
              <View className='v5-unskew' style={{ display: 'flex', alignItems: 'center', gap: '6rpx' }}>
                <Image className='v5-ico-sm' src={starUri} mode='aspectFit' />
                <Text>{focusStarred ? '已关注' : '关注'}</Text>
              </View>
            </View>
          ) : null}
        </View>
        <Text className='v2-tiny' style={{ marginTop: '6rpx' }}>
          {serverName} · {allItems.length} 个物品 · 快照 {meta.updatedAt ? meta.updatedAt.slice(0, 16).replace('T', ' ') : '—'}
        </Text>
      </View>

      {favQuickItems.length > 0 ? (
        <View className='v5-card' style={{ padding: '16rpx 20rpx' }}>
          <Text className='v2-tiny' style={{ marginBottom: '10rpx', fontWeight: 800, color: 'var(--ink-2)' }}>★ 我的关注快切（点选秒换曲线）</Text>
          <ScrollView scrollX showScrollbar={false} style={{ width: '100%', whiteSpace: 'nowrap' }}>
            <View style={{ display: 'inline-flex', gap: '10rpx' }}>
              {favQuickItems.map(function (it) {
                const on = focusItem && focusItem.key === it.key;
                return (
                  <View
                    key={it.key}
                    className={'v5-chip v5-press' + (on ? ' on' : '')}
                    style={{ minHeight: '56rpx', padding: '0 18rpx' }}
                    onClick={function () { setFocusKey(it.key); }}
                  >
                    <Text className='v5-unskew'>★ {it.name}</Text>
                  </View>
                );
              })}
            </View>
          </ScrollView>
        </View>
      ) : null}

      <View className='v5-card'>
        <Text className='v2-tiny' style={{ marginBottom: '8rpx', fontWeight: 800 }}>时间范围</Text>
        <Seg value={range} options={RANGE_OPTIONS} onChange={setRange} />
        <Text className='v2-tiny' style={{ margin: '16rpx 0 8rpx', fontWeight: 800 }}>类型</Text>
        <Seg value={type} options={TYPE_OPTIONS} onChange={setType} />
        <View className='v2-flex' style={{ gap: '12rpx', marginTop: '16rpx' }}>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Picker mode='selector' range={skillOptions} value={skillIdx}
              onChange={function (e) {
                const i = Number(e.detail.value);
                setSkillId(i === skillOptions.length - 1 ? 'stone' : i ? DATA.skills[i - 1].id : '');
              }}>
              <View className='picker' style={{ height: '72rpx' }}>
                <Text style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{skillOptions[skillIdx]}</Text>
                <Text className='arrow'>▾</Text>
              </View>
            </Picker>
          </View>
          <View className='picker' style={{ flex: 1, minWidth: 0, height: '72rpx' }}
            onClick={function () { setShowItemPicker(true); }}>
            <Text style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{focusItem ? focusItem.name : '选择物品'}</Text>
            <Text className='arrow'>搜索 ▾</Text>
          </View>
        </View>
      </View>

      {isCustom ? (
        <View className='notice'>
          <Text className='ic'>i</Text>
          <Text>自定义服无历史快照，按基准价展示。</Text>
        </View>
      ) : null}

      <StatGrid
        items={[
          { k: '最新价', v: summary.last == null ? '—' : fmt(summary.last, 2), u: '金', m: summary.source },
          { k: '区间涨跌', v: summary.changePct == null ? '—' : fmtPct(summary.changePct / 100, 1), m: summary.count + ' 个节点', tone: summary.changePct > 0 ? 'v2-pos' : summary.changePct < 0 ? 'v2-neg' : '' },
          { k: '区间最高', v: summary.max == null ? '—' : fmt(summary.max, 2), u: '金', m: '区间内采用价' },
          { k: '区间最低', v: summary.min == null ? '—' : fmt(summary.min, 2), u: '金', m: '来源 ' + summary.source }
        ]}
      />

      <View className='v5-sec-h'>
        <Text className='v5-sec-t'>价格曲线</Text>
        <Text className='v5-sec-s'>{summary.count} 个节点</Text>
      </View>
      <View className='v5-card'>
        <View className='trend-canvas-wrap'>
          <Canvas type='2d' id='trend-canvas' canvasId='trend-canvas' className='trend-canvas' style={{ width: '100%', height: '320rpx' }} />
          {!focusSeries.length ? <View className='trend-canvas-empty'><Text className='v2-tiny'>当前筛选没有价格节点</Text></View> : null}
        </View>
        <Text className='v2-tiny' style={{ marginTop: '10rpx' }}>不覆盖价格库里的手动改价；曲线仅反映历史快照走势。</Text>
      </View>

      <View className='v5-sec-h'>
        <Text className='v5-sec-t'>区间涨跌榜</Text>
        <Text className='v5-sec-s'>涨 {ranked.filter(function (r) { return r.summary.changePct > 0; }).length} / 跌 {ranked.filter(function (r) { return r.summary.changePct < 0; }).length}</Text>
      </View>
      <View className='v5-chip-row' style={{ marginBottom: '12rpx' }}>
        <View className={'v5-chip v5-press' + (rankFilter === 'all' ? ' on' : '')} onClick={function () { setRankFilter('all'); setRankLimit(30); }}><Text className='v5-unskew'>全部 {ranked.length}</Text></View>
        {favQuickItems.length > 0 ? (
          <View className={'v5-chip v5-press' + (rankFilter === 'fav' ? ' on' : '')} onClick={function () { setRankFilter('fav'); setRankLimit(30); }}><Text className='v5-unskew'>★ 关注 {ranked.filter(function (r) { return isFavorited(state, r.item.key); }).length}</Text></View>
        ) : null}
        <View className={'v5-chip v5-press' + (rankFilter === 'up' ? ' on' : '')} onClick={function () { setRankFilter('up'); setRankLimit(30); }}><Text className='v5-unskew'>上涨 {ranked.filter(function (r) { return r.summary.changePct > 0; }).length}</Text></View>
        <View className={'v5-chip v5-press' + (rankFilter === 'down' ? ' on' : '')} onClick={function () { setRankFilter('down'); setRankLimit(30); }}><Text className='v5-unskew'>下跌 {ranked.filter(function (r) { return r.summary.changePct < 0; }).length}</Text></View>
      </View>

      <View className='v5-card' style={{ padding: '6rpx 22rpx' }}>
        {rankedFiltered.slice(0, rankLimit).map(function (row, i) {
          const change = row.summary.changePct;
          const active = focusItem && row.item.key === focusItem.key;
          return (
            <View
              className='v5-row'
              key={row.item.key}
              style={active ? { background: 'var(--star-bg)', margin: '0 -14rpx', padding: '18rpx 14rpx', borderRadius: '18rpx' } : undefined}
              onClick={function () { setFocusKey(row.item.key); }}
            >
              <Text className='v5-num' style={{ width: '40rpx', fontSize: '24rpx', fontWeight: 900, color: i === 0 ? 'var(--primary-ink)' : 'var(--ink-3)', flexShrink: 0 }}>{i + 1}</Text>
              <View className='v5-row-main'>
                <Text className='v5-row-nm'>{row.item.name}</Text>
                <Text className='v5-row-ds'>{row.item.skillName} · 最新 {fmt(row.summary.last, 2)} 金 · {row.summary.count} 节点</Text>
              </View>
              <View style={{ textAlign: 'right', flexShrink: 0 }}>
                <Text className={'v5-num ' + (change > 0 ? 'v5-pos' : change < 0 ? 'v5-neg' : 'v5-muted')} style={{ display: 'block', fontSize: '27rpx', fontWeight: 900 }}>{fmtPct(change / 100, 1)}</Text>
                <Text className='v2-tiny'>区间涨跌</Text>
              </View>
            </View>
          );
        })}
        {!rankedFiltered.length ? <Empty title='当前筛选没有可比较的物品' desc='调整筛选条件后再试。' /> : null}
      </View>

      {rankedFiltered.length > rankLimit ? (
        <View className='v5-btn v5-btn-soft v5-btn-block v5-press' style={{ marginTop: '14rpx' }}
          onClick={function () { setRankLimit(rankLimit + 30); }}>
          <Text className='v5-unskew-lg'>加载更多 · {Math.min(rankLimit, rankedFiltered.length)} / {rankedFiltered.length}</Text>
        </View>
      ) : null}

      <View className='v5-sec-h'>
        <Text className='v5-sec-t'>历史节点</Text>
        <Text className='v5-sec-s' onClick={copyNodes}>复制 CSV</Text>
      </View>
      <View className='v5-card' style={{ padding: '6rpx 22rpx' }}>
        {viewPoints.slice().reverse().map(function (point, i) {
          const price = focusItem ? priceOfPoint(point, focusItem) : null;
          return (
            <View className='v5-row' key={point.at + i}>
              <View className='v5-row-main'>
                <Text className='v5-row-nm'>{trendAtText(point.at)}</Text>
                <Text className='v5-row-ds'>{point.pricedCount} 项有价 · {point.changed} 项变化 · {point.source === 'seed' ? '基准' : '更新'}</Text>
              </View>
              <Text className='v5-num' style={{ fontSize: '27rpx', fontWeight: 900, flexShrink: 0 }}>{price == null ? '—' : fmt(price, 2) + ' 金'}</Text>
            </View>
          );
        })}
      </View>

      <DataNote />

      <ItemPicker
        open={showItemPicker}
        title='选择物品'
        items={allItems.map(function (i) { return { id: i.key, name: i.name, sub: i.skillName + (i.tierName ? ' · ' + i.tierName : '') }; })}
        value={focusKey}
        onSelect={function (it) { setFocusKey(it.id); setShowItemPicker(false); }}
        onClose={function () { setShowItemPicker(false); }}
      />
    </View>
  );
}

export default withTheme(Trends);
