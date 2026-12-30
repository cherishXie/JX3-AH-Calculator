import Taro from '@tarojs/taro';

export const DEFAULT_THEME_ID = 'peach';

export const THEME_LIST = [
  {
    id: 'peach',
    name: '暖杏奶桃',
    shortName: '奶桃',
    badge: '默认 · 糖豆绘本',
    tagline: '奶油蜜桃波点 · 暖杏描边与糖豆贴纸',
    className: 'theme-peach',
    bg: '#ffefc2',
    surface: '#ffffff',
    ink: '#3a2a3d',
    ink2: '#564059',
    muted: '#684f6c',
    primary: '#ffb592',
    primaryInk: '#9c3c1a',
    onPrimary: '#34202b',
    accent: '#fcb5a8',
    dangerInk: '#b52b46',
    up: '#bf2e49',
    down: '#136b52',
    star: '#fee487',
    onStar: '#352638',
    mint: '#a6eed7',
    onMint: '#1b332c',
    lineStrong: '#5c4f6a',
    navBg: '#ffefc2',
    navText: '#000000',
    tabBg: '#fffbf4',
    tabColor: '#684f6c',
    tabSelectedColor: '#3a2a3d',
    tabBorderColor: '#5c4f6a',
    tabActiveRadius: '999rpx',
    tabActiveBorder: '3.5rpx solid #5c4f6a',
    tabActiveShadow: '0 4rpx 0 #5c4f6a',
    tabBarShadow: '0 -6rpx 18rpx rgba(92, 79, 106, 0.12)',
    iconStroke: 2.2,
    swatches: ['#ffb592', '#fee487', '#a6eed7'],
    previewPill: '#fee487',
    previewBar: '#ffb592',
    previewBorder: '3rpx solid #5c4f6a',
    previewBg: 'radial-gradient(rgba(255,255,255,0.85) 3.5rpx, transparent 4rpx) 0 0 / 22rpx 22rpx, linear-gradient(180deg, #ffefc2 0%, #fbd4e2 100%)'
  },
  {
    id: 'sticker',
    name: '萌贴晴空',
    shortName: '萌贴',
    badge: '晴空绘本',
    tagline: '晴空星紫波点 · 紫灰描边与晴空贴纸',
    className: 'theme-sticker',
    bg: '#dceeff',
    surface: '#ffffff',
    ink: '#342946',
    ink2: '#504264',
    muted: '#605076',
    primary: '#82cef9',
    primaryInk: '#1b5994',
    onPrimary: '#2b213a',
    accent: '#fcb5a8',
    dangerInk: '#b52d49',
    up: '#c23050',
    down: '#136b52',
    star: '#fee487',
    onStar: '#332742',
    mint: '#a6eed7',
    onMint: '#1b332c',
    lineStrong: '#5a4e67',
    navBg: '#dceeff',
    navText: '#000000',
    tabBg: '#faf9ff',
    tabColor: '#605076',
    tabSelectedColor: '#342946',
    tabBorderColor: '#5a4e67',
    tabActiveRadius: '999rpx',
    tabActiveBorder: '3.5rpx solid #5a4e67',
    tabActiveShadow: '0 4rpx 0 #5a4e67',
    tabBarShadow: '0 -6rpx 18rpx rgba(90, 78, 103, 0.12)',
    iconStroke: 2.2,
    swatches: ['#82cef9', '#dfd6fe', '#a6eed7'],
    previewPill: '#82cef9',
    previewBar: '#82cef9',
    previewBorder: '3rpx solid #5a4e67',
    previewBg: 'radial-gradient(rgba(255,255,255,0.85) 3.5rpx, transparent 4rpx) 0 0 / 22rpx 22rpx, linear-gradient(180deg, #dceeff 0%, #e7d9ff 100%)'
  },
  {
    id: 'parchment',
    name: '漫展明昼',
    shortName: '漫展',
    badge: '高对比',
    tagline: '斜角漫画 · 蓝白网点与硬朗对比',
    className: 'theme-parchment',
    bg: '#f3f6ff',
    surface: '#ffffff',
    ink: '#11131a',
    ink2: '#464d61',
    muted: '#59627a',
    primary: '#2457f5',
    primaryInk: '#1d49d8',
    onPrimary: '#ffffff',
    accent: '#d91642',
    dangerInk: '#c4123b',
    up: '#d91642',
    down: '#007d54',
    star: '#ffb800',
    onStar: '#11131a',
    mint: '#007d54',
    onMint: '#ffffff',
    lineStrong: '#11131a',
    navBg: '#f3f6ff',
    navText: '#000000',
    tabBg: '#ffffff',
    tabColor: '#59627a',
    tabSelectedColor: '#1d49d8',
    tabBorderColor: 'rgba(17, 19, 26, 0.20)',
    tabActiveRadius: '8rpx',
    tabActiveBorder: '3rpx solid #11131a',
    tabActiveShadow: '3rpx 3rpx 0 #11131a',
    tabBarShadow: '0 -6rpx 18rpx rgba(17, 19, 26, 0.08)',
    iconStroke: 2.2,
    swatches: ['#ffffff', '#2457f5', '#ffb800'],
    previewPill: '#d91642',
    previewBar: '#2457f5',
    previewBorder: '3rpx solid #11131a',
    previewBg: 'radial-gradient(rgba(36, 87, 245, 0.22) 2.2rpx, transparent 2.2rpx) 0 0 / 16rpx 16rpx, #f3f6ff'
  },
  {
    id: 'kawaii',
    name: '软萌甜心',
    shortName: '甜心',
    badge: '咕卡手账',
    tagline: '草莓奶油波点 · 胶带与果冻按钮',
    className: 'theme-kawaii',
    bg: '#fff6f9',
    surface: '#ffffff',
    ink: '#462c36',
    ink2: '#6e4d59',
    muted: '#7a5664',
    primary: '#d12b6e',
    primaryInk: '#b81f5d',
    onPrimary: '#ffffff',
    accent: '#d12b6e',
    dangerInk: '#b81f5d',
    up: '#d12b6e',
    down: '#0e7d67',
    star: '#ffd866',
    onStar: '#462c36',
    mint: '#0e7d67',
    onMint: '#ffffff',
    lineStrong: '#d12b6e',
    navBg: '#fff6f9',
    navText: '#000000',
    tabBg: '#fffafc',
    tabColor: '#7a5664',
    tabSelectedColor: '#b81f5d',
    tabBorderColor: '#f6cedd',
    tabActiveRadius: '999rpx',
    tabActiveBorder: '2.5rpx solid #d12b6e',
    tabActiveShadow: '0 4rpx 0 #a31b53',
    tabBarShadow: '0 -6rpx 20rpx rgba(255, 130, 172, 0.14)',
    iconStroke: 2.1,
    swatches: ['#ffffff', '#d12b6e', '#7ce6d2'],
    previewPill: '#d12b6e',
    previewBar: '#d12b6e',
    previewBorder: '3rpx solid #f4bfd3',
    previewBg: 'radial-gradient(rgba(255, 168, 200, 0.48) 2.5rpx, transparent 2.5rpx) 0 0 / 18rpx 18rpx, #fff6f9'
  }
];

export const THEME_MAP = THEME_LIST.reduce(function (acc, item) {
  acc[item.id] = item;
  return acc;
}, {});

export function normalizeThemeId(raw) {
  if (typeof raw === 'string' && THEME_MAP[raw]) return raw;
  return DEFAULT_THEME_ID;
}

export function getThemeMeta(id) {
  return THEME_MAP[normalizeThemeId(id)] || THEME_MAP[DEFAULT_THEME_ID];
}

export function getTheme(state) {
  return normalizeThemeId(state && state.settings && state.settings.theme);
}

const WEAPP = process.env.TARO_ENV === 'weapp';
export const WEAPP_TAB_ROUTES = [
  'pages/overview/index',
  'pages/skills/index',
  'pages/prices/index',
  'pages/stones/index',
  'pages/settings/index'
];
export const XHS_TAB_ROUTES = [
  'pages/overview/index',
  'pages/skills/index',
  'pages/prices/index',
  'pages/settings/index'
];

export function currentRoute() {
  try {
    const pages = Taro.getCurrentPages ? Taro.getCurrentPages() : [];
    const current = pages && pages[pages.length - 1];
    const route = current && (current.route || current.__route__);
    return route ? String(route).replace(/^\//, '') : '';
  } catch (e) {
    return '';
  }
}

export function tabIndexOfRoute(route) {
  const clean = String(route || '').replace(/^\//, '');
  const list = WEAPP || process.env.TARO_ENV === 'h5' ? WEAPP_TAB_ROUTES : XHS_TAB_ROUTES;
  return list.indexOf(clean);
}

export function isTabPage() {
  return tabIndexOfRoute(currentRoute()) !== -1;
}

function safe(fn) {
  try {
    const res = fn();
    if (res && typeof res.catch === 'function') res.catch(function () {});
  } catch (e) { /* 平台不支持时忽略 */ }
}

const lastPageTheme = Object.create(null);
let lastXhsTabTheme = null;

export function applyTheme(themeId, force) {
  const meta = getThemeMeta(themeId);
  const env = process.env.TARO_ENV;

  if (force) {
    lastXhsTabTheme = null;
    Object.keys(lastPageTheme).forEach(function (k) { delete lastPageTheme[k]; });
  }

  const route = currentRoute() || '__root__';
  if ((env === 'weapp' || env === 'xhs') && (force || lastPageTheme[route] !== meta.id)) {
    const animate = !!lastPageTheme[route] && lastPageTheme[route] !== meta.id;
    lastPageTheme[route] = meta.id;
    safe(function () {
      Taro.setNavigationBarColor({
        frontColor: meta.navText,
        backgroundColor: meta.navBg,
        animation: { duration: animate ? 200 : 0, timingFunc: animate ? 'easeInOut' : 'linear' }
      });
    });
    safe(function () {
      Taro.setBackgroundColor({
        backgroundColor: meta.bg,
        backgroundColorTop: meta.navBg,
        backgroundColorBottom: meta.tabBg
      });
    });
    if (Taro.setBackgroundTextStyle) {
      safe(function () {
        Taro.setBackgroundTextStyle({ textStyle: 'dark' });
      });
    }
  }

  if (env === 'xhs' && isTabPage() && (force || lastXhsTabTheme !== meta.id)) {
    lastXhsTabTheme = meta.id;
    safe(function () {
      Taro.setTabBarStyle({
        color: meta.tabColor,
        selectedColor: meta.tabSelectedColor,
        backgroundColor: meta.tabBg,
        borderStyle: 'black'
      });
    });
  }

  if (typeof document !== 'undefined') {
    try {
      if (document.body.style.backgroundColor !== meta.bg) document.body.style.backgroundColor = meta.bg;
      document.documentElement.setAttribute('data-theme', meta.id);
      const metaTag = document.querySelector('meta[name="theme-color"]');
      if (metaTag && metaTag.getAttribute('content') !== meta.navBg) metaTag.setAttribute('content', meta.navBg);
    } catch (e) { /* H5 环境才更新 */ }
  }
}
