import { useCallback, useEffect, useRef, useState } from 'react';
import Taro from '@tarojs/taro';
import { Image, Text, View } from '@tarojs/components';
import { vibrate } from '../shared/haptics';
import {
  QIXIU_AUTO_CYCLE_MS,
  cycleQixiuMascot,
  getActiveQixiuMascot,
  peekNextQixiuMascot,
  subscribeQixiuMascotChange
} from '../shared/stickerArt';

const SPIN_OUT_MS = 185;
const SPIN_IN_MS = 285;
const IS_XHS = process.env.TARO_ENV === 'xhs';

let marketSubpkgMounted = process.env.TARO_ENV !== 'weapp';
let marketMountPromise = null;

function ensureMarketSubpackage() {
  if (marketSubpkgMounted) return Promise.resolve(true);
  if (marketMountPromise) return marketMountPromise;
  marketMountPromise = new Promise(function (resolve) {
    try {
      // eslint-disable-next-line no-undef
      if (typeof __non_webpack_require__ !== 'undefined' && typeof __non_webpack_require__.async === 'function') {
        // eslint-disable-next-line no-undef
        __non_webpack_require__.async('./market/stickers-ready.js').then(function () {
          marketSubpkgMounted = true;
          resolve(true);
        }, function () {
          marketSubpkgMounted = true;
          resolve(true);
        });
        return;
      }
      // eslint-disable-next-line no-undef
      if (typeof __non_webpack_require__ === 'function') {
        // eslint-disable-next-line no-undef
        __non_webpack_require__('./market/stickers-ready.js', function () {
          marketSubpkgMounted = true;
          resolve(true);
        }, function () {
          marketSubpkgMounted = true;
          resolve(true);
        });
        return;
      }
    } catch (e) { /* 回退 preloadRule */ }
    setTimeout(function () {
      marketSubpkgMounted = true;
      resolve(true);
    }, 120);
  });
  return marketMountPromise;
}

/**
 * 同款「七秀十大校服小人」动态看板娘：
 * - 待机：脚底锚点呼吸微摆 + 呼吸软影 + 错峰飘浮气泡 + 星芒闪烁
 * - 换装：预加载下一套 WebP（零闪白），点击或 15s 自动旋身换装 + 3 枚星瓣微粒
 * - 分包零主包增量：贴纸位于 market 分包，冷启动异步挂载 + 失败重试兜底
 */
export default function QixiuStickerMascot(props) {
  const variant = props.variant || 'peach';
  const size = props.size || 'default';
  const mood = props.mood || 'cheer';
  const bubbleTextOverride = props.bubbleTextOverride;
  const paused = !!props.paused;
  const refreshTrigger = Number(props.refreshTrigger) || 0;
  const hapticsOn = props.hapticsOn !== false;

  const [mascotTick, setMascotTick] = useState(0);
  const [phase, setPhase] = useState('idle');
  const [cycleSeed, setCycleSeed] = useState(0);
  const [subpkgReady, setSubpkgReady] = useState(marketSubpkgMounted);
  const [imgRetry, setImgRetry] = useState(0);

  const switchingRef = useRef(false);
  const outTimerRef = useRef(null);
  const inTimerRef = useRef(null);
  const lastRefreshRef = useRef(refreshTrigger);
  const variantRef = useRef(variant);
  variantRef.current = variant;

  const activeMascot = getActiveQixiuMascot(variant);
  const nextMascot = peekNextQixiuMascot(variant);
  void mascotTick;

  const clearSpinTimers = useCallback(function () {
    if (outTimerRef.current) {
      clearTimeout(outTimerRef.current);
      outTimerRef.current = null;
    }
    if (inTimerRef.current) {
      clearTimeout(inTimerRef.current);
      inTimerRef.current = null;
    }
  }, []);

  useEffect(function () {
    if (subpkgReady) return;
    let alive = true;
    ensureMarketSubpackage().then(function () {
      if (alive) setSubpkgReady(true);
    });
    return function () { alive = false; };
  }, [subpkgReady]);

  useEffect(function () {
    const unsub = subscribeQixiuMascotChange(function () {
      setMascotTick(function (t) { return t + 1; });
    });
    return function () {
      unsub();
      clearSpinTimers();
      switchingRef.current = false;
    };
  }, [clearSpinTimers]);

  const performSpinSwitch = useCallback(function (manual) {
    if (switchingRef.current) return;
    switchingRef.current = true;
    clearSpinTimers();
    if (manual) vibrate('light', hapticsOn);
    setPhase('spin-out');
    outTimerRef.current = setTimeout(function () {
      outTimerRef.current = null;
      const next = cycleQixiuMascot(variantRef.current);
      setMascotTick(function (t) { return t + 1; });
      setPhase('spin-in');
      if (manual) {
        Taro.showToast({ title: '已换装：' + next.name, icon: 'none' });
      }
      inTimerRef.current = setTimeout(function () {
        inTimerRef.current = null;
        switchingRef.current = false;
        setPhase('idle');
        setCycleSeed(function (s) { return s + 1; });
      }, SPIN_IN_MS);
    }, SPIN_OUT_MS);
  }, [clearSpinTimers, hapticsOn]);

  useEffect(function () {
    if (paused) return;
    const timer = setTimeout(function () {
      performSpinSwitch(false);
    }, QIXIU_AUTO_CYCLE_MS);
    return function () { clearTimeout(timer); };
  }, [variant, paused, cycleSeed, performSpinSwitch]);

  useEffect(function () {
    if (refreshTrigger === lastRefreshRef.current) return;
    lastRefreshRef.current = refreshTrigger;
    if (!paused) performSpinSwitch(false);
  }, [refreshTrigger, paused, performSpinSwitch]);

  const bubbleText = bubbleTextOverride || (mood === 'rally' ? activeMascot.rallyBubble : activeMascot.cheerBubble);
  const spritePhaseCls = phase === 'spin-out' ? 'v21-qx-sprite-out' : phase === 'spin-in' ? 'v21-qx-sprite-in' : 'v21-qx-sprite-idle';
  const bubblePhaseCls = phase === 'spin-out' ? 'v21-qx-bubble-out' : phase === 'spin-in' ? 'v21-qx-bubble-in' : 'v21-qx-bubble-idle';

  function handleImageError() {
    if (imgRetry >= 2) return;
    setTimeout(function () {
      setImgRetry(function (n) { return n + 1; });
    }, 450);
  }

  return (
    <View
      className={'v21-qx-stage' + (size === 'compact' ? ' v21-qx-stage-compact' : '')}
      hoverClass='v5-press'
      onClick={function () { performSpinSwitch(true); }}
    >
      <View className={'v21-qx-bubble ' + bubblePhaseCls}>
        <Text>{bubbleText}</Text>
      </View>

      <View className='v21-qx-twinkle' />
      <View className={'v21-qx-shadow ' + (phase === 'idle' ? 'v21-qx-shadow-idle' : 'v21-qx-shadow-jump')} />

      {phase === 'spin-in' ? (
        <View className='v21-qx-burst'>
          <View className='v21-qx-particle v21-qx-p1' />
          <View className='v21-qx-particle v21-qx-p2' />
          <View className='v21-qx-particle v21-qx-p3' />
        </View>
      ) : null}

      <View className={'v21-qx-sprite-wrap ' + spritePhaseCls}>
        {IS_XHS ? (
          <View className='v21-qx-fallback'>
            <Text className='v21-qx-fallback-t'>{activeMascot.tier}</Text>
          </View>
        ) : subpkgReady ? (
          <Image
            key={activeMascot.id + '-' + imgRetry}
            className={'v21-qx-sprite' + (size === 'compact' ? ' v21-qx-sprite-compact' : '')}
            src={activeMascot.src}
            mode='aspectFit'
            onError={handleImageError}
          />
        ) : null}
      </View>

      {!IS_XHS && subpkgReady ? (
        <Image className='v21-qx-preload' src={nextMascot.src} mode='aspectFit' />
      ) : null}
    </View>
  );
}
