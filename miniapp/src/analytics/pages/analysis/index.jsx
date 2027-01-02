import withTheme from '../../../components/withTheme';
import { useMemo, useState } from 'react';
import { View, Text, Image, Picker, ScrollView } from '@tarojs/components';
import Taro, { useReachBottom, useRouter } from '@tarojs/taro';
import StageHeader from '../../../components/StageHeader';
import BasketBar from '../../../components/BasketBar';
import BackTop from '../../../components/BackTop';
import Seg from '../../../components/Seg';
import DataNote from '../../../components/DataNote';
import ShareButton from '../../../components/ShareButton';
import { useStore } from '../../../store';
import { DATA, rowsOf, median, simulate, sortRows, findServer } from '../../../shared/engine';
import { fmt, fmtInt, fmtSigned, fmtWan } from '../../../shared/format';
import { gradeOf as auditGrade } from '../../../shared/landability';
import { vibrate } from '../../../shared/haptics';
import { getTheme, getThemeMeta } from '../../../shared/theme';
import { getIconUri } from '../../../shared/icons';
import { usePageShare, buildPath } from '../../../shared/share';

const PAGE_SIZE = 20;

function Analysis() {
  const [state, actions] = useStore();
  const router = useRouter();
  const budget = Math.max(100, Number(state.settings && state.settings.energyBudget) || 3000);
  const [view, setView] = useState('ab');
  const [type, setType] = useState('all');
  const [skillId, setSkillId] = useState((router.params && router.params.skill) || '');
  const [aId, setAId] = useState('');
  const [bId, setBId] = useState('');
  const [selBubbleId, setSelBubbleId] = useState('');
  const [limit, setLimit] = useState(PAGE_SIZE);

  const meta = getThemeMeta(getTheme(state));
  const shareIcon = useMemo(function () { return getIconUri('share', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);
  const hapticsOn = state.settings && state.settings.haptics !== false;
  const critPct = Math.round((Number(state.settings && state.settings.critRate) || 0) * 100);
  const realizableMode = !(state.settings && state.settings.realizableMode === false);

  const rows = useMemo(function () {
    return rowsOf(state, { serverId: state.serverId, basis: state.settings.basis }).map(function (r) {
      const g = auditGrade(r.recipe, state.serverId, r.calc);
      const reason = g.grade === 'C' && r.calc.missing ? '材料或产物缺价' : g.reason;
      return Object.assign({}, r, { land: Object.assign({}, g, { reason: reason }) });
    });
  }, [state.items, state.recipes, state.serverId, state.settings, state.prices, state.fixedPrices, state.marketPrices, state.marketMeta]);

  const abRows = useMemo(function () { return rows.filter(function (r) { return r.land.grade === 'A' || r.land.grade === 'B'; }); }, [rows]);
  const validAb = useMemo(function () { return abRows.filter(function (r) { return !r.calc.missing && r.calc.perEnergy != null; }); }, [abRows]);
  const best = useMemo(function () {
    return validAb.slice().sort(function (a, b) { return b.calc.perEnergy - a.calc.perEnergy; })[0] || null;
  }, [validAb]);
  const med = useMemo(function () { return median(validAb.map(function (r) { return r.calc.perEnergy; })); }, [validAb]);
  const plan = useMemo(function () { return simulate(abRows, budget); }, [abRows, budget]);

  const sorted = useMemo(function () {
    const scoped = rows.filter(function (r) {
      if (skillId && r.recipe.skillId !== skillId) return false;
      if (type !== 'all' && r.type !== type) return false;
      if (view === 'ab' && r.land.grade === 'C') return false;
      return true;
    });
    return sortRows(scoped.filter(function (r) { return !r.calc.missing || view === 'all'; }), 'perEnergy', 'desc');
  }, [rows, skillId, type, view]);

  const bubbleRows = useMemo(function () {
    return validAb.slice().sort(function (a, b) { return b.calc.perEnergy - a.calc.perEnergy; }).slice(0, 36);
  }, [validAb]);
  const costs = bubbleRows.map(function (r) { return r.calc.totalCost; });
  const pers = bubbleRows.map(function (r) { return r.calc.perEnergy; });
  const minCost = costs.length ? Math.min.apply(null, costs) : 0;
  const maxCost = costs.length ? Math.max.apply(null, costs) : 1;
  const minPer = pers.length ? Math.min.apply(null, pers) : 0;
  const maxPerV = pers.length ? Math.max.apply(null, pers) : 1;
  const maxEnergy = bubbleRows.length ? Math.max.apply(null, bubbleRows.map(function (r) { return r.calc.energy || 0; })) : 1;
  const topIds = useMemo(function () {
    return validAb.slice().sort(function (a, b) { return b.calc.perEnergy - a.calc.perEnergy; }).slice(0, 3).map(function (r) { return r.recipe.id; });
  }, [validAb]);
  const selBubble = bubbleRows.find(function (r) { return r.recipe.id === selBubbleId; }) || bubbleRows[0] || null;

  const comparePool = useMemo(function () {
    return validAb.slice().sort(function (a, b) { return b.calc.perEnergy - a.calc.perEnergy; });
  }, [validAb]);
  const rA = comparePool.find(function (r) { return r.recipe.id === aId; }) || comparePool[0] || null;
  const rB = comparePool.find(function (r) { return r.recipe.id === bId; }) || comparePool[1] || null;
  const compareNames = comparePool.map(function (r) { return r.recipe.name; });
  const idxA = rA ? comparePool.findIndex(function (r) { return r.recipe.id === rA.recipe.id; }) : -1;
  const idxB = rB ? comparePool.findIndex(function (r) { return r.recipe.id === rB.recipe.id; }) : -1;

  const visible = sorted.slice(0, limit);
  const doableCount = abRows.length;

  useReachBottom(function () {
    if (sorted.length > limit) {
      setLimit(function (n) { return Math.min(sorted.length, n + PAGE_SIZE); });
    }
  });

  usePageShare(function () {
    const server = findServer(state, state.serverId) || { name: '本服' };
    const topStr = best ? ' · 榜首「' + best.recipe.name + '」' + fmt(best.calc.perEnergy, 2) + ' 金/点' : '';
    return {
      title: '【' + server.name + '】收益分析：可做 ' + doableCount + ' 项' + topStr,
      path: buildPath('/analytics/pages/analysis/index', { server: state.serverId, skill: skillId || undefined })
    };
  });

  function openRecipe(id) { Taro.navigateTo({ url: '/pages/recipe/index?id=' + id }); }
  function copyCsv() {
    const lines = ['配方,技艺,评级,总成本,税后产值,利润,精力,金每精力,备注'];
    sorted.forEach(function (r) {
      lines.push([
        r.recipe.name, r.skill.name, r.land.label,
        fmt(r.calc.totalCost, 2), fmt(r.calc.outputValue, 2), fmtSigned(r.calc.profit, 2),
        fmtInt(r.calc.energy), r.calc.missing ? '' : fmt(r.calc.perEnergy, 2), r.land.reason
      ].join(','));
    });
    Taro.setClipboardData({ data: lines.join('\n') });
    Taro.showToast({ title: '已复制 ' + sorted.length + ' 行 CSV', icon: 'none' });
  }

  return (
    <View className='v5-page'>
      <StageHeader
        back
        title='精力收益分析'
        right={
          <View style={{ display: 'flex', alignItems: 'center', gap: '10rpx' }}>
            <View
              className='v5-act-pill v5-press'
              onClick={function () {
                vibrate('light', hapticsOn);
                const next = actions.setRealizableMode(!realizableMode);
                Taro.showToast({ title: next ? '已切实战扣压价' : '已切账面挂牌', icon: 'none' });
              }}
            >
              <Text className='v5-unskew'>{critPct}% · {realizableMode ? '实战 ⇄' : '账面 ⇄'}</Text>
            </View>
            <ShareButton className='v5-nav-icon v5-press'>
              <View className='v5-unskew'>
                <Image className='v5-ico' src={shareIcon} mode='aspectFit' />
              </View>
            </ShareButton>
          </View>
        }
      />

      <View className='v5-kpi-grid' style={{ marginTop: 0, marginBottom: '20rpx' }}>
        <View className='v5-kpi-cell'>
          <Text className='v5-kpi-lbl'>最高可做</Text>
          <Text className='v5-num v5-kpi-val' style={{ color: 'var(--ok-ink)' }}>
            {best ? fmt(best.calc.perEnergy, 2) : '—'}
          </Text>
        </View>
        <View className='v5-kpi-cell'>
          <Text className='v5-kpi-lbl'>可做中位</Text>
          <Text className='v5-num v5-kpi-val'>
            {med == null ? '—' : fmt(med, 2)}
          </Text>
        </View>
        <View className='v5-kpi-cell'>
          <Text className='v5-kpi-lbl'>满精组合</Text>
          <Text className='v5-num v5-kpi-val' style={{ color: 'var(--warn-ink)' }}>
            {fmtWan(plan.profit, 1)}
          </Text>
        </View>
      </View>

      <View className='v5-sec-h' style={{ marginTop: 0 }}>
        <Text className='v5-sec-t'>成本 × 精力收益象限</Text>
      </View>
      <View className='v5-card-featured'>
        <View className='v2-chart'>
          <View className='v2-chart-y'>
            <Text>{fmt(maxPerV, 1)}</Text>
            <Text>{fmt((maxPerV + minPer) / 2, 1)}</Text>
            <Text>{fmt(minPer, 1)}</Text>
          </View>
          <View className='v2-scatter' style={{ flex: 1, margin: 0 }}>
            <View className='v2-grid-line' style={{ top: '25%' }} />
            <View className='v2-grid-line' style={{ top: '50%' }} />
            <View className='v2-grid-line' style={{ top: '75%' }} />
            {bubbleRows.map(function (r) {
              const x = maxCost > minCost ? (r.calc.totalCost - minCost) / (maxCost - minCost) : 0.5;
              const y = maxPerV > minPer ? (r.calc.perEnergy - minPer) / (maxPerV - minPer) : 0.5;
              const isSel = selBubble && selBubble.recipe.id === r.recipe.id;
              const size = (isSel ? 36 : 24) + Math.round((Math.max(0, r.calc.energy) / Math.max(1, maxEnergy)) * 24);
              return (
                <View
                  key={r.recipe.id}
                  className={'v2-bubble' + (topIds.indexOf(r.recipe.id) !== -1 ? ' top' : '') + (isSel ? ' sel' : '')}
                  style={{
                    left: (6 + x * 88) + '%',
                    bottom: (6 + y * 84) + '%',
                    width: size + 'rpx',
                    height: size + 'rpx'
                  }}
                  onClick={function () {
                    vibrate('light', hapticsOn);
                    setSelBubbleId(r.recipe.id);
                  }}
                />
              );
            })}
          </View>
        </View>
        <View className='v2-axis' style={{ paddingLeft: '90rpx' }}>
          <Text>{fmt(minCost, 0)} 金</Text>
          <Text>{fmt(maxCost, 0)} 金</Text>
        </View>

        {selBubble ? (
          <View
            className='v4-bento-row v5-press'
            style={{ marginTop: '16rpx' }}
            onClick={function () { openRecipe(selBubble.recipe.id); }}
          >
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={{ display: 'block', fontSize: '26rpx', fontWeight: 900 }}>{selBubble.recipe.name}</Text>
              <Text className='v2-tiny'>成本 {fmt(selBubble.calc.totalCost, 0)} 金 · {fmtInt(selBubble.calc.energy)} 精力</Text>
            </View>
            <Text className={'v5-num ' + (selBubble.calc.perEnergy >= 0 ? 'v5-pos' : 'v5-neg')} style={{ fontSize: '26rpx', fontWeight: 900 }}>{fmt(selBubble.calc.perEnergy, 2)} 金/点 ›</Text>
          </View>
        ) : null}
      </View>

      <View className='v5-sec-h'>
        <Text className='v5-sec-t'>双配方同口径对比</Text>
      </View>
      <View className='v5-card'>
        {rA && rB ? (
          <View>
            <View style={{ display: 'flex', alignItems: 'center', gap: '12rpx' }}>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Picker mode='selector' range={compareNames} value={idxA}
                  onChange={function (e) { setAId(comparePool[Number(e.detail.value)].recipe.id); }}>
                  <View className='picker' style={{ height: '72rpx' }}>
                    <Text style={{ fontSize: '24rpx', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{rA.recipe.name}</Text>
                    <Text className='arrow'>▾</Text>
                  </View>
                </Picker>
              </View>
              <Text style={{ fontSize: '24rpx', fontWeight: 900, color: 'var(--primary-ink)' }}>VS</Text>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Picker mode='selector' range={compareNames} value={idxB}
                  onChange={function (e) { setBId(comparePool[Number(e.detail.value)].recipe.id); }}>
                  <View className='picker' style={{ height: '72rpx' }}>
                    <Text style={{ fontSize: '24rpx', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{rB.recipe.name}</Text>
                    <Text className='arrow'>▾</Text>
                  </View>
                </Picker>
              </View>
            </View>

            {[
              ['收益/精力', rA.calc.perEnergy, rB.calc.perEnergy, function (v) { return fmt(v, 2); }, true],
              ['单次利润', rA.calc.profit, rB.calc.profit, function (v) { return fmtSigned(v, 0); }, true],
              ['总成本', rA.calc.totalCost, rB.calc.totalCost, function (v) { return fmt(v, 0); }, false],
              ['精力', rA.calc.energy, rB.calc.energy, function (v) { return fmtInt(v); }, false]
            ].map(function (row) {
              const maxV = Math.max(Math.abs(row[1]), Math.abs(row[2]), 1);
              const wA = Math.max(8, Math.round((Math.max(0, row[1]) / maxV) * 100));
              const wB = Math.max(8, Math.round((Math.max(0, row[2]) / maxV) * 100));
              const aWin = row[4] ? row[1] >= row[2] : row[1] <= row[2];
              return (
                <View key={row[0]} style={{ marginTop: '18rpx' }}>
                  <View style={{ display: 'flex', justifyContent: 'space-between', fontSize: '24rpx' }}>
                    <Text className='v5-num' style={{ fontWeight: 800, color: aWin ? 'var(--ok-ink)' : 'var(--ink-2)' }}>{row[3](row[1])}</Text>
                    <Text style={{ color: 'var(--ink-3)', fontWeight: 700 }}>{row[0]}</Text>
                    <Text className='v5-num' style={{ fontWeight: 800, color: !aWin ? 'var(--ok-ink)' : 'var(--ink-2)' }}>{row[3](row[2])}</Text>
                  </View>
                  <View style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10rpx', marginTop: '8rpx' }}>
                    <View className='v5-vs-track v5-vs-track-l'>
                      <View className={aWin ? 'v5-vs-fill-win' : 'v5-vs-fill-lose'} style={{ width: wA + '%' }} />
                    </View>
                    <View className='v5-vs-track'>
                      <View className={!aWin ? 'v5-vs-fill-win' : 'v5-vs-fill-lose'} style={{ width: wB + '%' }} />
                    </View>
                  </View>
                </View>
              );
            })}

            <View style={{ marginTop: '18rpx', padding: '14rpx 16rpx', borderRadius: '20rpx', background: 'var(--mint-bg)', border: 'var(--border-pill)', color: 'var(--ok-ink)', textAlign: 'center', fontSize: '24rpx', fontWeight: 900 }}>
              胜出差值：{rA.calc.perEnergy >= rB.calc.perEnergy ? rA.recipe.name : rB.recipe.name} 每点多赚 +{fmt(Math.abs((rA.calc.perEnergy || 0) - (rB.calc.perEnergy || 0)), 2)} 金
            </View>
          </View>
        ) : <View className='v2-empty'><View className='t'>暂无可对比配方</View></View>}
      </View>

      <View className='v5-sec-h'>
        <Text className='v5-sec-t'>完整收益表 ({sorted.length})</Text>
        <View style={{ display: 'flex', gap: '10rpx' }}>
          <View
            className='v5-act-pill v5-press'
            onClick={function () {
              vibrate('light', hapticsOn);
              setView(view === 'ab' ? 'all' : 'ab');
              setLimit(PAGE_SIZE);
            }}
          >
            <Text className='v5-unskew'>{view === 'ab' ? '仅可做 ✓' : '含不可做'}</Text>
          </View>
          <View className='v5-act-pill v5-press' onClick={copyCsv}>
            <Text className='v5-unskew'>导出 CSV</Text>
          </View>
        </View>
      </View>
      <Seg
        value={type}
        options={[{ value: 'all', label: '全部' }, { value: 'craft', label: '制造' }, { value: 'gather', label: '采集' }]}
        onChange={function (v) { setType(v); setLimit(PAGE_SIZE); }}
      />
      <ScrollView scrollX className='st-server-scroll' showScrollbar={false}>
        <View className='st-server-chips'>
          <View className={'v5-chip v5-press' + (!skillId ? ' on' : '')} style={{ minHeight: '56rpx', padding: '0 20rpx' }} onClick={function () { setSkillId(''); setLimit(PAGE_SIZE); }}>
            <Text className='v5-unskew'>全部技艺</Text>
          </View>
          {DATA.skills.map(function (s) {
            return (
              <View key={s.id} className={'v5-chip v5-press' + (skillId === s.id ? ' on' : '')} style={{ minHeight: '56rpx', padding: '0 20rpx' }} onClick={function () { setSkillId(s.id); setLimit(PAGE_SIZE); }}>
                <Text className='v5-unskew'>{s.name}</Text>
              </View>
            );
          })}
        </View>
      </ScrollView>

      <View className='v5-card' style={{ marginTop: '14rpx', padding: '6rpx 22rpx' }}>
        {visible.map(function (r) {
          const g = r.land;
          const circ = r.calc && r.calc.circ;
          const inCnt = (state.basket && state.basket[r.recipe.id]) || 0;
          return (
            <View className='v5-row' key={r.recipe.id}>
              <View className='v5-row-main' onClick={function () { openRecipe(r.recipe.id); }}>
                <View style={{ display: 'flex', alignItems: 'center', gap: '8rpx', flexWrap: 'wrap' }}>
                  <Text className='v5-row-nm'>{r.recipe.name}</Text>
                  {circ && r.type === 'craft' ? (
                    <Text className={'v5-pill ' + (circ.cls || 'info')}><Text className='v5-unskew'>{r.calc.emptyBook ? '空盘' : circ.shortLabel}</Text></Text>
                  ) : (
                    <Text className={'v5-pill ' + (g.cls || 'info')}><Text className='v5-unskew'>{g.label}</Text></Text>
                  )}
                </View>
                <Text className='v5-row-ds'>
                  {r.skill.name} · 成本 {fmt(r.calc.totalCost, 0)} · {fmtInt(r.calc.energy)} 精
                </Text>
              </View>
              <Text className={'v5-num ' + (r.calc.missing ? 'v5-muted' : r.calc.perEnergy >= 0 ? 'v5-pos' : 'v5-neg')} style={{ fontSize: '27rpx', fontWeight: 900 }}>
                {r.calc.missing ? '—' : fmt(r.calc.perEnergy, 2)}
              </Text>
              <View
                className={'v5-btn v5-btn-sm v5-press' + (inCnt ? '' : ' v5-btn-soft')}
                onClick={function () {
                  vibrate('medium', hapticsOn);
                  actions.addBasket(r.recipe.id, 1);
                  Taro.showToast({ title: '已加入备料单 +1 次', icon: 'none' });
                }}
              >
                <Text className='v5-unskew-lg'>{inCnt ? '×' + inCnt + '＋' : '＋备料'}</Text>
              </View>
            </View>
          );
        })}
      </View>
      {sorted.length > visible.length ? (
        <View className='v5-btn v5-btn-soft v5-btn-block v5-press' style={{ marginTop: '14rpx' }} onClick={function () { setLimit(limit + PAGE_SIZE); }}>
          <Text className='v5-unskew-lg'>加载更多 · {visible.length} / {sorted.length}</Text>
        </View>
      ) : null}

      <DataNote />

      <BasketBar />
      <BackTop subPage />
    </View>
  );
}

export default withTheme(Analysis);
