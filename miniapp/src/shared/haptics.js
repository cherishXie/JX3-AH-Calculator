import Taro from '@tarojs/taro';

/**
 * 微信小程序触感震动编排（受 settings.haptics 控制）。
 * @param {'light'|'medium'|'heavy'} type
 * @param {boolean} enabled
 */
export function vibrate(type, enabled) {
  if (enabled === false) return;
  if (process.env.TARO_ENV !== 'weapp' && process.env.TARO_ENV !== 'xhs') return;
  try {
    if (Taro.vibrateShort) {
      const res = Taro.vibrateShort({ type: type || 'light' });
      if (res && typeof res.catch === 'function') res.catch(function () {});
    }
  } catch (e) { /* 设备或模拟器不支持时静默忽略 */ }
}
