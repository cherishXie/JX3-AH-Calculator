import withTheme from '../../components/withTheme';
import { useMemo, useState } from 'react';
import { View, Text, Image, Input, ScrollView } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import StageHeader from '../../components/StageHeader';
import BasketBar from '../../components/BasketBar';
import Seg from '../../components/Seg';
import Empty from '../../components/Empty';
import DataNote from '../../components/DataNote';
import { useStore } from '../../store';
import { DATA, rowsOf, findServer, findItem } from '../../shared/engine';
import { gradeOf, isVisibleGrade } from '../../shared/landability';
import { fmt, fmtInt } from '../../shared/format';
import { vibrate } from '../../shared/haptics';
import { getTheme, getThemeMeta } from '../../shared/theme';
import { getIconUri, getStarIconUri } from '../../shared/icons';
import { favKeyOf, isFavorited } from '../../shared/watchlist';
import { usePageShare, buildPath } from '../../shared/share';

const PAGE_SIZE = 30;

function Rank() {
  const [state, actions] = useStore();
  const router = useRouter();
  const [q, setQ] = useState('');
  const [type, setType] = useState('all');
  const [skillId, setSkillId] = useState((router.params && router.params.skill) || '');
  const [onlyComplete, setOnlyComplete] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [limit, setLimit] = useState(PAGE_SIZE);

  const meta = getThemeMeta(getTheme(state));
  const hapticsOn = state.settings && state.settings.haptics !== false;
  const searchIcon = useMemo(function () { return getIconUri('search', meta.muted, meta.iconStroke); }, [meta.muted, meta.iconStroke]);
  const starOnUri = useMemo(function () { return getStarIconUri(true, meta.onStar, meta.lineStrong, 2); }, [meta.onStar, meta.lineStrong]);
  const starOffUri = useMemo(function () { return getStarIconUri(false, 'none', meta.lineStrong, 2); }, [meta.lineStrong]);

  const rows = useMemo(function () {
    return rowsOf(state, { serverId: state.serverId, basis: state.settings.basis });
  }, [state]);

  const filtered = useMemo(function () {
    const keyword = q.trim().toLowerCase();
    const list = rows.filter(function (r) {
      if (!showAll && !isVisibleGrade(gradeOf(r.recipe, state.serverId).grade)) return false;
      if (type !== 'all' && r.type !== type) return false;
      if (skillId && r.recipe.skillId !== skillId) return false;
      if (onlyComplete && r.calc.missing) return false;
      if (keyword && (r.recipe.name + ' ' + r.skill.name).toLowerCase().indexOf(keyword) === -1) return false;
      return true;
    });
    return list.sort(function (a, b) {
      if (a.calc.missing !== b.calc.missing) return a.calc.missing ? 1 : -1;
      return b.calc.perEnergy - a.calc.perEnergy;
    });
  }, [rows, q, type, skillId, onlyComplete, showAll, state.serverId]);

  const visible = filtered.slice(0, limit);
  const profitable = filtered.filter(function (r) { return !r.calc.missing && r.calc.profit > 0; }).length;
  const server = findServer(state, state.serverId) || { name: '本服' };

  function openRecipe(id) {
    Taro.navigateTo({ url: '/pages/recipe/index?id=' + id });
  }

  usePageShare(function () {
    return {
      title: '【' + server.name + '】生活技艺收益排行 · ' + filtered.length + ' 个配方金/精力速查',
      path: buildPath('/pages/rank/index', { server: state.serverId, skill: skillId || undefined })
    };
  });

  return (
    <View className='v5-page'>
      <StageHeader
        back
        title='配方收益排行'
      />

      <View className='v5-card-featured'>
        <Text className='v5-title-md'>全部配方 · 金/点精力</Text>
        <Text className='v2-tiny' style={{ marginTop: '6rpx' }}>
          {server.name} · {filtered.length} 项配方 · {profitable} 项盈利
        </Text>
        <View className='v5-search' style={{ marginTop: '14rpx' }}>
          <Image className='v5-ico' src={searchIcon} mode='aspectFit' />
          <Input
            className='v2-input'
            value={q}
            placeholder='搜索配方 / 产物'
            placeholderStyle={'color:' + meta.muted}
            onInput={function (e) { setQ(e.detail.value); setLimit(PAGE_SIZE); }}
          />
        </View>
      </View>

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

      <View style={{ marginTop: '14rpx' }}>
        <Seg value={type} options={[{ value: 'all', label: '全部' }, { value: 'craft', label: '制造' }, { value: 'gather', label: '采集' }]} onChange={function (v) { setType(v); setLimit(PAGE_SIZE); }} />
      </View>

      <View className='v5-sec-h'>
        <Text className='v5-sec-t'>配方列表 ({visible.length}/{filtered.length})</Text>
        <View style={{ display: 'flex', gap: '10rpx' }}>
          <View
            className='v5-act-pill v5-press'
            onClick={function () { vibrate('light', hapticsOn); setOnlyComplete(!onlyComplete); setLimit(PAGE_SIZE); }}
          >
            <Text className='v5-unskew'>{onlyComplete ? '仅完整报价 ✓' : '排除缺价'}</Text>
          </View>
          <View className='v5-act-pill v5-press' onClick={function () { setQ(''); setType('all'); setSkillId(''); setOnlyComplete(false); setShowAll(false); setLimit(PAGE_SIZE); }}>
            <Text className='v5-unskew'>重置</Text>
          </View>
        </View>
      </View>

      <View className='v5-card' style={{ padding: '6rpx 22rpx' }}>
        {visible.map(function (r, i) {
          const outId = r.recipe.outputs && r.recipe.outputs[0] && r.recipe.outputs[0].item;
          const outItem = outId ? findItem(state, outId) : null;
          const starred = outId ? isFavorited(state, favKeyOf('item', outId)) : false;
          const inCnt = (state.basket && state.basket[r.recipe.id]) || 0;
          const g = gradeOf(r.recipe, state.serverId);
          return (
            <View className='v5-row' key={r.recipe.id}>
              {outId ? (
                <View
                  className={'v5-star-btn v5-press' + (starred ? ' on' : '')}
                  onClick={function () {
                    vibrate('light', hapticsOn);
                    const added = actions.toggleFavorite(favKeyOf('item', outId));
                    Taro.showToast({ title: added ? ('已关注「' + ((outItem && outItem.name) || r.recipe.name) + '」') : '已取消收藏关注', icon: 'none' });
                  }}
                >
                  <View className='v5-unskew'>
                    <Image className='v5-ico-sm' src={starred ? starOnUri : starOffUri} mode='aspectFit' />
                  </View>
                </View>
              ) : null}
              <View className='v5-row-main' onClick={function () { openRecipe(r.recipe.id); }}>
                <View style={{ display: 'flex', alignItems: 'center', gap: '8rpx', flexWrap: 'wrap' }}>
                  <Text className='v5-num' style={{ fontSize: '24rpx', fontWeight: 900, color: i === 0 ? 'var(--primary-ink)' : 'var(--ink-3)' }}>{i + 1}</Text>
                  <Text className='v5-row-nm'>{r.recipe.name}</Text>
                  <Text className={'v5-pill ' + (g.cls || 'info')}><Text className='v5-unskew'>{g.label}</Text></Text>
                </View>
                <Text className='v5-row-ds'>{r.skill.name} · {r.tier.name} · {fmtInt(r.calc.energy)} 精力 · 利润 {fmt(r.calc.profit, 0)}</Text>
              </View>
              <View style={{ textAlign: 'right', flexShrink: 0 }} onClick={function () { openRecipe(r.recipe.id); }}>
                <Text className={'v5-num ' + (r.calc.missing ? 'v5-muted' : r.calc.perEnergy >= 0 ? 'v5-pos' : 'v5-neg')} style={{ display: 'block', fontSize: '27rpx', fontWeight: 900 }}>
                  {r.calc.missing ? '待补价' : fmt(r.calc.perEnergy, 2)}
                </Text>
                <Text className='v5-muted'>金/点</Text>
              </View>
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
        {!visible.length ? <Empty title='没有匹配的配方' desc='换个关键词或清空筛选。' /> : null}
      </View>

      {filtered.length > visible.length ? (
        <View className='v5-btn v5-btn-soft v5-btn-block v5-press' style={{ marginTop: '14rpx' }} onClick={function () { setLimit(limit + PAGE_SIZE); }}>
          <Text className='v5-unskew-lg'>加载更多 · {visible.length} / {filtered.length}</Text>
        </View>
      ) : null}

      <DataNote />
      <BasketBar />
    </View>
  );
}

export default withTheme(Rank);
