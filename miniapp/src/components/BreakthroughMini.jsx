import { useEffect, useMemo, useState } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useStore } from '../store';
import {
  allSkillsSummary, SKILL_IDS, isBreakthroughReady, ensureBreakthroughData, subscribeBreakthrough
} from '../shared/breakthrough';
import { fmt, fmtInt, fmtSigned } from '../shared/format';

export default function BreakthroughMini() {
  const [state] = useStore();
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

  const list = useMemo(function () {
    if (!btReady) return [];
    return allSkillsSummary(state, 'gold');
  }, [state, btReady]);
  const top = list.slice(0, 4);
  const energyMin = Math.min.apply(null, list.filter(function (s) { return s.energy != null; }).map(function (s) { return s.energy; }));
  const energyMax = Math.max.apply(null, list.filter(function (s) { return s.energy != null; }).map(function (s) { return s.energy; }));
  const totalProfit = list.reduce(function (n, s) { return n + (Number(s.total) || 0); }, 0);
  const totalGate = list.reduce(function (n, s) { return n + (Number(s.gateCost) || 0); }, 0);
  const best = list.slice().sort(function (a, b) { return (b.total || 0) - (a.total || 0); })[0] || null;

  function open(skillId) {
    Taro.navigateTo({ url: '/pages/breakthrough/index?skill=' + (skillId || 'duanzao') });
  }

  return (
    <View className='card'>
      <View className='card-head'>
        <View className='flex1'>
          <Text className='card-title'>突破升级 · 1→50</Text>
          <Text className='card-sub'>晋秩突破 · 按本服物价算 1→50 最优路线</Text>
        </View>
        <View className='card-tool' onClick={function () { open(); }}>
          <Text className='badge badge-info'>查看路线 ›</Text>
        </View>
      </View>
      <View className='card-body' style={{ paddingTop: '6rpx' }}>
        <View className='bt-mini-kpis'>
          <View className='bt-mini'>
            <Text className='k'>1→50 经验</Text>
            <Text className='v'>{fmtInt(list[0] ? list[0].exp : 0)}</Text>
            <Text className='s'>5 点观测校准，暂共用门槛</Text>
          </View>
          <View className='bt-mini'>
            <Text className='k'>精力区间</Text>
            <Text className='v'>{fmtInt(energyMin)}–{fmtInt(energyMax)}</Text>
            <Text className='s'>制造经验 = 精力 ×2</Text>
          </View>
          <View className='bt-mini'>
            <Text className='k'>8 项合计收益</Text>
            <Text className={'v ' + (totalProfit > 0 ? 'pos' : totalProfit < 0 ? 'neg' : '')}>{fmtSigned(totalProfit, 0)}</Text>
            <Text className='s'>突破材料共 {fmt(totalGate, 0)} 金</Text>
          </View>
        </View>
        {best ? (
          <View className='bt-best'>
            <Text className='badge badge-positive'>最优路线</Text>
            <Text className='bt-best-name'>{best.name}</Text>
            <Text className='tiny dim'>精力 {fmtInt(best.energy)} · 净赚 {fmtSigned(best.total, 0)} 金</Text>
          </View>
        ) : null}
        {top.map(function (s, i) {
          return (
            <View className='bt-sum-row' key={s.skillId} onClick={function () { open(s.skillId); }}>
              <View className='rank'>{i + 1}</View>
              <View className='bt-sum-main'>
                <Text className='nm'>{s.name}<Text className='tiny dim'> · {s.type === 'gather' ? '采集' : '制造'}</Text></Text>
                <Text className='ds'>精力 {fmtInt(s.energy)} · 升级收益 {fmtSigned(s.profit, 0)} 金 · 突破材料 {fmt(s.gateCost, 0)} 金</Text>
              </View>
              <View className='bt-val'>
                <Text className={'v ' + (s.total > 0 ? 'pos' : s.total < 0 ? 'neg' : '')}>{fmtSigned(s.total, 0)}</Text>
                <Text className='u'>金</Text>
              </View>
            </View>
          );
        })}
      </View>
      <View className='card-foot'>
        合计收益 = 升级收益（产出 − 材料）− 突破材料；正数为赚。当前展示前 4 项，共 {SKILL_IDS.length} 项技艺。
      </View>
    </View>
  );
}
