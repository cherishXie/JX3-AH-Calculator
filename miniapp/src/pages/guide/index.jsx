import { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, Image, Ad } from '@tarojs/components';
import Taro, { useDidHide, useDidShow, useRouter } from '@tarojs/taro';
import withTheme from '../../components/withTheme';
import QixiuStickerMascot from '../../components/QixiuStickerMascot';
import { useStore } from '../../store';
import { vibrate } from '../../shared/haptics';
import { applyTheme, getTheme, getThemeMeta } from '../../shared/theme';
import { getLaunchTitleSvgUri } from '../../shared/stickerArt';
import { usePageShare } from '../../shared/share';
import {
  GUIDE_ENABLED, GUIDE_TARGET, GUIDE_AD_ENABLED, GUIDE_AD_UNIT_ID,
  GUIDE_VERSION, GUIDE_SEEN_KEY, guideSeconds
} from '../../shared/guideConfig';

const THEME_PILLS = [
  { id: 'peach', name: '暖杏奶桃', dot: '#f4a261' },
  { id: 'sticker', name: '萌贴晴空', dot: '#5bb6ff' },
  { id: 'parchment', name: '漫展明昼', dot: '#2458e6' },
  { id: 'kawaii', name: '软萌甜心', dot: '#ff6fa8' },
  { id: 'jade', name: '千里青绿', dot: '#147a64' },
  { id: 'ink', name: '玄墨鎏金', dot: '#e9bd64' }
];

function Guide() {
  const [state, actions] = useStore();
  const router = useRouter();
  const isReplay = !!(router && router.params && router.params.replay === '1');
  const alreadySeen = useMemo(function () {
    if (isReplay || !GUIDE_ENABLED) return false;
    try {
      return Taro.getStorageSync(GUIDE_SEEN_KEY) === GUIDE_VERSION;
    } catch (e) {
      return false;
    }
  }, [isReplay]);

  const seconds = guideSeconds();
  const [left, setLeft] = useState(seconds);
  const [mascotPaused, setMascotPaused] = useState(false);
  const entered = useRef(false);
  const timer = useRef(null);
  const theme = getTheme(state);
  const meta = getThemeMeta(theme);
  const isClassicTheme = Boolean(meta.isClassic);
  const hapticsOn = state.settings && state.settings.haptics !== false;
  const titleUri = useMemo(function () {
    return isClassicTheme ? '' : getLaunchTitleSvgUri(theme);
  }, [isClassicTheme, theme]);

  useDidShow(function () { setMascotPaused(false); });
  useDidHide(function () { setMascotPaused(true); });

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
    try { Taro.setStorageSync(GUIDE_SEEN_KEY, GUIDE_VERSION); } catch (e) { /* ignore */ }
    if (manual) vibrate('medium', hapticsOn);
    if (timer.current) {
      clearInterval(timer.current);
      timer.current = null;
    }
    if (isReplay) {
      Taro.navigateBack({
        fail: function () {
          Taro.switchTab({ url: GUIDE_TARGET });
        }
      });
      return;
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
    if (!GUIDE_ENABLED || alreadySeen) {
      enter(false);
      return function () {};
    }
    if (isReplay) {
      setLeft(0);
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
  }, [alreadySeen, isReplay]);

  if (alreadySeen) {
    return <View className='v5-guide-page' />;
  }

  return (
    <View className='v5-guide-page'>
      {/* 顶部安全区：版本标识（避让状态栏与右上角系统胶囊） */}
      <View className='v5-guide-top' style={{ paddingTop: topStyle.paddingTop }}>
        <View className='v5-guide-ver'>
          <Text className='v5-unskew'>苍生铸世 · 50级</Text>
        </View>
      </View>

      {/* 居中主舞台：跟随 6 套主题切换国风铭牌 / 矢量模切大字标 */}
      <View className='v5-guide-stage'>
        {isClassicTheme ? (
          <View className='v5-guide-classic-head'>
            <View className='v5-guide-classic-kicker'>
              <View className='v5-classic-kicker-dot' />
              <Text>天工开物 · 掌中工坊</Text>
            </View>
            <Text className='v5-guide-classic-title'>今天精力做什么？</Text>
            <Text className='v5-guide-classic-sub'>八路同尺对比 · 五行石精炼 · 17 服实时时价</Text>
          </View>
        ) : (
          <View className='v5-guide-title-wrap'>
            <Image className='v5-guide-title-svg' src={titleUri} mode='aspectFit' />
          </View>
        )}

        <View className='v5-guide-hero-card v5-card-featured'>
          {isClassicTheme ? null : (
            <View className='v5-guide-mascot-col'>
              <QixiuStickerMascot
                variant={theme}
                size='default'
                mood='cheer'
                bubbleTextOverride='默认10%暴击!'
                paused={mascotPaused}
                hapticsOn={hapticsOn}
              />
            </View>
          )}
          <View className='v5-guide-feats'>
            <View className='v5-guide-feat v5-guide-feat-1'>
              <View className='v5-guide-feat-badge'><Text className='v5-num v5-unskew'>8路</Text></View>
              <View className='v5-guide-feat-tx'>
                <Text className='v5-guide-feat-t'>精力收益对比</Text>
                <Text className='v5-guide-feat-s'>8路同尺 · 实战扣压价</Text>
              </View>
            </View>
            <View className='v5-guide-feat v5-guide-feat-2'>
              <View className='v5-guide-feat-badge'><Text className='v5-num v5-unskew'>6级</Text></View>
              <View className='v5-guide-feat-tx'>
                <Text className='v5-guide-feat-t'>五行石精炼</Text>
                <Text className='v5-guide-feat-s'>1–8级校价 · 跳级保本</Text>
              </View>
            </View>
            <View className='v5-guide-feat v5-guide-feat-3'>
              <View className='v5-guide-feat-badge'><Text className='v5-unskew'>★</Text></View>
              <View className='v5-guide-feat-tx'>
                <Text className='v5-guide-feat-t'>收藏关注 · 晋秩</Text>
                <Text className='v5-guide-feat-s'>好价提醒 · 1→50晋秩</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 6 套主题切换签（3×2） */}
        <View className='v5-guide-themes'>
          {THEME_PILLS.map(function (tp) {
            const on = theme === tp.id;
            return (
              <View
                key={tp.id}
                className={'v5-guide-theme-pill v5-press' + (on ? ' on' : '')}
                onClick={function () { pickTheme(tp.id); }}
              >
                <View className='v5-unskew' style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6rpx' }}>
                  <View className='v5-guide-theme-dot' style={{ background: tp.dot }} />
                  <Text>{tp.name}</Text>
                </View>
              </View>
            );
          })}
        </View>
      </View>

      {/* 底部单主行动入口 */}
      <View style={{ position: 'relative', zIndex: 10 }}>
        {GUIDE_AD_ENABLED && GUIDE_AD_UNIT_ID ? (
          <View style={{ marginBottom: '16rpx', borderRadius: '16rpx', overflow: 'hidden' }}>
            <Ad unitId={GUIDE_AD_UNIT_ID} adType='banner' adTheme={meta.isDark ? 'black' : 'white'} />
          </View>
        ) : null}

        <View
          className='v5-btn v5-btn-block v5-press'
          style={{ minHeight: '86rpx' }}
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
