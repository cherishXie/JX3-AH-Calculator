/* 微信端 5 Tab：收益 / 工坊 / 行情 / 五行石 / 我的（自定义 CustomTabBar 形态自适应 4 套主题）；小红书端 4 Tab */
const IS_WEAPP = process.env.TARO_ENV === 'weapp';
const HAS_STONES = IS_WEAPP || process.env.TARO_ENV === 'h5';

const PAGES = [];
if (IS_WEAPP) PAGES.push('pages/guide/index');
PAGES.push(
  'pages/overview/index',
  'pages/skills/index',
  'pages/prices/index',
  'pages/analysis/index',
  'pages/rank/index'
);

if (HAS_STONES) {
  PAGES.push('pages/stones/index', 'pages/stone-formula/index', 'pages/trends/index', 'pages/server-trends/index');
}

const SUB_PACKAGES = IS_WEAPP
  ? [{ root: 'market', pages: ['pages/directory/index'] }]
  : [];

PAGES.push('pages/breakthrough/index', 'pages/recipe/index', 'pages/settings/index');

const TAB_LIST = [
  { pagePath: 'pages/overview/index', text: '收益', iconPath: 'assets/tabs/home.png', selectedIconPath: 'assets/tabs/home-on.png' },
  { pagePath: 'pages/skills/index', text: '工坊', iconPath: 'assets/tabs/skills.png', selectedIconPath: 'assets/tabs/skills-on.png' },
  { pagePath: 'pages/prices/index', text: '行情', iconPath: 'assets/tabs/prices.png', selectedIconPath: 'assets/tabs/prices-on.png' }
];

if (HAS_STONES) {
  TAB_LIST.push({ pagePath: 'pages/stones/index', text: '五行石', iconPath: 'assets/tabs/stones.png', selectedIconPath: 'assets/tabs/stones-on.png' });
}
TAB_LIST.push({ pagePath: 'pages/settings/index', text: '我的', iconPath: 'assets/tabs/me.png', selectedIconPath: 'assets/tabs/me-on.png' });

export default {
  ...(IS_WEAPP ? { lazyCodeLoading: 'requiredComponents' } : {}),
  pages: PAGES,
  ...(SUB_PACKAGES.length ? { subPackages: SUB_PACKAGES } : {}),
  ...(IS_WEAPP ? {
    preloadRule: {
      'pages/guide/index': { network: 'all', packages: ['market'] },
      'pages/overview/index': { network: 'all', packages: ['market'] },
      'pages/prices/index': { network: 'all', packages: ['market'] }
    }
  } : {}),
  window: {
    backgroundTextStyle: 'dark',
    navigationBarBackgroundColor: '#FFEFC2',
    navigationBarTitleText: '精力做什么',
    navigationBarTextStyle: 'black',
    backgroundColor: '#FFEFC2',
    backgroundColorTop: '#FFEFC2',
    backgroundColorBottom: '#FFFBF4'
  },
  tabBar: {
    ...(IS_WEAPP ? { custom: true } : {}),
    color: '#684f6c',
    selectedColor: '#3a2a3d',
    backgroundColor: '#fffbf4',
    borderStyle: 'black',
    list: TAB_LIST
  }
};
