import withTheme from '../../../components/withTheme';
import { useState } from 'react';
import { View, Text, Input, Picker } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import StageHeader from '../../../components/StageHeader';
import Empty from '../../../components/Empty';
import DataNote from '../../../components/DataNote';
import { useStore } from '../../../store';
import { findServer } from '../../../shared/engine';
import { stoneRecipe } from '../../../shared/stones';
import { fmt } from '../../../shared/format';
import { getTheme, getThemeMeta } from '../../../shared/theme';
import { usePageShare, buildPath } from '../../../shared/share';

const MODES = [
  { id: 'fast', name: '快速合成' },
  { id: 'optimal', name: '最优合成' },
  { id: 'jackpot', name: '跳级精炼' }
];
const LEVEL_NAMES = ['1级', '2级', '3级', '4级', '5级', '6级', '7级', '8级'];

function draftOf(recipe) {
  if (recipe) {
    return {
      id: recipe.id,
      name: recipe.name,
      mode: recipe.mode,
      target: recipe.target,
      primary: recipe.primary,
      energy: String(recipe.energy),
      fee: String(recipe.fee),
      inputs: (recipe.inputs || []).map(function (x) { return { level: x.level, qty: String(x.qty) }; }),
      outcomes: (recipe.outcomes || []).map(function (x) { return { level: x.level, chancePct: String(Number((x.chance * 100).toFixed(2))) }; }),
      custom: !!recipe.custom,
      edited: !!recipe.edited,
      verified: !!recipe.verified,
      source: recipe.source || '',
      note: recipe.note || ''
    };
  }
  return {
    id: null, name: '', mode: 'optimal', target: 6, primary: 6, energy: '10', fee: '0',
    inputs: [{ level: 4, qty: '12' }],
    outcomes: [{ level: 6, chancePct: '100' }],
    custom: true, edited: false, verified: false, source: '自定义公式', note: ''
  };
}

function StoneFormula() {
  const router = useRouter();
  const params = router.params || {};
  const id = params.id || null;
  const isNew = params.new === '1' || !id;
  const [state, actions] = useStore();
  const recipe = id ? stoneRecipe(state, id) : null;
  const [draft, setDraft] = useState(function () { return draftOf(isNew ? null : recipe); });
  const [errors, setErrors] = useState([]);
  const meta = getThemeMeta(getTheme(state));

  usePageShare(function () {
    const server = findServer(state, state.serverId) || { name: '本服' };
    if (!recipe || recipe.custom) {
      return {
        title: '【' + server.name + '】五行石合成公式与收益测算',
        path: buildPath('/pages/stones/index', { server: state.serverId })
      };
    }
    return {
      title: '【' + server.name + '】五行石公式：' + recipe.name,
      path: buildPath('/analytics/pages/stone-formula/index', { id: recipe.id, server: state.serverId })
    };
  });

  if (!isNew && !recipe) {
    return (
      <View className='v5-page'>
        <StageHeader back title='五行石公式' />
        <Empty title='公式不存在' desc='可能已被删除，返回五行石页重试。' />
      </View>
    );
  }

  function patch(next) {
    setDraft(Object.assign({}, draft, next));
  }

  function updateInput(i, next) {
    const list = draft.inputs.slice();
    list[i] = Object.assign({}, list[i], next);
    patch({ inputs: list });
  }

  function updateOutcome(i, next) {
    const list = draft.outcomes.slice();
    list[i] = Object.assign({}, list[i], next);
    patch({ outcomes: list });
  }

  function validate(d) {
    const errs = [];
    if (!String(d.name || '').trim()) errs.push('名称不能为空');
    const target = Number(d.target);
    const primary = Number(d.primary);
    if (!(target >= 2 && target <= 8)) errs.push('目标等级需在 2–8 级');
    if (!(primary >= 1 && primary <= 8)) errs.push('保底等级需在 1–8 级');
    if (!d.inputs.length) errs.push('至少需要一种投入材料');
    d.inputs.forEach(function (x, i) {
      if (!(Number(x.level) >= 1 && Number(x.level) <= 8)) errs.push('投入 ' + (i + 1) + ' 等级需在 1–8 级');
      if (!(Number(x.qty) > 0)) errs.push('投入 ' + (i + 1) + ' 数量需大于 0');
    });
    if (!d.outcomes.length) errs.push('至少需要一种产出');
    d.outcomes.forEach(function (x, i) {
      if (!(Number(x.level) >= 1 && Number(x.level) <= 8)) errs.push('产出 ' + (i + 1) + ' 等级需在 1–8 级');
      if (!(Number(x.chancePct) >= 0 && Number(x.chancePct) <= 100)) errs.push('产出 ' + (i + 1) + ' 概率需在 0–100%');
    });
    const sum = d.outcomes.reduce(function (a, x) { return a + (Number(x.chancePct) || 0); }, 0);
    if (sum > 100.001) errs.push('产出概率合计不能超过 100%（当前 ' + fmt(sum, 1) + '%）');
    if (d.outcomes.length && !d.outcomes.some(function (x) { return Number(x.level) === target; })) {
      errs.push('产出里缺少目标等级（' + target + '级）');
    }
    if (d.outcomes.length && !d.outcomes.some(function (x) { return Number(x.level) === primary; })) {
      errs.push('产出里缺少保底等级（' + primary + '级）');
    }
    if (Number(d.energy) < 0) errs.push('精力不能为负');
    if (Number(d.fee) < 0) errs.push('加工费不能为负');
    return errs;
  }

  function save() {
    const errs = validate(draft);
    if (errs.length) {
      setErrors(errs);
      Taro.showToast({ title: errs[0], icon: 'none' });
      return;
    }
    const saved = actions.saveStoneRecipe({
      id: draft.id,
      name: String(draft.name).trim(),
      mode: draft.mode,
      target: Number(draft.target),
      primary: Number(draft.primary),
      energy: Number(draft.energy),
      fee: Number(draft.fee),
      inputs: draft.inputs.map(function (x) { return { level: Number(x.level), qty: Number(x.qty) }; }),
      outcomes: draft.outcomes.map(function (x) { return { level: Number(x.level), chance: Number(x.chancePct) / 100 }; }),
      custom: draft.custom,
      verified: draft.verified,
      source: draft.source,
      note: draft.note
    });
    if (!saved) {
      Taro.showToast({ title: '保存失败', icon: 'none' });
      return;
    }
    setErrors([]);
    Taro.showToast({ title: '公式已保存', icon: 'none' });
    setTimeout(function () { Taro.navigateBack(); }, 300);
  }

  function remove() {
    Taro.showModal({
      title: '删除自定义公式',
      content: '删除后无法恢复，内置公式不受影响。',
      confirmText: '删除',
      confirmColor: meta.dangerInk,
      success: function (res) {
        if (res.confirm) {
          actions.deleteStoneRecipe(draft.id);
          Taro.showToast({ title: '已删除', icon: 'none' });
          setTimeout(function () { Taro.navigateBack(); }, 300);
        }
      }
    });
  }

  function reset() {
    Taro.showModal({
      title: '恢复默认公式',
      content: '将丢弃本机对该公式的修改与爆率覆盖。',
      success: function (res) {
        if (res.confirm) {
          actions.resetStoneRecipe(draft.id);
          Taro.showToast({ title: '已恢复默认', icon: 'none' });
          setTimeout(function () { Taro.navigateBack(); }, 300);
        }
      }
    });
  }

  const modeIdx = Math.max(0, MODES.findIndex(function (m) { return m.id === draft.mode; }));
  const sum = draft.outcomes.reduce(function (a, x) { return a + (Number(x.chancePct) || 0); }, 0);
  const hasOverride = !!(draft.id && ((state.stoneRecipeEdits || {})[draft.id] || (state.stoneChances || {})[draft.id]));

  return (
    <View className='v5-page'>
      <StageHeader
        back
        title={draft.id ? '编辑五行石公式' : '新增五行石公式'}
        right={
          draft.custom && draft.id ? (
            <View className='v5-act-pill danger v5-press' onClick={remove}>
              <Text className='v5-unskew'>删除</Text>
            </View>
          ) : !draft.custom && hasOverride ? (
            <View className='v5-act-pill v5-press' onClick={reset}>
              <Text className='v5-unskew'>恢复默认</Text>
            </View>
          ) : null
        }
      />

      <View className='v5-card'>
        {errors.length ? (
          <View className='notice'>
            <Text className='ic'>!</Text>
            <View className='flex1'>
              {errors.map(function (e, i) { return <Text key={i} style={{ display: 'block' }}>· {e}</Text>; })}
            </View>
          </View>
        ) : null}

        <View className='form-field'>
          <Text className='form-label'>公式名称</Text>
          <Input className='input' value={draft.name} placeholder='例如：跳级精炼 · 七级（4×六级）'
            placeholderStyle={'color:' + meta.muted} onInput={function (e) { patch({ name: e.detail.value }); }} />
        </View>

        <View className='form-grid'>
          <View className='form-field'>
            <Text className='form-label'>精炼方式</Text>
            <Picker mode='selector' range={MODES.map(function (m) { return m.name; })} value={modeIdx}
              onChange={function (e) { patch({ mode: MODES[Number(e.detail.value)].id }); }}>
              <View className='picker'><Text>{MODES[modeIdx].name}</Text><Text className='arrow'>▾</Text></View>
            </Picker>
          </View>
          <View className='form-field'>
            <Text className='form-label'>目标等级</Text>
            <Picker mode='selector' range={LEVEL_NAMES} value={Number(draft.target) - 1}
              onChange={function (e) { patch({ target: Number(e.detail.value) + 1 }); }}>
              <View className='picker'><Text>{draft.target}级</Text><Text className='arrow'>▾</Text></View>
            </Picker>
          </View>
          <View className='form-field'>
            <Text className='form-label'>保底等级</Text>
            <Picker mode='selector' range={LEVEL_NAMES} value={Number(draft.primary) - 1}
              onChange={function (e) { patch({ primary: Number(e.detail.value) + 1 }); }}>
              <View className='picker'><Text>{draft.primary}级</Text><Text className='arrow'>▾</Text></View>
            </Picker>
          </View>
          <View className='form-field'>
            <Text className='form-label'>单次精力</Text>
            <Input className='input' type='number' value={draft.energy} onInput={function (e) { patch({ energy: e.detail.value }); }} />
          </View>
          <View className='form-field'>
            <Text className='form-label'>加工费（金）</Text>
            <Input className='input' type='digit' value={draft.fee} onInput={function (e) { patch({ fee: e.detail.value }); }} />
          </View>
        </View>

        <View className='v5-sec-h' style={{ margin: '20rpx 0 12rpx' }}>
          <Text className='v5-sec-t'>投入五行石</Text>
          <View className='v5-act-pill v5-press' onClick={function () { patch({ inputs: draft.inputs.concat([{ level: 1, qty: '1' }]) }); }}>
            <Text className='v5-unskew'>＋ 添加</Text>
          </View>
        </View>
        {draft.inputs.map(function (x, i) {
          return (
            <View className='item-block' key={i}>
              <View className='item-line'>
                <Picker mode='selector' range={LEVEL_NAMES} value={Number(x.level) - 1}
                  onChange={function (e) { updateInput(i, { level: Number(e.detail.value) + 1 }); }}>
                  <View className='picker' style={{ width: '180rpx' }}><Text>{x.level}级</Text><Text className='arrow'>▾</Text></View>
                </Picker>
                <Input className='input input-sm ml' type='number' value={x.qty} placeholder='数量'
                  placeholderStyle={'color:' + meta.muted} style={{ width: '160rpx' }}
                  onInput={function (e) { updateInput(i, { qty: e.detail.value }); }} />
                <View className='del v5-press' onClick={function () {
                  if (draft.inputs.length <= 1) { Taro.showToast({ title: '至少保留一种投入', icon: 'none' }); return; }
                  patch({ inputs: draft.inputs.filter(function (_, j) { return j !== i; }) });
                }}><Text className='v5-unskew'>×</Text></View>
              </View>
            </View>
          );
        })}

        <View className='v5-sec-h' style={{ margin: '20rpx 0 12rpx' }}>
          <Text className='v5-sec-t'>产出与概率</Text>
          <View className='v5-act-pill v5-press' onClick={function () { patch({ outcomes: draft.outcomes.concat([{ level: Number(draft.target), chancePct: '0' }]) }); }}>
            <Text className='v5-unskew'>＋ 添加</Text>
          </View>
        </View>
        {draft.outcomes.map(function (x, i) {
          return (
            <View className='item-block' key={i}>
              <View className='item-line'>
                <Picker mode='selector' range={LEVEL_NAMES} value={Number(x.level) - 1}
                  onChange={function (e) { updateOutcome(i, { level: Number(e.detail.value) + 1 }); }}>
                  <View className='picker' style={{ width: '200rpx' }}><Text>{x.level}级产出</Text><Text className='arrow'>▾</Text></View>
                </Picker>
                <Input className='input input-sm ml chance-box' type='digit' value={x.chancePct} placeholder='概率'
                  placeholderStyle={'color:' + meta.muted}
                  onInput={function (e) { updateOutcome(i, { chancePct: e.detail.value }); }} />
                <Text style={{ marginLeft: '8rpx', fontSize: '24rpx', fontWeight: 800, color: 'var(--ink-2)' }}>%</Text>
                <View className='del v5-press' onClick={function () {
                  if (draft.outcomes.length <= 1) { Taro.showToast({ title: '至少保留一种产出', icon: 'none' }); return; }
                  patch({ outcomes: draft.outcomes.filter(function (_, j) { return j !== i; }) });
                }}><Text className='v5-unskew'>×</Text></View>
              </View>
            </View>
          );
        })}
        <Text className={'v2-tiny ' + (sum > 100.001 ? 'v5-neg' : '')} style={{ marginTop: '8rpx', fontWeight: 800 }}>概率合计 {fmt(sum, 1)}%</Text>

        <View style={{ display: 'flex', gap: '14rpx', marginTop: '24rpx' }}>
          <View className='v5-btn v5-btn-soft v5-press' style={{ flex: 1 }} onClick={function () { Taro.navigateBack(); }}><Text className='v5-unskew-lg'>取消</Text></View>
          <View className='v5-btn v5-press' style={{ flex: 1.5 }} onClick={save}><Text className='v5-unskew-lg'>保存公式</Text></View>
        </View>
      </View>
      <DataNote />
    </View>
  );
}

export default withTheme(StoneFormula);
