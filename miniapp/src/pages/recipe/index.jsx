import withTheme from '../../components/withTheme';
import { useEffect, useMemo, useState } from 'react';
import { View, Text, Image, Input, Picker } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import StageHeader from '../../components/StageHeader';
import BasketBar from '../../components/BasketBar';
import PriceKeypadSheet from '../../components/PriceKeypadSheet';
import WatchDetailSheet from '../../components/WatchDetailSheet';
import DataNote from '../../components/DataNote';
import Empty from '../../components/Empty';
import ItemPicker from '../../components/ItemPicker';
import ShareButton from '../../components/ShareButton';
import { useStore } from '../../store';
import { DATA, findItem, findRecipe, findServer, calcRecipe, skillOf, tierOf, itemDisambigTag } from '../../shared/engine';
import { fmt, fmtInt, fmtPct, fmtSigned, compareZh, round } from '../../shared/format';
import { fmtQty } from '../../shared/basket';
import { vibrate } from '../../shared/haptics';
import { getTheme, getThemeMeta } from '../../shared/theme';
import { getIconUri, getStarIconUri } from '../../shared/icons';
import { getTrendData, loadTrendData, subscribeTrends } from '../../shared/trends';
import { favKeyOf, isFavorited, resolveWatchItem } from '../../shared/watchlist';
import { getSkillTimePolicy, analyzeRecipeMaterialSwings } from '../../shared/marketInsights';
import { usePageShare, buildPath } from '../../shared/share';

function makeDraft(state, skillId, recipe) {
  if (recipe) {
    return {
      id: recipe.id, kind: recipe.kind, skillId: recipe.skillId, name: recipe.name,
      level: recipe.level, tier: recipe.tier, energy: recipe.energy, fee: recipe.fee || 0,
      note: recipe.note || '',
      outputs: recipe.outputs.map(function (o) {
        const c = o.chance == null ? 1 : Number(o.chance);
        return {
          item: o.item,
          qty: String(o.qty),
          origQty: Number(o.qty),
          qtyMin: o.qtyMin,
          qtyMax: o.qtyMax,
          chancePct: String(round(c * 100, 2)),
          newName: ''
        };
      }),
      materials: (recipe.materials || []).map(function (m) { return { item: m.item, qty: String(m.qty), newName: '' }; }),
      custom: recipe.custom
    };
  }
  const sk = skillOf(skillId);
  return {
    id: null, kind: sk.type === 'gather' ? 'gather' : 'craft', skillId: sk.id, name: '',
    level: 1, tier: 1,
    energy: sk.type === 'gather' ? state.settings.gatherEnergy : state.settings.craftEnergy,
    fee: 0, note: '',
    outputs: [{ item: '', qty: '1', chancePct: '100', newName: '' }],
    materials: sk.type === 'gather' ? [] : [{ item: '', qty: '1', newName: '' }],
    custom: true
  };
}

function Recipe() {
  const router = useRouter();
  const params = router.params || {};
  const isNew = params.new === '1';
  const [state, actions] = useStore();
  const [mode, setMode] = useState(isNew ? 'edit' : 'view');
  const [currentId, setCurrentId] = useState(params.id || null);
  const [draft, setDraft] = useState(function () { return isNew ? makeDraft(state, params.skill || 'shennong', null) : null; });
  const [errors, setErrors] = useState([]);
  const [picker, setPicker] = useState(null);
  const [batchMode, setBatchMode] = useState(1); // 1 | 10 | 30 | 'max'
  const [kpTarget, setKpTarget] = useState(null);
  const [detailKey, setDetailKey] = useState('');
  const [trendData, setTrendData] = useState(getTrendData);

  const meta = getThemeMeta(getTheme(state));
  const hapticsOn = state.settings && state.settings.haptics !== false;
  const critRate = Number.isFinite(Number(state.settings && state.settings.critRate)) ? Number(state.settings.critRate) : 0.1;
  const critPct = Math.round(critRate * 100);
  const realizableMode = !(state.settings && state.settings.realizableMode === false);
  const recipe = currentId ? findRecipe(state, currentId) : null;
  const calc = useMemo(function () {
    return recipe ? calcRecipe(state, recipe, { serverId: state.serverId, basis: state.settings.basis }) : null;
  }, [recipe, state.serverId, state.settings, state.prices, state.fixedPrices, state.marketPrices, state.marketMeta, state.items, state.recipes]);
  const sk = recipe ? skillOf(recipe.skillId) : skillOf((draft && draft.skillId) || 'shennong');
  const batch = calc && batchMode === 'max'
    ? Math.max(1, Math.floor(((state.settings && state.settings.energyBudget) || 3000) / Math.max(1, calc.energy)))
    : (batchMode === 'max' ? 1 : batchMode);

  const shareIcon = useMemo(function () { return getIconUri('share', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);
  const editIcon = useMemo(function () { return getIconUri('edit', meta.primaryInk, meta.iconStroke); }, [meta.primaryInk, meta.iconStroke]);
  const starOnUri = useMemo(function () { return getStarIconUri(true, meta.onStar, meta.lineStrong, 2); }, [meta.onStar, meta.lineStrong]);
  const starOffUri = useMemo(function () { return getStarIconUri(false, 'none', meta.lineStrong, 2); }, [meta.lineStrong]);

  useEffect(function () {
    if (mode !== 'view' && !detailKey) return function () {};
    const unsub = subscribeTrends(function (d) { setTrendData(d); });
    loadTrendData(false).then(function () { setTrendData(getTrendData()); });
    return unsub;
  }, [mode, detailKey]);

  const timePolicy = useMemo(function () {
    return getSkillTimePolicy(recipe ? recipe.skillId : '');
  }, [recipe && recipe.skillId]);

  const matSwings = useMemo(function () {
    return analyzeRecipeMaterialSwings(state, recipe, calc, trendData, { serverId: state.serverId });
  }, [recipe, calc, trendData, state.serverId]);

  const detailItem = useMemo(function () {
    if (!detailKey) return null;
    return resolveWatchItem(state, detailKey, trendData, meta);
  }, [
    detailKey, state.serverId, state.prices, state.fixedPrices, state.marketPrices, state.marketMeta,
    state.favorites, state.items, state.recipes, state.stonePrices, state.stoneMarketPrices, state.settings,
    trendData, meta.up, meta.down, meta.primaryInk
  ]);

  usePageShare(function () {
    const server = findServer(state, state.serverId) || { name: '本服' };
    if (!recipe || !calc) {
      return {
        title: '【' + server.name + '】精力做什么 · 生活技艺配方测算',
        path: buildPath('/pages/skills/index', { server: state.serverId })
      };
    }
    const perText = calc.missing ? '待补价' : fmt(calc.perEnergy, 2) + ' 金/点';
    const netText = calc.missing ? '' : '（×' + batch + ' 净赚 ' + (calc.profit >= 0 ? '+' : '') + fmt(calc.profit * batch, 0) + ' 金）';
    const path = recipe.custom
      ? buildPath('/pages/skills/index', { skill: recipe.skillId, server: state.serverId })
      : buildPath('/pages/recipe/index', { id: recipe.id, server: state.serverId });
    return {
      title: '【' + server.name + '】' + recipe.name + ' · ' + perText + netText,
      path: path
    };
  });

  function startEdit() {
    if (!recipe) return;
    setDraft(makeDraft(state, recipe.skillId, recipe));
    setErrors([]);
    setMode('edit');
  }

  function cancelEdit() {
    if (isNew && !currentId) { Taro.navigateBack(); return; }
    setMode('view');
    setErrors([]);
  }

  function choices(prefer) {
    return state.items.slice().sort(function (a, b) {
      const ap = prefer === 'product' ? (a.kind === 'product' ? 0 : 1) : (a.kind === 'material' ? 0 : 1);
      const bp = prefer === 'product' ? (b.kind === 'product' ? 0 : 1) : (b.kind === 'material' ? 0 : 1);
      if (ap !== bp) return ap - bp;
      return compareZh(a.name, b.name);
    });
  }

  function labelOf(it) { return it.name + '（' + tierOf(it.tier).name + '）'; }

  function updateOutput(i, patch) {
    const next = draft.outputs.slice();
    next[i] = Object.assign({}, next[i], patch);
    setDraft(Object.assign({}, draft, { outputs: next }));
  }
  function updateMaterial(i, patch) {
    const next = draft.materials.slice();
    next[i] = Object.assign({}, next[i], patch);
    setDraft(Object.assign({}, draft, { materials: next }));
  }

  function validate(d) {
    const errs = [];
    if (!d.name || !String(d.name).trim()) errs.push('名称不能为空');
    if (!(Number(d.energy) > 0)) errs.push('单次精力必须大于 0');
    if (!(Number(d.level) >= 1 && Number(d.level) <= 50)) errs.push('需求等级需在 1–50');
    if (!d.outputs.length) errs.push('至少需要一个产物');
    d.outputs.forEach(function (o, i) {
      if (!o.item) errs.push('产物 ' + (i + 1) + ' 未选择物品');
      if (o.item === '__new__' && !String(o.newName || '').trim()) errs.push('产物 ' + (i + 1) + ' 需要新物品名');
      if (!(Number(o.qty) > 0)) errs.push('产物 ' + (i + 1) + ' 数量需大于 0');
      const cp = o.chancePct === '' || o.chancePct == null ? 100 : Number(o.chancePct);
      if (!Number.isFinite(cp) || cp <= 0 || cp > 100) errs.push('产物 ' + (i + 1) + ' 掉率需在 0–100% 之间');
    });
    if (d.kind === 'craft') {
      if (!d.materials.length) errs.push('制造配方至少需要一种材料');
      d.materials.forEach(function (m, i) {
        if (!m.item) errs.push('材料 ' + (i + 1) + ' 未选择物品');
        if (m.item === '__new__' && !String(m.newName || '').trim()) errs.push('材料 ' + (i + 1) + ' 需要新物品名');
        if (!(Number(m.qty) > 0)) errs.push('材料 ' + (i + 1) + ' 数量需大于 0');
      });
      const ids = d.materials.filter(function (m) { return m.item && m.item !== '__new__'; }).map(function (m) { return m.item; });
      const uniq = ids.filter(function (v, i) { return ids.indexOf(v) === i; });
      if (uniq.length !== ids.length) errs.push('同一种材料重复出现，请合并数量');
      const outIds = d.outputs.filter(function (o) { return o.item && o.item !== '__new__'; }).map(function (o) { return o.item; });
      outIds.forEach(function (id) {
        if (ids.indexOf(id) !== -1) errs.push('产物与材料不能是同一物品');
      });
    }
    return errs;
  }

  function resolveNew(row, kind) {
    if (row.item !== '__new__') return row.item;
    const name = String(row.newName || '').trim();
    const exist = state.items.find(function (i) { return i.name === name && i.skillId === draft.skillId; });
    if (exist) return exist.id;
    return actions.createItem({ name: name, skillId: draft.skillId, kind: kind, tier: Number(draft.tier) || 1 });
  }

  function save() {
    const errs = validate(draft);
    if (errs.length) {
      setErrors(errs);
      Taro.showToast({ title: errs[0], icon: 'none' });
      return;
    }
    const outputs = draft.outputs.map(function (o) {
      const numQty = round(Number(o.qty), 4);
      const cp = o.chancePct === '' || o.chancePct == null ? 100 : Number(o.chancePct);
      const chance = round(Math.max(0.0001, Math.min(1, cp / 100)), 6);
      const out = { item: resolveNew(o, 'product'), qty: numQty, chance: chance };
      if (o.qtyMin != null && o.qtyMax != null && Number.isFinite(o.origQty) && Math.abs(numQty - o.origQty) < 1e-6) {
        out.qtyMin = o.qtyMin;
        out.qtyMax = o.qtyMax;
      }
      return out;
    });
    const materials = draft.kind === 'craft' ? draft.materials.map(function (m) {
      return { item: resolveNew(m, 'material'), qty: Math.max(0.0001, round(Number(m.qty) || 1, 4)) };
    }) : [];
    const saved = actions.saveRecipe({
      id: draft.id || null,
      kind: draft.kind,
      skillId: draft.skillId,
      name: String(draft.name).trim(),
      level: Math.max(1, Math.min(50, Math.round(Number(draft.level) || 1))),
      tier: Number(draft.tier) || 1,
      energy: Math.max(1, Math.round(Number(draft.energy) || 1)),
      fee: Math.max(0, Number(draft.fee) || 0),
      note: draft.note || '',
      outputs: outputs,
      materials: materials
    });
    setCurrentId(saved.id);
    setMode('view');
    setErrors([]);
    Taro.showToast({ title: '已保存', icon: 'none' });
  }

  function removeRecipe() {
    Taro.showModal({
      title: '删除自定义配方',
      content: '删除后无法恢复，内置配方不受影响。',
      confirmText: '删除',
      confirmColor: meta.dangerInk,
      success: function (res) {
        if (res.confirm) {
          actions.deleteRecipe(currentId);
          Taro.showToast({ title: '已删除', icon: 'none' });
          setTimeout(function () { Taro.navigateBack(); }, 300);
        }
      }
    });
  }

  function resetRecipe() {
    Taro.showModal({
      title: '恢复示例配方',
      content: '将丢弃本地修改，恢复当前版本示例数据。',
      success: function (res) {
        if (res.confirm) {
          actions.resetRecipe(currentId);
          setMode('view');
          Taro.showToast({ title: '已恢复示例', icon: 'none' });
        }
      }
    });
  }

  function toggleItemStar(itemId, name) {
    if (!itemId) return;
    vibrate('light', hapticsOn);
    const added = actions.toggleFavorite(favKeyOf('item', itemId));
    Taro.showToast({ title: added ? ('已关注「' + name + '」') : '已取消收藏关注', icon: 'none' });
  }

  function watchAllMaterials() {
    if (!calc || !calc.materials || !calc.materials.length) return;
    vibrate('medium', hapticsOn);
    const keys = calc.materials.map(function (m) { return favKeyOf('item', m.itemId); });
    const n = actions.importFavorites(keys);
    Taro.showToast({ title: n > 0 ? ('已关注 ' + n + ' 项材料') : '材料已全部关注', icon: 'none' });
  }

  if (!isNew && !recipe) {
    return (
      <View className='v5-page'>
        <StageHeader back title='配方不存在' />
        <Empty title='配方不存在' desc='可能已被删除，返回列表后重试。' />
      </View>
    );
  }

  if (mode === 'edit' && draft) {
    const outChoices = choices(draft.kind === 'gather' ? 'material' : 'product');
    const matChoices = choices('material');
    const skillNames = DATA.skills.map(function (s) { return s.name; });
    const skillIdx = Math.max(0, DATA.skills.findIndex(function (s) { return s.id === draft.skillId; }));
    return (
      <View className='v5-page'>
        <StageHeader
          back
          title={draft.id ? '编辑配方' : '新增配方'}
          right={
            draft.id && draft.custom ? (
              <View className='v5-act-pill danger v5-press' onClick={removeRecipe}>
                <Text className='v5-unskew'>删除</Text>
              </View>
            ) : draft.id && !draft.custom ? (
              <View className='v5-act-pill v5-press' onClick={resetRecipe}>
                <Text className='v5-unskew'>恢复示例</Text>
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
            <Text className='form-label'>名称</Text>
            <Input className='input' value={draft.name} placeholder='例如：玄元星平衫'
              placeholderStyle={'color:' + meta.muted} onInput={function (e) { setDraft(Object.assign({}, draft, { name: e.detail.value })); }} />
          </View>

          <View className='form-grid'>
            <View className='form-field'>
              <Text className='form-label'>技艺</Text>
              <Picker mode='selector' range={skillNames} value={skillIdx}
                onChange={function (e) {
                  const s = DATA.skills[Number(e.detail.value)];
                  const next = Object.assign({}, draft, { skillId: s.id });
                  if (!draft.id) next.kind = s.type === 'gather' ? 'gather' : 'craft';
                  setDraft(next);
                }}>
                <View className='picker'><Text>{skillOf(draft.skillId).name}</Text><Text className='arrow'>▾</Text></View>
              </Picker>
            </View>
            <View className='form-field'>
              <Text className='form-label'>类型</Text>
              <Picker mode='selector' range={['制造配方', '采集点']} value={draft.kind === 'gather' ? 1 : 0}
                onChange={function (e) {
                  const kind = Number(e.detail.value) === 1 ? 'gather' : 'craft';
                  setDraft(Object.assign({}, draft, { kind: kind, materials: kind === 'craft' && !draft.materials.length ? [{ item: '', qty: 1, newName: '' }] : draft.materials }));
                }}>
                <View className='picker'><Text>{draft.kind === 'gather' ? '采集点' : '制造配方'}</Text><Text className='arrow'>▾</Text></View>
              </Picker>
            </View>
            <View className='form-field'>
              <Text className='form-label'>品阶</Text>
              <Picker mode='selector' range={DATA.tiers.map(function (t) { return t.name; })} value={Math.max(0, Number(draft.tier) - 1)}
                onChange={function (e) { setDraft(Object.assign({}, draft, { tier: Number(e.detail.value) + 1 })); }}>
                <View className='picker'><Text>{tierOf(draft.tier).name}</Text><Text className='arrow'>▾</Text></View>
              </Picker>
            </View>
            <View className='form-field'>
              <Text className='form-label'>需求等级（1–50）</Text>
              <Input className='input' type='number' value={String(draft.level)} onInput={function (e) { setDraft(Object.assign({}, draft, { level: e.detail.value })); }} />
            </View>
            <View className='form-field'>
              <Text className='form-label'>单次精力</Text>
              <Input className='input' type='number' value={String(draft.energy)} onInput={function (e) { setDraft(Object.assign({}, draft, { energy: e.detail.value })); }} />
            </View>
            <View className='form-field'>
              <Text className='form-label'>手续费（金）</Text>
              <Input className='input' type='digit' value={String(draft.fee)} onInput={function (e) { setDraft(Object.assign({}, draft, { fee: e.detail.value })); }} />
            </View>
          </View>

          <View className='form-field'>
            <Text className='form-label'>备注（选填）</Text>
            <Input className='input' value={draft.note} placeholder='材料来源、暴击、署名等'
              placeholderStyle={'color:' + meta.muted} onInput={function (e) { setDraft(Object.assign({}, draft, { note: e.detail.value })); }} />
          </View>

          <View className='v5-sec-h' style={{ margin: '20rpx 0 12rpx' }}>
            <Text className='v5-sec-t'>{draft.kind === 'gather' ? '单次产出' : '产物'}</Text>
            <View className='v5-act-pill v5-press' onClick={function () { setDraft(Object.assign({}, draft, { outputs: draft.outputs.concat([{ item: '', qty: '1', chancePct: '100', newName: '' }]) })); }}>
              <Text className='v5-unskew'>＋ 添加</Text>
            </View>
          </View>
          {draft.outputs.map(function (o, i) {
            return (
              <View className='item-block' key={i}>
                <View className='item-line'>
                  <View className='picker flex1' onClick={function () { setPicker({ kind: 'output', index: i }); }}>
                    <Text>{o.item === '__new__' ? '＋ 新建物品…' : (findItem(state, o.item) ? labelOf(findItem(state, o.item)) : '选择产物')}</Text>
                    <Text className='arrow'>搜索 ▾</Text>
                  </View>
                </View>
                {o.item === '__new__' ? (
                  <Input className='input input-sm mt' value={o.newName || ''} placeholder='新产物名称'
                    placeholderStyle={'color:' + meta.muted} onInput={function (e) { updateOutput(i, { newName: e.detail.value }); }} />
                ) : null}
                <View className='item-line mt'>
                  <Input className='input input-sm flex1' type='digit' value={String(o.qty)} placeholder='数量（支持小数）'
                    placeholderStyle={'color:' + meta.muted} onInput={function (e) { updateOutput(i, { qty: e.detail.value }); }} />
                  <Input className='input input-sm ml' style={{ width: '150rpx' }} type='digit' value={String(o.chancePct == null ? '100' : o.chancePct)} placeholder='掉率%'
                    placeholderStyle={'color:' + meta.muted} onInput={function (e) { updateOutput(i, { chancePct: e.detail.value }); }} />
                  <Text style={{ marginLeft: '6rpx', fontSize: '24rpx', fontWeight: 800, color: 'var(--ink-2)' }}>%</Text>
                  <View className='del v5-press' onClick={function () {
                    if (draft.outputs.length <= 1) { Taro.showToast({ title: '至少保留一个产物', icon: 'none' }); return; }
                    setDraft(Object.assign({}, draft, { outputs: draft.outputs.filter(function (_, j) { return j !== i; }) }));
                  }}><Text className='v5-unskew'>×</Text></View>
                </View>
              </View>
            );
          })}

          {draft.kind === 'craft' ? (
            <View>
              <View className='v5-sec-h' style={{ margin: '20rpx 0 12rpx' }}>
                <Text className='v5-sec-t'>材料</Text>
                <View className='v5-act-pill v5-press' onClick={function () { setDraft(Object.assign({}, draft, { materials: draft.materials.concat([{ item: '', qty: 1, newName: '' }]) })); }}>
                  <Text className='v5-unskew'>＋ 添加</Text>
                </View>
              </View>
              {draft.materials.map(function (m, i) {
                const it = findItem(state, m.item);
                return (
                  <View className='item-block' key={i}>
                    <View className='item-line'>
                      <View className='picker flex1' onClick={function () { setPicker({ kind: 'material', index: i }); }}>
                        <Text>{m.item === '__new__' ? '＋ 新建物品…' : (it ? labelOf(it) : '选择材料')}</Text>
                        <Text className='arrow'>搜索 ▾</Text>
                      </View>
                    </View>
                    {m.item === '__new__' ? (
                      <Input className='input input-sm mt' value={m.newName || ''} placeholder='新材料名称'
                        placeholderStyle={'color:' + meta.muted} onInput={function (e) { updateMaterial(i, { newName: e.detail.value }); }} />
                    ) : null}
                    <View className='item-line mt'>
                      <Input className='input input-sm flex1' type='digit' value={String(m.qty)} placeholder='数量'
                        placeholderStyle={'color:' + meta.muted} onInput={function (e) { updateMaterial(i, { qty: e.detail.value }); }} />
                      <View className='del v5-press' onClick={function () {
                        setDraft(Object.assign({}, draft, { materials: draft.materials.filter(function (_, j) { return j !== i; }) }));
                      }}><Text className='v5-unskew'>×</Text></View>
                    </View>
                  </View>
                );
              })}
            </View>
          ) : null}

          <View style={{ display: 'flex', gap: '14rpx', marginTop: '24rpx' }}>
            <View className='v5-btn v5-btn-soft v5-press' style={{ flex: 1 }} onClick={cancelEdit}><Text className='v5-unskew-lg'>取消</Text></View>
            <View className='v5-btn v5-press' style={{ flex: 1.5 }} onClick={save}><Text className='v5-unskew-lg'>保存配方</Text></View>
          </View>
        </View>
        <ItemPicker
          open={!!picker}
          title={picker && picker.kind === 'output' ? '选择产物' : '选择材料'}
          items={(picker && picker.kind === 'output' ? outChoices : matChoices).map(function (it) {
            const tag = itemDisambigTag(state, it.id);
            return {
              id: it.id,
              name: it.name,
              tier: it.tier,
              sub: tierOf(it.tier).name + ' · ' + (it.kind === 'product' ? '成品' : '材料') + (tag ? (' · ' + tag) : '')
            };
          })}
          value={picker ? (picker.kind === 'output' ? draft.outputs[picker.index].item : draft.materials[picker.index].item) : ''}
          allowNew
          newLabel='新建物品'
          onNew={function () {
            if (!picker) return;
            if (picker.kind === 'output') updateOutput(picker.index, { item: '__new__' });
            else updateMaterial(picker.index, { item: '__new__' });
            setPicker(null);
          }}
          onSelect={function (it) {
            if (!picker) return;
            if (picker.kind === 'output') {
              const targetIdx = picker.index;
              setDraft(function (prev) {
                if (!prev) return prev;
                const nextOuts = prev.outputs.slice();
                nextOuts[targetIdx] = Object.assign({}, nextOuts[targetIdx], { item: it.id });
                const nextTier = !prev.id ? (Number(it.tier) || prev.tier || 1) : prev.tier;
                return Object.assign({}, prev, { outputs: nextOuts, tier: nextTier });
              });
            } else {
              updateMaterial(picker.index, { item: it.id });
            }
            setPicker(null);
          }}
          onClose={function () { setPicker(null); }}
        />
      </View>
    );
  }

  const parts = calc.materials.map(function (m, i) {
    return { name: m.name, value: m.sub, color: ['#189B74', '#E59A1A', '#2B7DE9', '#8B5CF6', '#E0447B'][i % 5] };
  });
  if (calc.fee > 0) parts.push({ name: '手续费', value: calc.fee, color: '#64748b' });
  const totalParts = parts.reduce(function (s, p) { return s + p.value; }, 0) || 1;
  const allMatsStarred = calc.materials.length > 0 && calc.materials.every(function (m) {
    return isFavorited(state, favKeyOf('item', m.itemId));
  });

  function addBatchToPrepList() {
    vibrate('medium', hapticsOn);
    actions.addBasket(recipe.id, batch);
    Taro.showToast({ title: '已加入备料单 ×' + batch, icon: 'none' });
  }

  return (
    <View className='v5-page'>
      <StageHeader
        back
        title={recipe.name}
        right={
          <View style={{ display: 'flex', alignItems: 'center', gap: '10rpx' }}>
            <ShareButton className='v5-nav-icon v5-press'>
              <View className='v5-unskew'>
                <Image className='v5-ico' src={shareIcon} mode='aspectFit' />
              </View>
            </ShareButton>
            <View className='v5-nav-pill v5-press' onClick={startEdit}>
              <Text className='v5-unskew'>编辑</Text>
            </View>
          </View>
        }
      />

      <View className='v5-card-featured'>
        <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16rpx' }}>
          <View style={{ flex: 1, minWidth: 0 }}>
            <View style={{ display: 'flex', alignItems: 'center', gap: '8rpx', flexWrap: 'wrap' }}>
              <Text style={{ fontSize: '24rpx', fontWeight: 800, color: 'var(--ink-2)' }}>
                {sk.name} · {tierOf(recipe.tier).name} · Lv.{recipe.level}
              </Text>
              {calc.circ ? (
                <Text className={'v5-pill ' + (calc.circ.cls || 'info')}>
                  <Text className='v5-unskew'>{calc.emptyBook ? '空盘虚高' : calc.circ.label}</Text>
                </Text>
              ) : null}
            </View>
            <Text className='v5-num' style={{ display: 'block', fontSize: '46rpx', fontWeight: 900, color: calc.perEnergy >= 0 ? 'var(--ok-ink)' : 'var(--danger-ink)', marginTop: '6rpx' }}>
              {calc.missing ? '待补价' : fmtSigned(calc.perEnergy, 2)}
              <Text style={{ fontSize: '24rpx', fontWeight: 700, color: 'var(--ink-3)', marginLeft: '8rpx' }}>金/精力</Text>
            </Text>
            <Text style={{ display: 'block', fontSize: '24rpx', fontWeight: 700, color: 'var(--ink-3)', marginTop: '4rpx' }}>
              {recipe.kind === 'craft'
                ? (critPct + '%暴击 · ' + (realizableMode ? '实战到手' : '账面税后'))
                : '单点精力净收益'}
            </Text>
          </View>
          <View className='v5-btn v5-press' onClick={addBatchToPrepList}>
            <Text className='v5-unskew-lg'>＋备料 ×{batch}</Text>
          </View>
        </View>
      </View>

      <View className='v5-card'>
        <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12rpx', flexWrap: 'wrap' }}>
          <Text style={{ fontSize: '25rpx', fontWeight: 800, color: 'var(--ink-2)' }}>批量试算</Text>
          <View style={{ display: 'flex', gap: '10rpx' }}>
            {[1, 10, 30, 'max'].map(function (b) {
              const on = batchMode === b;
              return (
                <View
                  key={String(b)}
                  className={'v5-chip v5-press' + (on ? ' on' : '')}
                  style={{ minHeight: '52rpx', padding: '0 18rpx' }}
                  onClick={function () { vibrate('light', hapticsOn); setBatchMode(b); }}
                >
                  <Text className='v5-unskew'>{b === 'max' ? '满精力' : '×' + b}</Text>
                </View>
              );
            })}
          </View>
        </View>

        <View className='v4-ticket-cut' />

        {recipe.kind === 'craft' ? (
          <View style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14rpx' }}>
            <View style={{ padding: '16rpx', borderRadius: '20rpx', background: realizableMode ? 'var(--surface-muted)' : 'var(--mint-bg)', border: realizableMode ? '2rpx solid var(--line)' : '2.5rpx solid var(--line-strong)' }}>
              <Text className='v2-tiny'>账面税后（未扣压价 · ×{batch}）</Text>
              <Text className={'v5-num ' + (calc.paperProfit >= 0 ? 'v5-pos' : 'v5-neg')} style={{ display: 'block', fontSize: '28rpx', fontWeight: 900, marginTop: '6rpx' }}>
                {fmtSigned(calc.paperProfit * batch, 0)} 金
              </Text>
              <Text className='v2-tiny v5-num' style={{ display: 'block', marginTop: '4rpx' }}>
                {fmtSigned(calc.paperPerEnergy, 2)} 金/精
              </Text>
            </View>
            <View style={{ padding: '16rpx', borderRadius: '20rpx', background: realizableMode ? 'var(--mint-bg)' : 'var(--surface-muted)', border: realizableMode ? '2.5rpx solid var(--line-strong)' : '2rpx solid var(--line)' }}>
              <Text className='v2-tiny'>实战到手（扣压价 {fmt(calc.slipRate * 100, 1)}% · ×{batch}）</Text>
              <Text className={'v5-num ' + (calc.realProfit >= 0 ? 'v5-pos' : 'v5-neg')} style={{ display: 'block', fontSize: '28rpx', fontWeight: 900, marginTop: '6rpx' }}>
                {fmtSigned(calc.realProfit * batch, 0)} 金
              </Text>
              <Text className='v2-tiny v5-num' style={{ display: 'block', marginTop: '4rpx' }}>
                {fmtSigned(calc.realPerEnergy, 2)} 金/精
              </Text>
            </View>
          </View>
        ) : (
          <View style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14rpx' }}>
            <View style={{ padding: '18rpx', borderRadius: '20rpx', background: 'var(--surface-muted)', border: '2rpx solid var(--line)' }}>
              <Text className='v2-tiny'>总成本（×{batch}）</Text>
              <Text className='v5-num' style={{ display: 'block', fontSize: '30rpx', fontWeight: 900, marginTop: '6rpx' }}>
                {fmt(calc.totalCost * batch, 2)} 金
              </Text>
            </View>
            <View style={{ padding: '18rpx', borderRadius: '20rpx', background: 'var(--mint-bg)', border: '2rpx solid var(--line)' }}>
              <Text className='v2-tiny'>预计净赚（×{batch}）</Text>
              <Text className={'v5-num ' + (calc.profit >= 0 ? 'v5-pos' : 'v5-neg')} style={{ display: 'block', fontSize: '30rpx', fontWeight: 900, marginTop: '6rpx' }}>
                {calc.profit >= 0 ? '+' : ''}{fmt(calc.profit * batch, 2)} 金
              </Text>
            </View>
          </View>
        )}

        <View style={{ display: 'flex', justifyContent: 'space-between', marginTop: '14rpx', fontSize: '24rpx', fontWeight: 700, color: 'var(--ink-3)' }}>
          <Text>总本金 {fmt(calc.totalCost * batch, 0)} 金 · 产值 {fmt(calc.outputValue * batch, 0)} 金</Text>
          <Text>耗精力 {fmtInt(calc.energy * batch)} 点</Text>
        </View>
      </View>

      {recipe.kind === 'craft' && calc.circ ? (
        <View className='v5-card' style={{ padding: '20rpx 22rpx' }}>
          <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: '26rpx', fontWeight: 900 }}>流通与压价实盘诊断</Text>
            <Text className={'v5-pill ' + (calc.circ.cls || 'info')}>
              <Text className='v5-unskew'>{calc.emptyBook ? '空盘虚高预警' : calc.circ.label}</Text>
            </Text>
          </View>

          <View className='v5-diag-grid'>
            <View className='v5-diag-box'>
              <Text style={{ display: 'block', fontSize: '24rpx', color: 'var(--ink-3)', fontWeight: 700 }}>14天真买断</Text>
              <Text className='v5-num' style={{ display: 'block', fontSize: '26rpx', fontWeight: 900, marginTop: '4rpx' }}>
                本服 {calc.circ.up14 != null ? calc.circ.up14 : '—'} 次 <Text style={{ fontSize: '24rpx', color: 'var(--ink-3)' }}>/ 均{calc.circ.avgUp14 != null ? calc.circ.avgUp14 : '—'}</Text>
              </Text>
            </View>
            <View className='v5-diag-box'>
              <Text style={{ display: 'block', fontSize: '24rpx', color: 'var(--ink-3)', fontWeight: 700 }}>压价 / 买断比</Text>
              <Text className={'v5-num ' + (calc.circ.dnUpRatio <= 4.5 ? 'v5-pos' : 'v5-neg')} style={{ display: 'block', fontSize: '26rpx', fontWeight: 900, marginTop: '4rpx' }}>
                {calc.circ.dnUpRatio >= 99 ? '极少成交' : fmt(calc.circ.dnUpRatio, 1) + (calc.circ.dnUpRatio <= 4.5 ? ' 良性' : ' 偏卷')}
              </Text>
            </View>
            <View className='v5-diag-box' style={{ background: 'var(--blue-bg)' }}>
              <Text style={{ display: 'block', fontSize: '24rpx', color: 'var(--primary-ink)', fontWeight: 700 }}>48h 穿价率</Text>
              <Text className='v5-num' style={{ display: 'block', fontSize: '26rpx', fontWeight: 900, color: 'var(--primary-ink)', marginTop: '4rpx' }}>
                {calc.circ.fill48}% <Text style={{ fontSize: '24rpx' }}>· 滑点 {fmt(calc.slipRate * 100, 1)}%</Text>
              </Text>
            </View>
            <View className='v5-diag-box' style={{ background: 'var(--star-bg)' }}>
              <Text style={{ display: 'block', fontSize: '24rpx', color: 'var(--warn-ink)', fontWeight: 700 }}>回本暴击率</Text>
              <Text className='v5-num' style={{ display: 'block', fontSize: '26rpx', fontWeight: 900, color: 'var(--warn-ink)', marginTop: '4rpx' }}>
                {calc.realBreakEvenCrit == null
                  ? '—'
                  : (calc.realBreakEvenCrit > 1 ? '>100%' : fmt(calc.realBreakEvenCrit * 100, 1) + '%')}
              </Text>
            </View>
          </View>

          <View className='v5-diag-advice'>
            <Text style={{ fontWeight: 900 }}>卖货建议：</Text>
            <Text>{calc.emptyBook ? '本服挂牌价远高于 17 服中位价，疑似空盘虚高，建议先核实交易行实单。' : calc.circ.advice}</Text>
          </View>

          <View className='v5-diag-advice' style={{ marginTop: '10rpx' }}>
            <Text style={{ fontWeight: 900 }}>黄金挂单时段：</Text>
            <Text>{timePolicy.weekday} / {timePolicy.weekend}；避开 {timePolicy.avoid}。{timePolicy.note}</Text>
          </View>
        </View>
      ) : (
        <View className='v5-card' style={{ padding: '18rpx 22rpx' }}>
          <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8rpx' }}>
            <Text style={{ fontSize: '26rpx', fontWeight: 900 }}>黄金挂单时段建议</Text>
            <Text className='v5-pill info'><Text className='v5-unskew'>{sk.name}</Text></Text>
          </View>
          <Text style={{ display: 'block', fontSize: '24rpx', color: 'var(--ink-2)', lineHeight: 1.5 }}>
            推荐上架：{timePolicy.weekday} / {timePolicy.weekend} · 避开压价高峰：{timePolicy.avoid}
          </Text>
          <Text className='v2-tiny' style={{ display: 'block', marginTop: '6rpx' }}>
            {timePolicy.note}
          </Text>
        </View>
      )}

      {recipe.kind === 'craft' && matSwings.alerts.length > 0 ? (
        <View className={'v5-insight-banner ' + (matSwings.totalCostDelta > 0 ? 'warn' : 'good')}>
          <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12rpx', marginBottom: '8rpx' }}>
            <Text style={{ fontSize: '25rpx', fontWeight: 900, color: matSwings.totalCostDelta > 0 ? 'var(--danger-ink)' : 'var(--ok-ink)' }}>
              {matSwings.totalCostDelta > 0 ? '原料 24h 涨价侵蚀预警' : '原料 24h 回落补货红利'}
            </Text>
            <Text className={'v5-num ' + (matSwings.profitImpact >= 0 ? 'v5-pos' : 'v5-neg')} style={{ fontSize: '24rpx', fontWeight: 900 }}>
              单次利润 {fmtSigned(matSwings.profitImpact, 1)} 金
            </Text>
          </View>
          {matSwings.alerts.slice(0, 4).map(function (a) {
            const up = a.direction === 'up';
            return (
              <View
                key={a.itemId}
                className='v5-press'
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6rpx 0', fontSize: '24rpx' }}
                onClick={function () { setDetailKey(favKeyOf('item', a.itemId)); }}
              >
                <Text style={{ fontWeight: 800, color: 'var(--ink)' }}>
                  {a.name} ×{fmtQty(a.qty)}
                </Text>
                <Text className={'v5-num ' + (up ? 'v5-neg' : 'v5-pos')} style={{ fontWeight: 800 }}>
                  24h {up ? '+' : ''}{fmt(a.changePct, 1)}%（成本 {fmtSigned(a.costDelta, 1)} 金）›
                </Text>
              </View>
            );
          })}
        </View>
      ) : null}

      <View className='v5-sec-h'>
        <Text className='v5-sec-t'>产物与挂单售价</Text>
      </View>
      <View className='v5-card' style={{ padding: '6rpx 22rpx' }}>
        {calc.outputs.map(function (o, idx) {
          const starred = isFavorited(state, favKeyOf('item', o.itemId));
          const hasRange = o.qtyMin != null && o.qtyMax != null && o.qtyMax > o.qtyMin;
          const hasChance = o.chance != null && o.chance < 0.999;
          const nominalBatch = o.qty * (hasChance ? o.chance : 1) * batch;
          const titleQty = batch === 1 && hasRange
            ? (o.qtyMin + '~' + o.qtyMax + '（均 ' + fmt(o.qty, 1) + '）')
            : hasChance
              ? (fmt(nominalBatch, o.chance < 0.1 ? 2 : 1) + '（掉率 ' + fmtPct(o.chance, o.chance < 0.1 ? 1 : 0) + '）')
              : fmt(nominalBatch, Number.isInteger(nominalBatch) ? 0 : 1);
          const subParts = [];
          const outTag = itemDisambigTag(state, o.itemId);
          if (outTag) subParts.push(outTag);
          if (recipe.kind === 'craft' || hasChance) {
            subParts.push('期望 ×' + fmt(o.expectedQty * batch, 2));
          }
          if (o.fixed) subParts.push('固定价');
          subParts.push('扣 ' + fmtPct(state.settings.taxRate, 0) + ' 交易税');
          return (
            <View className='v5-row' key={o.itemId + idx}>
              <View
                className={'v5-star-btn v5-press' + (starred ? ' on' : '')}
                onClick={function () { toggleItemStar(o.itemId, o.name); }}
              >
                <View className='v5-unskew'>
                  <Image className='v5-ico-sm' src={starred ? starOnUri : starOffUri} mode='aspectFit' />
                </View>
              </View>
              <View className='v5-row-main' onClick={function () { setDetailKey(favKeyOf('item', o.itemId)); }}>
                <Text className='v5-row-nm'>{o.name} ×{titleQty}</Text>
                <Text className='v5-row-ds'>{subParts.join(' · ')}</Text>
              </View>
              <View
                className={'v5-price-pill v5-press' + (o.missing ? ' missing' : '')}
                onClick={function () { setKpTarget({ kind: 'item', id: o.itemId, name: o.name }); }}
              >
                <View className='v5-unskew'>
                  <Text>{o.missing ? '填价' : fmt(o.unit, 2)}</Text>
                  <Image className='v5-ico-sm' src={editIcon} mode='aspectFit' />
                </View>
              </View>
            </View>
          );
        })}
      </View>

      {recipe.kind === 'craft' ? (
        <View>
          <View className='v5-sec-h'>
            <Text className='v5-sec-t'>材料清单 ({calc.materials.length}) · ×{batch} 次</Text>
            {calc.materials.length > 0 && !allMatsStarred ? (
              <View className='v5-act-pill v5-press' onClick={watchAllMaterials}>
                <Text className='v5-unskew'>★ 一键关注材料</Text>
              </View>
            ) : null}
          </View>
          <View className='v5-card' style={{ padding: '6rpx 22rpx' }}>
            {calc.materials.map(function (m, i) {
              const starred = isFavorited(state, favKeyOf('item', m.itemId));
              const srcTag = m.fixed
                ? ('固定·' + (m.fixedSource || '商店') + ' · ')
                : m.vendor
                  ? ((m.vendorSource || '商店') + ' · ')
                  : m.token
                    ? '代币商店 · '
                    : m.source === 'craft'
                      ? '自产成本 · '
                      : '';
              return (
                <View className='v5-row' key={m.itemId + i}>
                  <View
                    className={'v5-star-btn v5-press' + (starred ? ' on' : '')}
                    onClick={function () { toggleItemStar(m.itemId, m.name); }}
                  >
                    <View className='v5-unskew'>
                      <Image className='v5-ico-sm' src={starred ? starOnUri : starOffUri} mode='aspectFit' />
                    </View>
                  </View>
                  <View className='v5-row-main' onClick={function () { setDetailKey(favKeyOf('item', m.itemId)); }}>
                    <Text className='v5-row-nm'>{m.name} ×{fmtQty(m.qty * batch)}</Text>
                    <Text className='v5-row-ds'>{srcTag}小计 {fmt(m.sub * batch, 2)} 金 · 占 {Math.round((m.sub / totalParts) * 100)}%</Text>
                  </View>
                  <View
                    className={'v5-price-pill v5-press' + (m.missing ? ' missing' : '')}
                    onClick={function () { setKpTarget({ kind: 'item', id: m.itemId, name: m.name }); }}
                  >
                    <View className='v5-unskew'>
                      <Text>{m.missing ? '缺价' : fmt(m.unit, 2)}</Text>
                      <Image className='v5-ico-sm' src={editIcon} mode='aspectFit' />
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      ) : null}

      <DataNote />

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
    </View>
  );
}

export default withTheme(Recipe);
