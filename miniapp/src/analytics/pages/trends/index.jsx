import withTheme from '../../../components/withTheme';
import { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, Image, Picker, Canvas, ScrollView } from '@tarojs/components';
import Taro, { useReachBottom, useRouter } from '@tarojs/taro';
import StageHeader from '../../../components/StageHeader';
import StatGrid from '../../../components/StatGrid';
import Seg from '../../../components/Seg';
import Empty from '../../../components/Empty';
import DataNote from '../../../components/DataNote';
import ItemPicker from '../../../components/ItemPicker';
import BackTop from '../../../components/BackTop';
import { useStore } from '../../../store';
import { DATA, findServer } from '../../../shared/engine';
import {
  getTrendData, getTrendMeta, loadTrendData, subscribeTrends, trendItems, buildPoints, filterPoints,
  seriesOf, summarize, rankItems, priceOfPoint, trendAtText
} from '../../../shared/trends';
import { fmt, fmtPct } from '../../../shared/format';
import { getTheme, getThemeMeta } from '../../../shared/theme';
import { getIconUri, getStarIconUri } from '../../../shared/icons';
import { getFavoriteEntry, isFavorited, fmtCompact } from '../../../shared/watchlist';
import { vibrate } from '../../../shared/haptics';
import { usePageShare, buildPath } from '../../../shared/share';

const RANGE_OPTIONS = [
  { value: '24h', label: '近 24 小时' },
  { value: '3d', label: '近 3 日' },
  { value: '7d', label: '近 7 日' }
];
const TYPE_OPTIONS = [
  { value: 'all', label: '全部' },
  { value: 'material', label: '材料' },
  { value: 'product', label: '成品' },
  { value: 'stone', label: '五行石' }
];
const CHART_THEMES = {
  peach: { grid: 'rgba(142, 98, 82, 0.15)', label: '#8c6d64', line: '#e87a64', fillTop: 'rgba(255, 181, 146, 0.36)', fillBot: 'rgba(255, 181, 146, 0.02)', stroke: '#FFFFFF', lowLine: '#12664e', highLine: '#b45309' },
  sticker: { grid: 'rgba(100, 116, 158, 0.16)', label: '#6c7696', line: '#4a90d9', fillTop: 'rgba(125, 198, 255, 0.34)', fillBot: 'rgba(125, 198, 255, 0.02)', stroke: '#FFFFFF', lowLine: '#12664e', highLine: '#b45309' },
  parchment: { grid: 'rgba(44, 58, 94, 0.14)', label: '#555A6B', line: '#2458E6', fillTop: 'rgba(36, 88, 230, 0.22)', fillBot: 'rgba(36, 88, 230, 0.02)', stroke: '#FFFFFF', lowLine: '#056644', highLine: '#946200' },
  kawaii: { grid: 'rgba(196, 118, 148, 0.18)', label: '#9C5C78', line: '#D62872', fillTop: 'rgba(214, 40, 114, 0.22)', fillBot: 'rgba(214, 40, 114, 0.02)', stroke: '#FFFFFF', lowLine: '#0c6b58', highLine: '#945f0a' },
  jade: { grid: 'rgba(20, 108, 94, 0.14)', label: '#6d7570', line: '#147a64', fillTop: 'rgba(20, 122, 100, 0.24)', fillBot: 'rgba(20, 122, 100, 0.02)', stroke: '#fffdf9', lowLine: '#0f705b', highLine: '#b88028' },
  ink: { grid: 'rgba(233, 189, 100, 0.14)', label: '#9aa09c', line: '#37e0a8', fillTop: 'rgba(55, 224, 168, 0.28)', fillBot: 'rgba(55, 224, 168, 0.02)', stroke: '#141b1b', lowLine: '#37e0a8', highLine: '#e9bd64' }
};
const RANK_PAGE = 20;
const NODE_PAGE = 20;

let cachedDpr = 0;
function getDpr() {
  if (!cachedDpr) {
    try {
      cachedDpr = (Taro.getSystemInfoSync && Taro.getSystemInfoSync().pixelRatio) || 2;
    } catch (e) {
      cachedDpr = 2;
    }
  }
  return cachedDpr;
}

function normalizeInitRange(raw) {
  if (raw === '3d') return '3d';
  if (raw === '7d' || raw === 'all') return '7d';
  return '24h';
}

function axisTimeText(at, multiDay) {
  const text = String(at || '');
  if (text.length < 16) return text;
  return multiDay ? text.slice(5, 16).replace('T', ' ') : text.slice(11, 16);
}

/** 保极值分桶降采样：点数 > maxPts 时保留首尾及每桶最低/最高点，不丢峰谷。 */
function downsampleSeries(series, maxPts) {
  const len = series.length;
  if (len <= maxPts) return series;
  const out = [series[0]];
  const innerCount = len - 2;
  const buckets = Math.max(1, Math.floor((maxPts - 2) / 2));
  const step = innerCount / buckets;
  for (let b = 0; b < buckets; b++) {
    const start = 1 + Math.floor(b * step);
    const end = Math.min(len - 1, 1 + Math.floor((b + 1) * step));
    if (start >= end) continue;
    let minIdx = start;
    let maxIdx = start;
    for (let i = start + 1; i < end; i++) {
      if (series[i].price < series[minIdx].price) minIdx = i;
      if (series[i].price > series[maxIdx].price) maxIdx = i;
    }
    if (minIdx === maxIdx) {
      out.push(series[minIdx]);
    } else if (minIdx < maxIdx) {
      out.push(series[minIdx], series[maxIdx]);
    } else {
      out.push(series[maxIdx], series[minIdx]);
    }
  }
  out.push(series[len - 1]);
  return out;
}

function paintSeries(cache, series, theme, favEntry) {
  const canvas = cache.node;
  const ctx = cache.ctx;
  const width = cache.width;
  const height = cache.height;
  const dpr = cache.dpr;
  if (!canvas || !ctx || !(width > 0) || !(height > 0)) return;

  const physW = Math.round(width * dpr);
  const physH = Math.round(height * dpr);
  if (canvas.width !== physW || canvas.height !== physH) {
    canvas.width = physW;
    canvas.height = physH;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  if (!series.length) return;

  const drawPts = downsampleSeries(series, 96);
  const pal = CHART_THEMES[theme] || CHART_THEMES.peach;
  const padL = 58;
  const padR = 12;
  const padT = 16;
  const padB = 24;
  const plotW = Math.max(1, width - padL - padR);
  const plotH = Math.max(1, height - padT - padB);

  let min = drawPts[0].price;
  let max = drawPts[0].price;
  let minIdx = 0;
  let maxIdx = 0;
  for (let i = 1; i < drawPts.length; i++) {
    const pv = drawPts[i].price;
    if (pv < min) { min = pv; minIdx = i; }
    if (pv > max) { max = pv; maxIdx = i; }
  }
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
  const span = max - min;
  const denom = Math.max(1, drawPts.length - 1);
  const yOf = function (v) { return padT + (1 - (v - min) / span) * plotH; };
  const xOf = function (i) { return drawPts.length <= 1 ? padL + plotW / 2 : padL + (i / denom) * plotW; };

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
  for (let i = 0; i < drawPts.length; i++) {
    const x = xOf(i);
    const y = yOf(drawPts[i].price);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.lineTo(xOf(drawPts.length - 1), padT + plotH);
  ctx.lineTo(xOf(0), padT + plotH);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.beginPath();
  for (let i = 0; i < drawPts.length; i++) {
    const x = xOf(i);
    const y = yOf(drawPts[i].price);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = pal.line;
  ctx.lineWidth = 2;
  ctx.stroke();

  function drawDot(idx, r) {
    const x = xOf(idx);
    const y = yOf(drawPts[idx].price);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = pal.line;
    ctx.fill();
    ctx.strokeStyle = pal.stroke;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  if (drawPts.length <= 36) {
    for (let i = 0; i < drawPts.length; i++) drawDot(i, 2.5);
  } else {
    // 3日 / 7日密集曲线仅标出首、尾、最高、最低四个关键点，省掉 350+ 次冗余描边绘制
    const keySet = Object.create(null);
    [0, drawPts.length - 1, minIdx, maxIdx].forEach(function (idx) {
      if (keySet[idx]) return;
      keySet[idx] = true;
      drawDot(idx, 3);
    });
  }

  const multiDay = series[0].date !== series[series.length - 1].date;
  ctx.fillStyle = pal.label;
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  ctx.fillText(axisTimeText(series[0].at, multiDay), padL, padT + plotH + 8);
  if (series.length > 1) {
    ctx.textAlign = 'right';
    ctx.fillText(axisTimeText(series[series.length - 1].at, multiDay), width - padR, padT + plotH + 8);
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
  if (favEntry && favEntry.targetLow != null) drawTargetLine(favEntry.targetLow, '低价线', pal.lowLine || '#12664e');
  if (favEntry && favEntry.targetHigh != null) drawTargetLine(favEntry.targetHigh, '出货线', pal.highLine || '#b45309');
}

function Trends() {
  const [state, actions] = useStore();
  const router = useRouter();
  const [range, setRange] = useState(function () {
    return normalizeInitRange(router && router.params && router.params.range);
  });
  const [type, setType] = useState('all');
  const [skillId, setSkillId] = useState('');
  const [focusKey, setFocusKey] = useState((router.params && router.params.item) || '');
  const [trendData, setTrendData] = useState(getTrendData);
  const [meta, setMeta] = useState(getTrendMeta);
  const [loading, setLoading] = useState(false);
  const [showItemPicker, setShowItemPicker] = useState(false);
  const [rankFilter, setRankFilter] = useState('all');
  const [rankLimit, setRankLimit] = useState(RANK_PAGE);
  const [nodeLimit, setNodeLimit] = useState(NODE_PAGE);

  const canvasCacheRef = useRef({ node: null, ctx: null, width: 0, height: 0, dpr: 2 });
  const drawTimerRef = useRef(null);

  const theme = getTheme(state);
  const themeMeta = getThemeMeta(theme);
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
    return function () {
      alive = false;
      unsub();
      if (drawTimerRef.current) {
        clearTimeout(drawTimerRef.current);
        drawTimerRef.current = null;
      }
      canvasCacheRef.current = { node: null, ctx: null, width: 0, height: 0, dpr: 2 };
    };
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

  const skillOptions = useMemo(function () {
    return ['全部技艺'].concat(DATA.skills.map(function (s) { return s.name; })).concat(['五行石']);
  }, []);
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
    return rankItems(viewPoints, allItems, allItems.length);
  }, [viewPoints, allItems]);

  const focusItem = useMemo(function () {
    if (focusKey) {
      for (let i = 0; i < allItems.length; i++) {
        if (allItems[i].key === focusKey) return allItems[i];
      }
    }
    if (ranked.length) {
      let bestProd = null;
      let bestAny = ranked[0];
      for (let i = 0; i < ranked.length; i++) {
        const r = ranked[i];
        if (r.summary.last > bestAny.summary.last) bestAny = r;
        if (r.item.kind === 'product' && (!bestProd || r.summary.last > bestProd.summary.last)) {
          bestProd = r;
        }
      }
      return (bestProd || bestAny).item;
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
      path: buildPath('/analytics/pages/trends/index', { server: state.serverId, item: focusItem ? focusItem.key : undefined, range: range })
    };
  });

  const summary = useMemo(function () {
    return summarize(focusSeries);
  }, [focusSeries]);

  const isCustom = meta.serverIds.indexOf(state.serverId) === -1;
  const serverName = (findServer(state, state.serverId) || {}).name || '—';
  const focusStarred = focusItem ? isFavorited(state, focusItem.key) : false;
  const focusFavEntry = focusItem ? getFavoriteEntry(state, focusItem.key) : null;
  const starUri = useMemo(function () {
    return getStarIconUri(focusStarred, themeMeta.onStar, themeMeta.lineStrong, 2);
  }, [focusStarred, themeMeta.onStar, themeMeta.lineStrong]);

  const favQuickItems = useMemo(function () {
    const favs = (state && state.favorites) || {};
    const keys = Object.keys(favs);
    if (!keys.length) return [];
    const byKey = Object.create(null);
    for (let i = 0; i < allItems.length; i++) byKey[allItems[i].key] = allItems[i];
    const out = [];
    for (let i = 0; i < keys.length && out.length < 12; i++) {
      if (byKey[keys[i]]) out.push(byKey[keys[i]]);
    }
    return out;
  }, [state.favorites, allItems]);

  const rankStats = useMemo(function () {
    let up = 0;
    let down = 0;
    let fav = 0;
    const favMap = (state && state.favorites) || {};
    for (let i = 0; i < ranked.length; i++) {
      const r = ranked[i];
      if (r.summary.changePct > 0) up++;
      else if (r.summary.changePct < 0) down++;
      if (favMap[r.item.key]) fav++;
    }
    return { up: up, down: down, fav: fav };
  }, [ranked, state.favorites]);

  const rankedFiltered = useMemo(function () {
    if (rankFilter === 'all') return ranked;
    const favMap = (state && state.favorites) || {};
    return ranked.filter(function (r) {
      if (rankFilter === 'fav') return !!favMap[r.item.key];
      if (rankFilter === 'up') return r.summary.changePct > 0;
      if (rankFilter === 'down') return r.summary.changePct < 0;
      return true;
    });
  }, [ranked, rankFilter, state.favorites]);

  const visibleNodes = useMemo(function () {
    const len = viewPoints.length;
    if (!len) return [];
    const take = Math.min(len, nodeLimit);
    const out = new Array(take);
    for (let i = 0; i < take; i++) {
      out[i] = viewPoints[len - 1 - i];
    }
    return out;
  }, [viewPoints, nodeLimit]);

  const pickerItems = useMemo(function () {
    if (!showItemPicker) return [];
    return allItems.map(function (i) {
      return { id: i.key, name: i.name, sub: i.skillName + (i.tierName ? ' · ' + i.tierName : '') };
    });
  }, [showItemPicker, allItems]);

  useEffect(function () {
    setRankLimit(RANK_PAGE);
    setNodeLimit(NODE_PAGE);
  }, [range, type, skillId]);

  useEffect(function () {
    if (!meta.points) return;
    if (drawTimerRef.current) {
      clearTimeout(drawTimerRef.current);
      drawTimerRef.current = null;
    }
    const valid = (focusSeries || []).filter(function (p) { return p && Number.isFinite(Number(p.price)); });
    const cache = canvasCacheRef.current;
    if (cache.node && cache.ctx && cache.width > 0 && cache.height > 0) {
      paintSeries(cache, valid, theme, focusFavEntry);
      return;
    }
    drawTimerRef.current = setTimeout(function () {
      drawTimerRef.current = null;
      const query = Taro.createSelectorQuery();
      query.select('#trend-canvas').fields({ node: true, size: true }).exec(function (res) {
        const info = res && res[0];
        if (!info || !info.node) return;
        const ctx = info.node.getContext('2d');
        if (!ctx) return;
        canvasCacheRef.current = {
          node: info.node,
          ctx: ctx,
          width: Math.max(1, Number(info.width) || 0),
          height: Math.max(1, Number(info.height) || 0),
          dpr: getDpr()
        };
        paintSeries(canvasCacheRef.current, valid, theme, focusFavEntry);
      });
    }, 30);
  }, [focusSeries, theme, focusFavEntry, meta.points]);

  function copyNodes() {
    const lines = ['时间,价格,有价物品,变化物品,来源'];
    for (let i = viewPoints.length - 1; i >= 0; i--) {
      const point = viewPoints[i];
      const price = focusItem ? priceOfPoint(point, focusItem) : null;
      lines.push([trendAtText(point.at), price == null ? '' : price, point.pricedCount, point.changed, point.source === 'seed' ? '基准' : '更新'].join(','));
    }
    Taro.setClipboardData({ data: lines.join('\n') });
    Taro.showToast({ title: '已复制历史节点 CSV', icon: 'none' });
  }

  useReachBottom(function () {
    if (rankedFiltered.length > rankLimit) {
      setRankLimit(function (n) { return Math.min(rankedFiltered.length, n + 30); });
    } else if (viewPoints.length > nodeLimit) {
      setNodeLimit(function (n) { return Math.min(viewPoints.length, n + 40); });
    }
  });

  if (!meta.points) {
    return (
      <View className='v5-page'>
        <StageHeader back title='物价走势' />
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
            <Text style={{ display: 'block', fontSize: '24rpx', fontWeight: 800, color: 'var(--primary-ink)' }}>
              {serverName}{focusItem ? ' · ' + focusItem.skillName : ' · ' + meta.sourceLabel}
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
          快照 {meta.updatedAt ? meta.updatedAt.slice(5, 16).replace('T', ' ') : '—'} · {meta.sourceLabel}
        </Text>
      </View>

      {favQuickItems.length > 0 ? (
        <View className='v5-card' style={{ padding: '16rpx 20rpx' }}>
          <Text className='v2-tiny' style={{ marginBottom: '10rpx', fontWeight: 800, color: 'var(--ink-2)' }}>★ 关注快切</Text>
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
        <Seg value={range} options={RANGE_OPTIONS} onChange={setRange} />
        <View style={{ marginTop: '12rpx' }}>
          <Seg value={type} options={TYPE_OPTIONS} onChange={setType} />
        </View>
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
          { k: '最新价', v: summary.last == null ? '—' : fmt(summary.last, 2), u: '金' },
          { k: '区间涨跌', v: summary.changePct == null ? '—' : fmtPct(summary.changePct / 100, 1), tone: summary.changePct > 0 ? 'v2-pos' : summary.changePct < 0 ? 'v2-neg' : '' },
          { k: '区间最高', v: summary.max == null ? '—' : fmt(summary.max, 2), u: '金' },
          { k: '区间最低', v: summary.min == null ? '—' : fmt(summary.min, 2), u: '金' }
        ]}
      />

      <View className='v5-sec-h'>
        <Text className='v5-sec-t'>价格曲线</Text>
        <Text className='v5-sec-s'>{summary.count} 节点</Text>
      </View>
      <View className='v5-card'>
        <View className='trend-canvas-wrap'>
          <Canvas type='2d' id='trend-canvas' canvasId='trend-canvas' className='trend-canvas' style={{ width: '100%', height: '320rpx' }} />
          {!focusSeries.length ? <View className='trend-canvas-empty'><Text className='v2-tiny'>当前筛选没有价格节点</Text></View> : null}
        </View>
      </View>

      <View className='v5-sec-h'>
        <Text className='v5-sec-t'>区间涨跌榜</Text>
        <Text className='v5-sec-s'>涨 {rankStats.up} / 跌 {rankStats.down}</Text>
      </View>
      <View className='v5-chip-row' style={{ marginBottom: '12rpx' }}>
        <View className={'v5-chip v5-press' + (rankFilter === 'all' ? ' on' : '')} onClick={function () { setRankFilter('all'); setRankLimit(RANK_PAGE); }}><Text className='v5-unskew'>全部 {ranked.length}</Text></View>
        {favQuickItems.length > 0 ? (
          <View className={'v5-chip v5-press' + (rankFilter === 'fav' ? ' on' : '')} onClick={function () { setRankFilter('fav'); setRankLimit(RANK_PAGE); }}><Text className='v5-unskew'>★ 关注 {rankStats.fav}</Text></View>
        ) : null}
        <View className={'v5-chip v5-press' + (rankFilter === 'up' ? ' on' : '')} onClick={function () { setRankFilter('up'); setRankLimit(RANK_PAGE); }}><Text className='v5-unskew'>上涨 {rankStats.up}</Text></View>
        <View className={'v5-chip v5-press' + (rankFilter === 'down' ? ' on' : '')} onClick={function () { setRankFilter('down'); setRankLimit(RANK_PAGE); }}><Text className='v5-unskew'>下跌 {rankStats.down}</Text></View>
      </View>

      <View className='v5-card' style={{ padding: '6rpx 22rpx' }}>
        {rankedFiltered.slice(0, rankLimit).map(function (row, i) {
          const change = row.summary.changePct;
          const active = focusItem && row.item.key === focusItem.key;
          return (
            <View
              className='v5-row v5-press'
              key={row.item.key}
              style={active ? { background: 'var(--star-bg)', margin: '0 -14rpx', padding: '18rpx 14rpx', borderRadius: '18rpx' } : undefined}
              onClick={function () { setFocusKey(row.item.key); }}
            >
              <Text className='v5-num' style={{ width: '40rpx', fontSize: '24rpx', fontWeight: 900, color: i === 0 ? 'var(--primary-ink)' : 'var(--ink-3)', flexShrink: 0 }}>{i + 1}</Text>
              <View className='v5-row-main'>
                <Text className='v5-row-nm'>{row.item.name}</Text>
                <Text className='v5-row-ds'>{row.item.skillName} · 最新 {fmt(row.summary.last, 2)} 金</Text>
              </View>
              <Text className={'v5-num ' + (change > 0 ? 'v5-pos' : change < 0 ? 'v5-neg' : 'v5-muted')} style={{ fontSize: '27rpx', fontWeight: 900, flexShrink: 0 }}>{fmtPct(change / 100, 1)}</Text>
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
        <Text className='v5-sec-t'>历史节点 ({viewPoints.length})</Text>
        <View className='v5-act-pill v5-press' onClick={copyNodes}>
          <Text className='v5-unskew'>导出 CSV</Text>
        </View>
      </View>
      <View className='v5-card' style={{ padding: '6rpx 22rpx' }}>
        {visibleNodes.map(function (point, i) {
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
      {viewPoints.length > visibleNodes.length ? (
        <View className='v5-btn v5-btn-soft v5-btn-block v5-press' style={{ marginTop: '14rpx' }}
          onClick={function () { setNodeLimit(nodeLimit + 40); }}>
          <Text className='v5-unskew-lg'>加载更多节点 · {visibleNodes.length} / {viewPoints.length}</Text>
        </View>
      ) : null}

      <DataNote />

      <ItemPicker
        open={showItemPicker}
        title='选择物品'
        items={pickerItems}
        value={focusKey}
        onSelect={function (it) { setFocusKey(it.id); setShowItemPicker(false); }}
        onClose={function () { setShowItemPicker(false); }}
      />
      <BackTop subPage />
    </View>
  );
}

export default withTheme(Trends);
