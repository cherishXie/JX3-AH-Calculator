/* 微信场景适配：识别朋友圈单页模式（Scene 1154）并做安全降级。 */
import Taro from '@tarojs/taro';

let cachedSinglePage = null;

export function isSinglePageMode() {
  if (cachedSinglePage !== null) return cachedSinglePage;
  if (process.env.TARO_ENV !== 'weapp') {
    cachedSinglePage = false;
    return false;
  }
  try {
    const enter = Taro.getEnterOptionsSync && Taro.getEnterOptionsSync();
    const launch = !enter || enter.scene == null
      ? (Taro.getLaunchOptionsSync && Taro.getLaunchOptionsSync())
      : enter;
    cachedSinglePage = Number(launch && launch.scene) === 1154;
  } catch (e) {
    cachedSinglePage = false;
  }
  return cachedSinglePage;
}

export function resetSceneCacheForTest() {
  cachedSinglePage = null;
}

export function safeSwitchTab(url) {
  if (isSinglePageMode()) {
    try {
      Taro.showToast({ title: '请点击右下角「前往小程序」体验完整功能', icon: 'none' });
    } catch (e) { /* ignore */ }
    return false;
  }
  Taro.switchTab({ url: url });
  return true;
}
