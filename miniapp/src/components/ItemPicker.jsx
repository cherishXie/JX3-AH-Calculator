import { useEffect, useMemo, useState } from 'react';
import { View, Text, Image, Input, ScrollView } from '@tarojs/components';
import Sheet from './Sheet';
import { useStore } from '../store';
import { getTheme, getThemeMeta } from '../shared/theme';
import { getIconUri } from '../shared/icons';

/**
 * 物品选择器：搜索 + 列表，适配 V5 四套主题。
 * items: [{ id, name, sub }]
 */
export default function ItemPicker(props) {
  const [state] = useStore();
  const [q, setQ] = useState('');
  const meta = getThemeMeta(getTheme(state));
  const searchIcon = useMemo(function () {
    return getIconUri('search', meta.muted, meta.iconStroke);
  }, [meta.muted, meta.iconStroke]);

  useEffect(function () {
    if (props.open) setQ('');
  }, [props.open]);

  const searchable = useMemo(function () {
    if (!props.open) return [];
    return (props.items || []).map(function (it) {
      return { it: it, hay: (it.name + ' ' + (it.sub || '')).toLowerCase() };
    });
  }, [props.open, props.items]);

  if (!props.open) return null;
  const keyword = q.trim().toLowerCase();
  const list = [];
  for (let i = 0; i < searchable.length; i++) {
    if (!keyword || searchable[i].hay.indexOf(keyword) !== -1) {
      list.push(searchable[i].it);
    }
  }
  const limited = list.slice(0, 60);

  return (
    <Sheet
      open={props.open}
      title={props.title || '选择物品'}
      onClose={props.onClose}
      footer={
        <View className='v5-btn v5-btn-soft v5-btn-block v5-press' onClick={props.onClose}>
          <Text className='v5-unskew-lg'>取消</Text>
        </View>
      }
    >
      <View className='v5-search'>
        <Image className='v5-ico' src={searchIcon} mode='aspectFit' />
        <Input
          className='v2-input'
          value={q}
          placeholder='输入物品名 / 品阶'
          placeholderStyle={'color:' + meta.muted}
          onInput={function (e) { setQ(e.detail.value); }}
        />
      </View>
      <ScrollView scrollY style={{ maxHeight: '56vh', marginTop: '14rpx' }}>
        <View className='v5-card' style={{ padding: '6rpx 20rpx', marginBottom: '8rpx' }}>
          {props.allowNew ? (
            <View className='v5-row' onClick={function () { props.onNew && props.onNew(); }}>
              <View className='v5-row-main'>
                <Text className='v5-row-nm'>＋ {props.newLabel || '新建物品'}</Text>
                <Text className='v5-row-ds'>目录里没有时使用</Text>
              </View>
              <Text style={{ fontSize: '28rpx', fontWeight: 900, color: 'var(--primary-ink)' }}>›</Text>
            </View>
          ) : null}
          {limited.map(function (it) {
            const on = props.value === it.id;
            return (
              <View
                key={it.id}
                className='v5-row'
                onClick={function () { props.onSelect && props.onSelect(it); }}
              >
                <View className='v5-row-main'>
                  <View style={{ display: 'flex', alignItems: 'center', gap: '8rpx' }}>
                    <Text className='v5-row-nm'>{it.name}</Text>
                    {on ? <Text className='v5-pill pos'><Text className='v5-unskew'>当前</Text></Text> : null}
                  </View>
                  {it.sub ? <Text className='v5-row-ds'>{it.sub}</Text> : null}
                </View>
                <Text style={{ fontSize: '28rpx', fontWeight: 900, color: on ? 'var(--ok-ink)' : 'var(--ink-3)' }}>{on ? '✓' : '›'}</Text>
              </View>
            );
          })}
          {!limited.length ? (
            <View className='v2-empty'>
              <View className='t'>没有匹配的物品</View>
              <View className='s'>换个关键词，或用「新建物品」。</View>
            </View>
          ) : null}
        </View>
        {list.length > limited.length ? (
          <View className='v2-tiny' style={{ padding: '8rpx 6rpx' }}>还有 {list.length - limited.length} 项，继续输入缩小范围。</View>
        ) : null}
      </ScrollView>
    </Sheet>
  );
}
