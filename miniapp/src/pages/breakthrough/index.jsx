import withTheme from '../../components/withTheme';
import { useEffect, useMemo, useState } from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import { useRouter } from '@tarojs/taro';
import StageHeader from '../../components/StageHeader';
import Seg from '../../components/Seg';
import DataNote from '../../components/DataNote';
import Empty from '../../components/Empty';
import ShareButton from '../../components/ShareButton';
import { useStore } from '../../store';
import { DATA, findServer } from '../../shared/engine';
import {
  analyze, strategyLabel, formatRange, itemOf, gatherOutputs, BT,
  isBreakthroughReady, ensureBreakthroughData, subscribeBreakthrough
} from '../../shared/breakthrough';
import { fmt, fmtInt, fmtSigned, fmtWan } from '../../shared/format';
import { getTheme, getThemeMeta } from '../../shared/theme';
import { getIconUri } from '../../shared/icons';
import { usePageShare, buildPath } from '../../shared/share';

const STRATEGIES = [
  { value: 'gold', label: '金币优先' },
  { value: 'energy', label: '精力优先' },
  { value: 'effort', label: '省心' }
];

const NODES = [
  ['30级', '学徒'],
  ['35级', '巧匠'],
  ['40级', '名师'],
  ['45级', '宗师'],
  ['50级', '满级']
];

function Breakthrough() {
  const router = useRouter();
  const params = router.params || {};
  const [state] = useStore();
  const initSkill = DATA.skills.some(function (s) { return s.id === params.skill; }) ? params.skill : 'duanzao';
  const initStrategy = STRATEGIES.some(function (s) { return s.value === params.strategy; }) ? params.strategy : 'gold';
  const [skillId, setSkillId] = useState(initSkill);
  const [strategy, setStrategy] = useState(initStrategy);
  const [open, setOpen] = useState('');
  const [showExperience, setShowExperience] = useState(false);
  const [btReady, setBtReady] = useState(isBreakthroughReady);

  useEffect(function () {
    if (btReady) return function () {};
    let alive = true;
    const unsub = subscribeBreakthrough(function () {
      if (alive && isBreakthroughReady()) setBtReady(true);
    });
    ensureBreakthroughData().then(function () {
      if (alive && isBreakthroughReady()) setBtReady(true);
    });
    return function () {
      alive = false;
      unsub();
    };
  }, [btReady]);

  const meta = getThemeMeta(getTheme(state));
  const shareIcon = useMemo(function () { return getIconUri('share', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);

  const result = useMemo(function () {
    return analyze(state, skillId, strategy, null, 'mid');
  }, [state, skillId, strategy, btReady]);

  const t = result.totals;
  const isGather = result.meta.type === 'gather';
  const phase3050 = result.phases && result.phases[1];
  const phase3050Energy = phase3050 && phase3050.exp != null ? Math.round(phase3050.exp / 2) : null;
  const taxRate = state.settings.taxRate;

  usePageShare(function () {
    const server = findServer(state, state.serverId) || { name: '本服' };
    const metric = strategy === 'gold'
      ? (result.enough ? '净收益 ' + fmtWan(t.total, 2) + ' 金' : fmtInt(t.energy) + ' 精力')
      : '总耗 ' + fmtInt(t.energy) + ' 精力';
    return {
      title: '【' + server.name + '】' + result.meta.name + ' 1→50 晋秩突破路线（' + strategyLabel(strategy) + '）：' + metric,
      path: buildPath('/pages/breakthrough/index', { skill: skillId, strategy: strategy, server: state.serverId })
    };
  });

  function toggle(key) {
    setOpen(function (cur) { return cur === key ? '' : key; });
  }

  if (!btReady) {
    return (
      <View className='v5-page bt-page'>
        <StageHeader back title='晋秩突破 · 1→50' sub='正在载入模型…' />
        <View className='v5-card-featured' style={{ padding: '36rpx 24rpx', textAlign: 'center' }}>
          <Text className='v5-title-md'>正在加载晋秩突破数据…</Text>
          <Text className='v2-tiny' style={{ marginTop: '8rpx' }}>首次加载分包模型后即时展示 1→50 最优路线</Text>
        </View>
      </View>
    );
  }

  return (
    <View className='v5-page bt-page'>
      <StageHeader
        back
        title='晋秩突破 · 1→50'
        sub={result.meta.name + ' · ' + strategyLabel(strategy)}
        right={
          <ShareButton className='v5-nav-icon v5-press'>
            <View className='v5-unskew'>
              <Image className='v5-ico' src={shareIcon} mode='aspectFit' />
            </View>
          </ShareButton>
        }
      />

      <View className='v5-card-featured'>
        <Text style={{ display: 'block', fontSize: '23rpx', fontWeight: 700, color: 'var(--ink-2)' }}>
          {strategy === 'gold' ? '合计净收益（含晋秩材料）' : '冲级总精力'}
        </Text>
        <Text className='v5-num' style={{ display: 'block', fontSize: '46rpx', fontWeight: 900, color: 'var(--ok-ink)', marginTop: '6rpx' }}>
          {strategy === 'gold' ? (result.enough ? fmtWan(t.total, 2) + ' 金' : '部分缺价') : fmtInt(t.energy) + ' 精力'}
        </Text>
        <Text className='v5-num' style={{ display: 'block', fontSize: '23rpx', color: 'var(--ink-2)', marginTop: '4rpx' }}>
          {fmtInt(t.exp)} 经验 · {fmtInt(t.crafts)} 次 · 突破成本 {fmtWan(t.gateCost, 2)} 金
        </Text>

        <View style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20rpx', paddingTop: '18rpx', borderTop: '2rpx dashed var(--line)' }}>
          {NODES.map(function (node, idx) {
            return (
              <View key={node[0]} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <View className={'v4-bt-node' + (idx === 4 ? ' end' : '')}>
                  {idx === 4 ? '★' : idx + 1}
                </View>
                <Text style={{ fontSize: '22rpx', fontWeight: 800, color: 'var(--ink)', marginTop: '6rpx' }}>{node[0]}</Text>
                <Text style={{ fontSize: '21rpx', color: 'var(--ink-3)' }}>{node[1]}</Text>
              </View>
            );
          })}
        </View>
      </View>

      <ScrollView scrollX className='st-server-scroll' showScrollbar={false}>
        <View className='st-server-chips'>
          {DATA.skills.map(function (s) {
            return (
              <View key={s.id} className={'v5-chip v5-press' + (s.id === skillId ? ' on' : '')}
                style={{ minHeight: '60rpx', padding: '0 20rpx' }}
                onClick={function () { setSkillId(s.id); setOpen(''); }}>
                <Text className='v5-unskew'>{s.name}</Text>
              </View>
            );
          })}
        </View>
      </ScrollView>

      <View style={{ marginTop: '14rpx' }}>
        <Seg value={strategy} options={STRATEGIES} onChange={function (v) { setStrategy(v); setOpen(''); }} />
      </View>

      {strategy === 'gold' && !result.enough ? (
        <View className='notice' style={{ marginTop: '14rpx' }}>
          <Text className='ic'>!</Text>
          <Text>金币优先需要 1–30 级材料都有本服报价；当前有缺价，切到「精力优先」仍可看精力与次数。</Text>
        </View>
      ) : null}

      <View className='v5-card' style={{ marginTop: '16rpx' }}>
        <Text className='v5-title-md' style={{ marginBottom: '10rpx' }}>两阶段汇总 · 30→50（{isGather ? '采集' : '制造'}）</Text>
        {result.phases.map(function (ph) {
          return (
            <View className='v2-kv' key={ph.from}>
              <Text className='k'>{ph.from}→{ph.to} 级</Text>
              <Text className='v v5-num'>
                {fmtInt(ph.energy)} 精力 · {fmtInt(ph.crafts)} 次{strategy === 'gold' ? ' · ' + fmtWan(ph.total, 2) + ' 金' : ''}
              </Text>
            </View>
          );
        })}
        <View className='v2-kv'>
          <Text className='k'>30→50 理论精力（1:2）</Text>
          <Text className='v v5-num'>{phase3050Energy == null ? '—' : fmtInt(phase3050Energy)} 精力</Text>
        </View>
      </View>

      <View className='v5-card'>
        <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }} onClick={function () { setShowExperience(!showExperience); }}>
          <View className='flex1'>
            <Text className='v5-title-md'>逐级经验 {showExperience ? '▴' : '▾'}</Text>
            <Text className='v2-tiny'>1→30 共用实测 · 30→50 分表</Text>
          </View>
          <Text className='v5-pill info'><Text className='v5-unskew'>49 行</Text></Text>
        </View>
        {showExperience ? (
          <ScrollView scrollY style={{ height: '520rpx', marginTop: '14rpx' }}>
            {result.experience.map(function (xp) {
              const ratio = isGather && xp.from < 30 ? 3.2 : 2;
              return (
                <View className='bt-line' key={xp.from}>
                  <Text className='v5-num' style={{ fontWeight: 800 }}>{xp.from}→{xp.to}</Text>
                  <Text className='v5-num'>{fmtInt(xp.need)} 经验</Text>
                  <Text className='v2-tiny v5-num'>≈{fmtInt(xp.need / ratio)} 精力</Text>
                  <Text className={'v5-pill ' + (xp.source === 'observed' ? 'pos' : xp.source === 'extrapolated' ? 'warn' : 'info')}>
                    <Text className='v5-unskew'>{{ observed: '实测', interpolated: '插值', extrapolated: '外推' }[xp.source] || '估算'}</Text>
                  </Text>
                </View>
              );
            })}
          </ScrollView>
        ) : null}
      </View>

      <View className='v5-sec-h'>
        <Text className='v5-sec-t'>{result.meta.name} · 升级路线</Text>
        <Text className='v5-sec-s'>{result.routes.length} 段 · {strategyLabel(strategy)}</Text>
      </View>
      <View className='v5-card' style={{ padding: '8rpx 22rpx' }}>
        {result.routes.length ? result.routes.map(function (row, i) {
          if (row.kind === 'gate') {
            return <GateBlock key={'g' + row.level} k={'g' + row.level} gate={row} open={open} toggle={toggle} />;
          }
          if (row.kind === 'max') {
            return (
              <View className='bt-row bt-max' key='max'>
                <View className='bt-row-head'>
                  <View className='bt-band'><Text>50 级</Text></View>
                  <View className='bt-main'><Text className='nm'>满级</Text><Text className='ds'>45 级晋秩后继续升级</Text></View>
                </View>
              </View>
            );
          }
          const key = 'r' + i;
          const expanded = open === key;
          return (
            <View className='bt-row' key={key}>
              <View onClick={function () { toggle(key); }}>
                <View className='bt-row-head'>
                  <View className='bt-band'><Text>{formatRange(row.from, row.to)}</Text></View>
                  <View className='bt-main'>
                    <Text className='nm'>{row.name}</Text>
                    <Text className='ds'>{row.level ? 'Lv.' + row.level + (isGather ? ' 采集' : ' 配方') + ' · ' : ''}{fmtInt(row.energy)} 精力 ×{fmtInt(row.count)}</Text>
                  </View>
                  <View className='bt-val'>
                    <Text className={'v v5-num ' + (row.profit > 0 ? 'pos' : row.profit < 0 ? 'neg' : '')}>{fmtSigned(row.profit, 0)}</Text>
                    <Text className='u'>{fmtInt(row.totalEnergy)} 精力</Text>
                  </View>
                </View>
              </View>
              {expanded ? <RouteDetail row={row} taxRate={taxRate} state={state} energyOnly={strategy !== 'gold'} /> : null}
            </View>
          );
        }) : <Empty title='暂无可用路线' desc='补齐材料价格后再试。' />}
      </View>

      <View className='v5-sec-h'>
        <Text className='v5-sec-t'>晋秩突破材料</Text>
        <Text className='v5-sec-s'>30 / 35 / 40 / 45 级</Text>
      </View>
      <View className='v5-card'>
        {(BT.gates[skillId] || []).map(function (g) {
          return <GateBlock key={'gate' + g.l} k={'gate' + g.l} gate={result.gates.find(function (x) { return x.level === g.l; }) || { level: g.l, name: g.n, items: [], missingItems: [], cost: null }} open={open} toggle={toggle} full />;
        })}
      </View>

      <DataNote extra={'经验 1→30 共用实测 · 30→50 采集/制造分表 · 30 后 1 精力=2 经验'} />
    </View>
  );
}

function RouteDetail(props) {
  const row = props.row;
  const econ = row.econ;
  if (!econ) return null;
  if (props.energyOnly) {
    return <View className='bt-detail'><Text className='v2-tiny'>{fmtInt(row.need)} 经验 · {fmtInt(row.count)} 次 · {fmtInt(row.totalEnergy)} 精力 · 收益 {fmtSigned(row.profit, 0)} 金（仅对比）</Text></View>;
  }
  if (row.recipe && row.recipe.kind === 'gather') {
    const outs = gatherOutputs(props.state, row.recipe, props.state.serverId);
    return (
      <View className='bt-detail'>
        {outs.map(function (o, i) {
          return (
            <View className='bt-line' key={i}>
              <Text className='n'>{o.name} ×{o.qty}{o.chance < 0.999 ? '（' + Math.round(o.chance * 100) + '%）' : ''}</Text>
              <Text className={'v v5-num ' + (o.missing ? 'warn' : '')}>{o.missing ? '缺价' : fmt(o.unit, 2)}</Text>
            </View>
          );
        })}
      </View>
    );
  }
  return (
    <View className='bt-detail'>
      <View className='bt-detail-cols'>
        <View className='bt-detail-col'>
          <Text className='bt-detail-h'>材料</Text>
          {econ.mats.map(function (m, i) {
            return (
              <View className='bt-line' key={i}>
                <Text className='n'>{itemOf(m.idx).n} ×{fmtInt(m.qty)}</Text>
                <Text className={'v v5-num ' + (m.missing ? 'warn' : '')}>{m.missing ? '缺价' : fmt(m.unit, 2)}</Text>
              </View>
            );
          })}
        </View>
        <View className='bt-detail-col'>
          <Text className='bt-detail-h'>产出</Text>
          {econ.outs.map(function (o, i) {
            return (
              <View className='bt-line' key={i}>
                <Text className='n'>{itemOf(o.idx).n} ×{fmt(o.qty, 2)}</Text>
                <Text className={'v v5-num ' + (o.missing ? 'warn' : '')}>{o.missing ? '缺价' : fmt(o.unit, 2)}</Text>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
}

function GateBlock(props) {
  const gate = props.gate;
  const key = props.k || ('gate' + gate.level);
  const expanded = props.open === key;
  return (
    <View className={'bt-gate' + (props.full ? ' full' : '')}>
      <View className='bt-gate-head' onClick={function () { props.toggle(key); }}>
        <View className='bt-gate-ic'><Text>{gate.level}</Text></View>
        <View className='bt-main'>
          <Text className='nm'>{gate.name} · {gate.level} 级</Text>
          <Text className='ds'>{gate.items.length} 种材料 · {fmt(gate.cost, 0)} 金{gate.missing ? ' · 缺价' : ''}</Text>
        </View>
        <Text className='chev'>{expanded ? '▴' : '▾'}</Text>
      </View>
      {expanded ? (
        <View className='bt-detail'>
          {gate.items.map(function (it, i) {
            return (
              <View className='bt-line' key={i}>
                <View className='bt-line-main'>
                  <Text className='n'>{it.name} ×{fmtInt(it.qty)}</Text>
                </View>
                <Text className='v v5-num'>{it.missing ? '缺价' : fmt(it.sub, 0)}</Text>
              </View>
            );
          })}
        </View>
      ) : null}
    </View>
  );
}

export default withTheme(Breakthrough);
