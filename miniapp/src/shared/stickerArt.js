/**
 * 同款「七秀十大经典校服」动态贴纸看板娘 & 3 层模切双描边标题资产管理
 * - 10 套透明 PNG 存放于 market 分包（market/assets/stickers/qx_01..10.png），真机免 webp 标志全端兼容
 * - 主包内置 1 张轻量兜底 PNG（assets/stickers/qx_boot.png），确保冷启动与弱网分包挂载期间 0ms 必显
 * - 模切大字标纯内联矢量 SVG Data-URI，主包 0 B 图片增量
 */
import Taro from '@tarojs/taro';
import { svgToDataUri } from './icons';

const STORAGE_KEY = 'jx3_qixiu_mascot_v5';
export const QIXIU_AUTO_CYCLE_MS = 15000;
const mascotListeners = new Set();

export const QIXIU_BOOT_FALLBACK_SRC =
  process.env.TARO_ENV === 'h5'
    ? './assets/stickers/qx_boot.png'
    : '/assets/stickers/qx_boot.png';

export function subscribeQixiuMascotChange(listener) {
  mascotListeners.add(listener);
  return function () {
    mascotListeners.delete(listener);
  };
}

export function getQixiuStickerUrl(id) {
  const safe = /^[0-9]{2}$/.test(id) ? id : '01';
  if (process.env.TARO_ENV === 'h5') {
    return './market/assets/stickers/qx_' + safe + '.png';
  }
  return '/market/assets/stickers/qx_' + safe + '.png';
}

export const QIXIU_MASCOT_LIST = [
  { id: '01', name: '定国秀萝', tier: '定国', cheerBubble: '今日赚翻!', rallyBubble: '满精冲鸭!', src: getQixiuStickerUrl('01') },
  { id: '02', name: '秦风秀萝', tier: '秦风', cheerBubble: '仙气好价~', rallyBubble: '执扇算账~', src: getQixiuStickerUrl('02') },
  { id: '03', name: '破军秀萝', tier: '破军', cheerBubble: '双剑报喜!', rallyBubble: '开工大吉!', src: getQixiuStickerUrl('03') },
  { id: '04', name: '儒风秀萝', tier: '儒风', cheerBubble: '弦歌生金!', rallyBubble: '抚琴核价~', src: getQixiuStickerUrl('04') },
  { id: '05', name: '粉盒/雪河秀', tier: '粉盒', cheerBubble: '太赚啦!', rallyBubble: '交易行冲鸭~', src: getQixiuStickerUrl('05') },
  { id: '06', name: '破虏秀萝', tier: '破虏', cheerBubble: '名动榜首!', rallyBubble: '双扇打气!', src: getQixiuStickerUrl('06') },
  { id: '07', name: '燕云秀萝', tier: '燕云', cheerBubble: '飒爽回本!', rallyBubble: '冰心算账!', src: getQixiuStickerUrl('07') },
  { id: '08', name: '鹤梦秀萝', tier: '鹤梦', cheerBubble: '日进斗金~', rallyBubble: '趴云数钱~', src: getQixiuStickerUrl('08') },
  { id: '09', name: '晓天秀萝', tier: '晓天', cheerBubble: '锦鲤爆石!', rallyBubble: '八级欧气!', src: getQixiuStickerUrl('09') },
  { id: '10', name: '驰冥PVP秀', tier: '驰冥', cheerBubble: '拿下榜一!', rallyBubble: '缺价快补!', src: getQixiuStickerUrl('10') }
];

const DEFAULT_MASCOT_BY_THEME = {
  peach: '01',
  sticker: '03',
  kawaii: '05',
  parchment: '07',
  jade: '02',
  ink: '06'
};

let memMascotMap = null;

function readStoredMascotMap() {
  if (memMascotMap) return memMascotMap;
  const loaded = {};
  try {
    const raw = Taro.getStorageSync(STORAGE_KEY);
    if (raw && typeof raw === 'object') {
      Object.assign(loaded, raw);
    } else if (typeof raw === 'string' && raw.trim()) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') Object.assign(loaded, parsed);
    }
  } catch (e) { /* ignore */ }
  memMascotMap = loaded;
  return memMascotMap;
}

function writeStoredMascotMap(map) {
  memMascotMap = Object.assign({}, map);
  try {
    if (typeof Taro.setStorage === 'function') {
      Taro.setStorage({ key: STORAGE_KEY, data: memMascotMap });
    } else {
      Taro.setStorageSync(STORAGE_KEY, memMascotMap);
    }
  } catch (e) {
    try { Taro.setStorageSync(STORAGE_KEY, memMascotMap); } catch (e2) { /* ignore */ }
  }
}

export function getActiveQixiuMascot(themeId) {
  const key = DEFAULT_MASCOT_BY_THEME[themeId] ? themeId : 'peach';
  const stored = readStoredMascotMap();
  const targetId = stored[key] || DEFAULT_MASCOT_BY_THEME[key] || '01';
  return QIXIU_MASCOT_LIST.find(function (m) { return m.id === targetId; }) || QIXIU_MASCOT_LIST[0];
}

export function peekNextQixiuMascot(themeId) {
  const cur = getActiveQixiuMascot(themeId);
  const idx = QIXIU_MASCOT_LIST.findIndex(function (m) { return m.id === cur.id; });
  return QIXIU_MASCOT_LIST[(idx + 1) % QIXIU_MASCOT_LIST.length];
}

export function cycleQixiuMascot(themeId) {
  const key = DEFAULT_MASCOT_BY_THEME[themeId] ? themeId : 'peach';
  const cur = getActiveQixiuMascot(key);
  const idx = QIXIU_MASCOT_LIST.findIndex(function (m) { return m.id === cur.id; });
  const next = QIXIU_MASCOT_LIST[(idx + 1) % QIXIU_MASCOT_LIST.length];
  const map = readStoredMascotMap();
  map[key] = next.id;
  writeStoredMascotMap(map);
  mascotListeners.forEach(function (fn) {
    try { fn(); } catch (e) { /* ignore */ }
  });
  return next;
}

const titleCache = Object.create(null);

/**
 * 3 层轻绘本模切贴纸字标（柔和同色底影 + 纯白模切外衬边 + 同色系彩线内描边）
 */
export function getStickerTitleSvgUri(themeId, line1, line2) {
  const l1 = line1 || '精力做什么';
  const l2 = line2 || '收益对比';
  const key = themeId + '|' + l1 + '|' + l2;
  if (titleCache[key]) return titleCache[key];

  const isSticker = themeId === 'sticker';
  const accent = isSticker ? '#64749e' : '#8e6252';
  const drop = isSticker ? '#8fa4d8' : '#d2937c';
  const stroke1 = '#529fd9';
  const fill1 = '#bce7ff';
  const stroke2 = '#e67c99';
  const fill2 = '#ffc6d7';
  const font = 'PingFang SC, Hiragino Sans GB, Microsoft YaHei, -apple-system, sans-serif';

  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 158" width="380" height="158">' +
    '<g transform="translate(0, 4)" opacity="0.24">' +
    '<text x="12" y="64" font-family="' + font + '" font-size="52" font-weight="900" letter-spacing="2" fill="' + drop + '" stroke="' + drop + '" stroke-width="15" stroke-linejoin="round" stroke-linecap="round">' + l1 + '</text>' +
    '<text x="12" y="132" font-family="' + font + '" font-size="50" font-weight="900" letter-spacing="2" fill="' + drop + '" stroke="' + drop + '" stroke-width="15" stroke-linejoin="round" stroke-linecap="round">' + l2 + '</text>' +
    '</g>' +
    '<g>' +
    '<text x="12" y="64" font-family="' + font + '" font-size="52" font-weight="900" letter-spacing="2" fill="#ffffff" stroke="#ffffff" stroke-width="14" stroke-linejoin="round" stroke-linecap="round">' + l1 + '</text>' +
    '<text x="12" y="64" font-family="' + font + '" font-size="52" font-weight="900" letter-spacing="2" fill="' + stroke1 + '" stroke="' + stroke1 + '" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">' + l1 + '</text>' +
    '<text x="12" y="64" font-family="' + font + '" font-size="52" font-weight="900" letter-spacing="2" fill="' + fill1 + '">' + l1 + '</text>' +
    '<text x="12" y="132" font-family="' + font + '" font-size="50" font-weight="900" letter-spacing="2" fill="#ffffff" stroke="#ffffff" stroke-width="14" stroke-linejoin="round" stroke-linecap="round">' + l2 + '</text>' +
    '<text x="12" y="132" font-family="' + font + '" font-size="50" font-weight="900" letter-spacing="2" fill="' + stroke2 + '" stroke="' + stroke2 + '" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">' + l2 + '</text>' +
    '<text x="12" y="132" font-family="' + font + '" font-size="50" font-weight="900" letter-spacing="2" fill="' + fill2 + '">' + l2 + '</text>' +
    '</g>' +
    '<g transform="translate(310, 92) rotate(10)">' +
    '<path d="M16 2 L19.8 11.4 L30 12.2 L22.2 18.8 L24.6 28.8 L16 23.4 L7.4 28.8 L9.8 18.8 L2 12.2 L12.2 11.4 Z" fill="#fee487" stroke="' + accent + '" stroke-width="2" stroke-linejoin="round"/>' +
    '</g>' +
    '<g transform="translate(338, 126) rotate(-12)">' +
    '<path d="M11 19 C11 19 3 13.8 3 8.4 C3 5.8 5.1 3.8 7.5 3.8 C9.1 3.8 10.3 4.7 11 5.9 C11.7 4.7 12.9 3.8 14.5 3.8 C16.9 3.8 19 5.8 19 8.4 C19 13.8 11 19 11 19 Z" fill="#ffaebe" stroke="' + accent + '" stroke-width="2" stroke-linejoin="round"/>' +
    '</g>' +
    '<rect x="294" y="132" width="16" height="6" rx="3" fill="#a6eed7" transform="rotate(-28 302 135)"/>' +
    '<circle cx="348" cy="68" r="4.5" fill="#82cef9"/>' +
    '</svg>';

  const uri = svgToDataUri(svg);
  titleCache[key] = uri;
  return uri;
}

/**
 * 启动页居中 3 层矢量模切大字标（3x/4x Retina 无限锐利，适配 4 套主题）
 */
export function getLaunchTitleSvgUri(themeId) {
  const key = 'launch|' + (themeId || 'peach');
  if (titleCache[key]) return titleCache[key];

  const palette = {
    peach: { accent: '#8e6252', drop: '#d2937c', stroke1: '#529fd9', fill1: '#bce7ff', stroke2: '#e67c99', fill2: '#ffc6d7', star: '#fee487' },
    sticker: { accent: '#64749e', drop: '#8fa4d8', stroke1: '#529fd9', fill1: '#bce7ff', stroke2: '#9a7ee6', fill2: '#d8c9ff', star: '#fee487' },
    parchment: { accent: '#2c3a5e', drop: '#6b85d6', stroke1: '#1d49d8', fill1: '#4c7dff', stroke2: '#c4123b', fill2: '#ff5277', star: '#facc15' },
    kawaii: { accent: '#c84b86', drop: '#e895b8', stroke1: '#d9538f', fill1: '#ffaad0', stroke2: '#4ca6e0', fill2: '#a8dfff', star: '#ffe28a' },
    jade: { accent: '#146c5e', drop: '#8ea89f', stroke1: '#146c5e', fill1: '#49b99c', stroke2: '#9c6818', fill2: '#e8c16d', star: '#e8c16d' },
    ink: { accent: '#d4a953', drop: '#0d1917', stroke1: '#c29032', fill1: '#f3d48b', stroke2: '#1a9e74', fill2: '#37e0a8', star: '#e9bd64' }
  }[themeId] || { accent: '#8e6252', drop: '#d2937c', stroke1: '#529fd9', fill1: '#bce7ff', stroke2: '#e67c99', fill2: '#ffc6d7', star: '#fee487' };

  const font = 'PingFang SC, Hiragino Sans GB, Microsoft YaHei, -apple-system, sans-serif';

  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 196" width="560" height="196">' +
    '<g transform="translate(0, 6)" opacity="0.24">' +
    '<text x="280" y="78" text-anchor="middle" font-family="' + font + '" font-size="72" font-weight="900" letter-spacing="4" fill="' + palette.drop + '" stroke="' + palette.drop + '" stroke-width="19" stroke-linejoin="round" stroke-linecap="round">今天精力</text>' +
    '<text x="280" y="166" text-anchor="middle" font-family="' + font + '" font-size="72" font-weight="900" letter-spacing="4" fill="' + palette.drop + '" stroke="' + palette.drop + '" stroke-width="19" stroke-linejoin="round" stroke-linecap="round">做什么？</text>' +
    '</g>' +
    '<g>' +
    '<text x="280" y="78" text-anchor="middle" font-family="' + font + '" font-size="72" font-weight="900" letter-spacing="4" fill="#ffffff" stroke="#ffffff" stroke-width="18" stroke-linejoin="round" stroke-linecap="round">今天精力</text>' +
    '<text x="280" y="78" text-anchor="middle" font-family="' + font + '" font-size="72" font-weight="900" letter-spacing="4" fill="' + palette.stroke1 + '" stroke="' + palette.stroke1 + '" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">今天精力</text>' +
    '<text x="280" y="78" text-anchor="middle" font-family="' + font + '" font-size="72" font-weight="900" letter-spacing="4" fill="' + palette.fill1 + '">今天精力</text>' +
    '<text x="280" y="166" text-anchor="middle" font-family="' + font + '" font-size="72" font-weight="900" letter-spacing="4" fill="#ffffff" stroke="#ffffff" stroke-width="18" stroke-linejoin="round" stroke-linecap="round">做什么？</text>' +
    '<text x="280" y="166" text-anchor="middle" font-family="' + font + '" font-size="72" font-weight="900" letter-spacing="4" fill="' + palette.stroke2 + '" stroke="' + palette.stroke2 + '" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">做什么？</text>' +
    '<text x="280" y="166" text-anchor="middle" font-family="' + font + '" font-size="72" font-weight="900" letter-spacing="4" fill="' + palette.fill2 + '">做什么？</text>' +
    '</g>' +
    '<g transform="translate(26, 22) rotate(-12)">' +
    '<path d="M18 2 L22 12 L33 13 L25 20 L27 31 L18 25 L9 31 L11 20 L3 13 L14 12 Z" fill="' + palette.star + '" stroke="' + palette.accent + '" stroke-width="2.2" stroke-linejoin="round"/>' +
    '</g>' +
    '<g transform="translate(500, 118) rotate(12)">' +
    '<path d="M15 2 L18.5 10.5 L28 11.2 L20.8 17.4 L23 26.5 L15 21.6 L7 26.5 L9.2 17.4 L2 11.2 L11.5 10.5 Z" fill="#a6eed7" stroke="' + palette.accent + '" stroke-width="2.2" stroke-linejoin="round"/>' +
    '</g>' +
    '</svg>';

  const uri = svgToDataUri(svg);
  titleCache[key] = uri;
  return uri;
}
