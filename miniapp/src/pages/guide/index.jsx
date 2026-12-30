import { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, Image, Ad } from '@tarojs/components';
import Taro from '@tarojs/taro';
import withTheme from '../../components/withTheme';
import QixiuStickerMascot from '../../components/QixiuStickerMascot';
import { useStore } from '../../store';
import { vibrate } from '../../shared/haptics';
import { applyTheme, getTheme, getThemeMeta } from '../../shared/theme';
import { getLaunchTitleSvgUri } from '../../shared/stickerArt';
import { usePageShare } from '../../shared/share';
import {
  GUIDE_ENABLED, GUIDE_TARGET, GUIDE_AD_ENABLED, GUIDE_AD_UNIT_ID, guideSeconds
} from '../../shared/guideConfig';

const THEME_PILLS = [
  { id: 'peach', name: '暖杏奶桃', bg: '#fff0b5' },
  { id: 'sticker', name: '萌贴晴空', bg: '#d4eeff' },
  { id: 'parchment', name: '漫展明昼', bg: '#e5efff' },
  { id: 'kawaii', name: '软萌甜心', bg: '#ffd6e8' }
];

function Guide() {
  const [state, actions] = useStore();
  const seconds = guideSeconds();
  const [left, setLeft] = useState(seconds);
  const entered = useRef(false);
  const timer = useRef(null);
  const theme = getTheme(state);
  const meta = getThemeMeta(theme);
  const hapticsOn = state.settings && state.settings.haptics !== false;
  const titleUri = useMemo(function () { return getLaunchTitleSvgUri(theme); }, [theme]);

  const [topStyle] = useState(function () {
    try {
      const m = Taro.getMenuButtonBoundingClientRect && Taro.getMenuButtonBoundingClientRect();
      if (m && m.top > 0 && m.height > 0) {
        return {
          paddingTop: m.top + 'px',
          pillHeight: m.height + 'px',
          rightSafe: Math.max(28, (375 - m.left) * 2 + 16) + 'rpx'
        };
      }
    } catch (e) { /* ignore */ }
    return { paddingTop: '88rpx', pillHeight: '64rpx', rightSafe: '200rpx' };
  });

  usePageShare(function () {
    return {
      title: '精力做什么 · 剑网3 苍生铸世生活技艺收益对比与五行石精炼',
      path: '/pages/overview/index'
    };
  });

  function enter(manual) {
    if (entered.current) return;
    entered.current = true;
    if (manual) vibrate('medium', hapticsOn);
    if (timer.current) {
      clearInterval(timer.current);
      timer.current = null;
    }
    Taro.switchTab({
      url: GUIDE_TARGET,
      fail: function () {
        Taro.reLaunch({ url: GUIDE_TARGET });
      }
    });
  }

  function pickTheme(id) {
    vibrate('light', hapticsOn);
    const next = actions.setTheme(id);
    applyTheme(next, true);
  }

  useEffect(function () {
    if (!GUIDE_ENABLED) {
      enter(false);
      return function () {};
    }

    let remaining = seconds;
    timer.current = setInterval(function () {
      remaining -= 1;
      if (remaining <= 0) {
        if (timer.current) {
          clearInterval(timer.current);
          timer.current = null;
        }
        setLeft(0);
        enter(false);
      } else {
        setLeft(remaining);
      }
    }, 1000);

    return function () {
      if (timer.current) {
        clearInterval(timer.current);
        timer.current = null;
      }
    };
  }, []);

  return (
    <View className='v5-guide-page'>
      {/* 顶部安全区：左侧跳过胶囊（对齐微信右上角胶囊，永不重叠） */}
      <View className='v5-guide-top' style={{ paddingTop: topStyle.paddingTop }}>
        <View
          className='v5-guide-skip-inline v5-press'
          style={{ height: topStyle.pillHeight }}
          onClick={function () { enter(true); }}
        >
          <View className='v5-unskew'>
            <Text>跳过</Text>
            <Text className='v5-num' style={{ color: 'var(--primary-ink)', marginLeft: '6rpx' }}>
              {left > 0 ? left + 's' : ''}
            </Text>
          </View>
        </View>
        <View className='v5-guide-ver'>
          <Text className='v5-unskew'>苍生铸世 50级</Text>
        </View>
      </View>

      {/* 居中矢量主舞台：3x/4x Retina 无限锐利、全面屏零裁切、跟随 4 套主题变色 */}
      <View className='v5-guide-stage'>
        <View className='v5-guide-title-wrap'>
          <Image className='v5-guide-title-svg' src={titleUri} mode='aspectFit' />
          <View className='v5-guide-sub-pill'>
            <Text className='v5-unskew'>★ 生活技艺收益对比 · 压价流通实盘 · 17服行情 ★</Text>
          </View>
        </View>

        <View className='v5-guide-hero-card v5-card-featured'>
          <View className='v5-guide-mascot-col'>
            <QixiuStickerMascot
              variant={theme}
              size='default'
              mood='cheer'
              bubbleTextOverride='默认10%暴击!'
              hapticsOn={hapticsOn}
            />
          </View>
          <View className='v5-guide-feats'>
            <View className='v5-guide-feat v5-guide-feat-1'>
              <View className='v5-guide-feat-badge'><Text className='v5-num'>8路</Text></View>
              <View className='v5-guide-feat-tx'>
                <Text className='v5-guide-feat-t'>精力收益对比</Text>
                <Text className='v5-guide-feat-s'>扣48h压价 · 避冷门死水</Text>
              </View>
            </View>
            <View className='v5-guide-feat v5-guide-feat-2'>
              <View className='v5-guide-feat-badge'><Text className='v5-num'>6级</Text></View>
              <View className='v5-guide-feat-tx'>
                <Text className='v5-guide-feat-t'>五行石精炼</Text>
                <Text className='v5-guide-feat-s'>3D五行石 · 7/8级保本线</Text>
              </View>
            </View>
            <View className='v5-guide-feat v5-guide-feat-3'>
              <View className='v5-guide-feat-badge'><Text>★</Text></View>
              <View className='v5-guide-feat-tx'>
                <Text className='v5-guide-feat-t'>收藏关注 · 晋秩</Text>
                <Text className='v5-guide-feat-s'>心理好价 · 1→50突破</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 4 套精选浅色主题糖豆签（启动页即点即切） */}
        <View className='v5-guide-themes'>
          {THEME_PILLS.map(function (tp) {
            const on = theme === tp.id;
            return (
              <View
                key={tp.id}
                className={'v5-guide-theme-pill v5-press' + (on ? ' on' : '')}
                style={on ? undefined : { background: tp.bg }}
                onClick={function () { pickTheme(tp.id); }}
              >
                <Text className='v5-unskew'>{tp.name}</Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* 底部原生主操作卡 */}
      <View className='v5-guide-panel v5-card-featured' style={{ marginBottom: 0 }}>
        <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12rpx' }}>
          <Text className='v5-title-md'>精力做什么 · 苍生铸世 50 级</Text>
          <Text className='v5-pill info'>
            <Text className='v5-unskew'>{meta.name}</Text>
          </Text>
        </View>
        <Text className='v5-sub' style={{ marginTop: '8rpx' }}>
          17 服实时物价 · 制造/采集/五行石同尺对比 · 流通与压价实盘折算
        </Text>

        {GUIDE_AD_ENABLED && GUIDE_AD_UNIT_ID ? (
          <View style={{ marginTop: '14rpx', borderRadius: '16rpx', overflow: 'hidden' }}>
            <Ad unitId={GUIDE_AD_UNIT_ID} adType='banner' adTheme='white' />
          </View>
        ) : null}

        <View
          className='v5-btn v5-btn-block v5-press'
          style={{ marginTop: '18rpx', minHeight: '84rpx' }}
          onClick={function () { enter(true); }}
        >
          <Text className='v5-unskew-lg'>
            立即开算 {left > 0 ? '· ' + left + 's' : '›'}
          </Text>
        </View>
      </View>
    </View>
  );
}

export default withTheme(Guide);
