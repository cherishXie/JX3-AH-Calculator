import Taro from '@tarojs/taro';

export const DEFAULT_THEME_ID = 'peach';

export const THEME_LIST = [
  {
    id: 'peach',
    name: '暖杏奶桃',
    shortName: '奶桃',
    badge: '默认 · 轻绘本',
    tagline: '烤奶可可轻描边 · 浅杏柔线与果冻底影',
    className: 'theme-peach',
    isDark: false,
    isClassic: false,
    bg: '#ffefc2',
    surface: '#ffffff',
    ink: '#3f2e2b',
    ink2: '#6e524b',
    muted: '#8c6d64',
    primary: '#ffb592',
    primaryInk: '#9c3c1a',
    onPrimary: '#3f2e2b',
    accent: '#fcb5a8',
    dangerInk: '#b52b46',
    up: '#bf2e49',
    down: '#136b52',
    star: '#fee487',
    onStar: '#3f2e2b',
    mint: '#a6eed7',
    onMint: '#1b332c',
    lineStrong: '#8e6252',
    navBg: '#ffefc2',
    navText: '#000000',
    tabBg: '#fffbf6',
    tabColor: '#8c6d64',
    tabSelectedColor: '#3f2e2b',
    tabBorderColor: 'rgba(218, 168, 146, 0.36)',
    tabActiveRadius: '999rpx',
    tabActiveBorder: '2.5rpx solid #8e6252',
    tabActiveShadow: '0 3rpx 0 rgba(142, 98, 82, 0.24)',
    tabBarShadow: '0 -6rpx 20rpx rgba(186, 122, 98, 0.10)',
    sliderTrackBg: 'rgba(142, 98, 82, 0.20)',
    iconStroke: 2.0,
    swatches: ['#ffb592', '#fee487', '#a6eed7'],
    previewPill: '#fee487',
    previewBar: '#ffb592',
    previewSurface: '#ffffff',
    previewLine: '#485060',
    previewBorder: '2rpx solid rgba(142, 98, 82, 0.42)',
    previewBg: 'radial-gradient(rgba(255,255,255,0.85) 3.5rpx, transparent 4rpx) 0 0 / 22rpx 22rpx, linear-gradient(180deg, #ffefc2 0%, #fbd4e2 100%)'
  },
  {
    id: 'sticker',
    name: '萌贴晴空',
    shortName: '萌贴',
    badge: '晴空绘本',
    tagline: '星云灰蓝轻描边 · 晴空柔线与果冻底影',
    className: 'theme-sticker',
    isDark: false,
    isClassic: false,
    bg: '#dceeff',
    surface: '#ffffff',
    ink: '#2f354a',
    ink2: '#525c7a',
    muted: '#6c7696',
    primary: '#82cef9',
    primaryInk: '#1b5994',
    onPrimary: '#2f354a',
    accent: '#fcb5a8',
    dangerInk: '#b52d49',
    up: '#c23050',
    down: '#136b52',
    star: '#fee487',
    onStar: '#2f354a',
    mint: '#a6eed7',
    onMint: '#1b332c',
    lineStrong: '#64749e',
    navBg: '#dceeff',
    navText: '#000000',
    tabBg: '#fafbff',
    tabColor: '#6c7696',
    tabSelectedColor: '#2f354a',
    tabBorderColor: 'rgba(148, 168, 218, 0.36)',
    tabActiveRadius: '999rpx',
    tabActiveBorder: '2.5rpx solid #64749e',
    tabActiveShadow: '0 3rpx 0 rgba(100, 116, 158, 0.24)',
    tabBarShadow: '0 -6rpx 20rpx rgba(100, 116, 158, 0.10)',
    sliderTrackBg: 'rgba(100, 116, 158, 0.20)',
    iconStroke: 2.0,
    swatches: ['#82cef9', '#dfd6fe', '#a6eed7'],
    previewPill: '#82cef9',
    previewBar: '#82cef9',
    previewSurface: '#ffffff',
    previewLine: '#485060',
    previewBorder: '2rpx solid rgba(100, 116, 158, 0.42)',
    previewBg: 'radial-gradient(rgba(255,255,255,0.85) 3.5rpx, transparent 4rpx) 0 0 / 22rpx 22rpx, linear-gradient(180deg, #dceeff 0%, #e7d9ff 100%)'
  },
  {
    id: 'parchment',
    name: '漫展明昼',
    shortName: '漫展',
    badge: '高对比',
    tagline: '斜角漫画 · 蓝白网点与硬朗对比',
    className: 'theme-parchment',
    isDark: false,
    isClassic: false,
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
    lineStrong: '#2c3a5e',
    navBg: '#f3f6ff',
    navText: '#000000',
    tabBg: '#ffffff',
    tabColor: '#59627a',
    tabSelectedColor: '#1d49d8',
    tabBorderColor: 'rgba(44, 58, 94, 0.16)',
    tabActiveRadius: '8rpx',
    tabActiveBorder: '2.5rpx solid #1e3a8a',
    tabActiveShadow: '3rpx 3rpx 0 rgba(36, 87, 245, 0.26)',
    tabBarShadow: '0 -6rpx 18rpx rgba(44, 58, 94, 0.08)',
    sliderTrackBg: '#d6e0ff',
    iconStroke: 2.0,
    swatches: ['#ffffff', '#2457f5', '#ffb800'],
    previewPill: '#d91642',
    previewBar: '#2457f5',
    previewSurface: '#ffffff',
    previewLine: '#485060',
    previewBorder: '2rpx solid rgba(44, 58, 94, 0.42)',
    previewBg: 'radial-gradient(rgba(36, 87, 245, 0.22) 2.2rpx, transparent 2.2rpx) 0 0 / 16rpx 16rpx, #f3f6ff'
  },
  {
    id: 'kawaii',
    name: '软萌甜心',
    shortName: '甜心',
    badge: '咕卡手账',
    tagline: '草莓奶油波点 · 胶带与果冻按钮',
    className: 'theme-kawaii',
    isDark: false,
    isClassic: false,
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
    tabActiveBorder: '2.5rpx solid #c82566',
    tabActiveShadow: '0 3rpx 0 rgba(184, 31, 93, 0.26)',
    tabBarShadow: '0 -6rpx 20rpx rgba(255, 130, 172, 0.12)',
    sliderTrackBg: '#f6cedd',
    iconStroke: 2.0,
    swatches: ['#ffffff', '#d12b6e', '#7ce6d2'],
    previewPill: '#d12b6e',
    previewBar: '#d12b6e',
    previewSurface: '#ffffff',
    previewLine: '#485060',
    previewBorder: '2rpx solid #f1b6cb',
    previewBg: 'radial-gradient(rgba(255, 168, 200, 0.48) 2.5rpx, transparent 2.5rpx) 0 0 / 18rpx 18rpx, #fff6f9'
  },
  {
    id: 'jade',
    name: '千里青绿',
    shortName: '青绿',
    badge: '宣纸国风',
    tagline: '青绿烟岚报头 · 暖白宣纸与泥金印签',
    className: 'theme-jade',
    isDark: false,
    isClassic: true,
    bg: '#f4efe4',
    surface: '#fffdf9',
    ink: '#1c2421',
    ink2: '#4c5752',
    muted: '#767d77',
    primary: '#b88028',
    primaryInk: '#9c6818',
    onPrimary: '#fffdf8',
    accent: '#c84031',
    dangerInk: '#b93325',
    up: '#c43829',
    down: '#0f705b',
    star: '#e8c16d',
    onStar: '#261d0c',
    mint: '#147a64',
    onMint: '#ffffff',
    lineStrong: '#8d6824',
    navBg: '#f4efe4',
    navText: '#000000',
    tabBg: '#fbf8f1',
    tabColor: '#767d77',
    tabSelectedColor: '#146c5e',
    tabBorderColor: 'rgba(138, 122, 92, 0.24)',
    tabActiveBg: '#146c5e',
    tabActiveIcon: '#fffdf9',
    tabActiveRadius: '18rpx',
    tabActiveBorder: '2rpx solid #0e5247',
    tabActiveShadow: '0 4rpx 12rpx rgba(20, 108, 94, 0.22)',
    tabBarShadow: '0 -6rpx 20rpx rgba(28, 36, 33, 0.08)',
    sliderTrackBg: 'rgba(20, 108, 94, 0.20)',
    iconStroke: 2.0,
    swatches: ['#fffdf9', '#147a64', '#b88028'],
    previewPill: '#b88028',
    previewBar: '#147a64',
    previewSurface: '#fffdf9',
    previewLine: '#4c5752',
    previewBorder: '2rpx solid rgba(141, 104, 36, 0.36)',
    previewBg: 'linear-gradient(180deg, #174b42 0%, #1f5c50 42%, #f4efe4 42%, #efe8da 100%)'
  },
  {
    id: 'ink',
    name: '玄墨鎏金',
    shortName: '玄墨',
    badge: '夜阁国风',
    tagline: '玄墨青玉夜阁 · 鎏金勾线与护眼暗色',
    className: 'theme-ink',
    isDark: true,
    isClassic: true,
    bg: '#0b1010',
    surface: '#141b1b',
    ink: '#f5efe4',
    ink2: '#bfb9ad',
    muted: '#8a908c',
    primary: '#e9bd64',
    primaryInk: '#e9bd64',
    onPrimary: '#17130a',
    accent: '#e35240',
    dangerInk: '#ff7262',
    up: '#ff7262',
    down: '#37e0a8',
    star: '#e9bd64',
    onStar: '#17130a',
    mint: '#37e0a8',
    onMint: '#062119',
    lineStrong: '#d4a953',
    navBg: '#0d1917',
    navText: '#ffffff',
    tabBg: '#0f1318',
    tabColor: '#7e8886',
    tabSelectedColor: '#e9bd64',
    tabBorderColor: 'rgba(233, 189, 100, 0.20)',
    tabActiveBg: '#e9bd64',
    tabActiveIcon: '#17130a',
    tabActiveRadius: '18rpx',
    tabActiveBorder: '2rpx solid #f5d68e',
    tabActiveShadow: '0 4rpx 14rpx rgba(233, 189, 100, 0.24)',
    tabBarShadow: '0 -8rpx 26rpx rgba(0, 0, 0, 0.48)',
    sliderTrackBg: 'rgba(233, 189, 100, 0.22)',
    iconStroke: 2.0,
    swatches: ['#141b1b', '#e9bd64', '#37e0a8'],
    previewPill: '#e9bd64',
    previewBar: '#37e0a8',
    previewSurface: '#182221',
    previewLine: 'rgba(245, 239, 228, 0.48)',
    previewBorder: '2rpx solid rgba(233, 189, 100, 0.42)',
    previewBg: 'radial-gradient(80% 70% at 85% 15%, rgba(55, 224, 168, 0.24) 0%, transparent 65%), linear-gradient(145deg, #0f2420 0%, #0b1010 58%, #1a150d 100%)'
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
    return route ? String(route).replace(/^\//, '').split('?')[0].split('#')[0] : '';
  } catch (e) {
    return '';
  }
}

export function tabIndexOfRoute(route) {
  const clean = String(route || '').replace(/^\//, '').split('?')[0].split('#')[0];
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
        Taro.setBackgroundTextStyle({ textStyle: meta.isDark ? 'light' : 'dark' });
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
