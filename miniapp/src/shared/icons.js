/**
 * 线性矢量 SVG Data-URI 图标集（零系统 Emoji，全平台兼容）
 */

const B64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

export function utf8ToBase64(input) {
  const bytes = [];
  for (let i = 0; i < input.length; i += 1) {
    let code = input.charCodeAt(i);
    if (code < 0x80) {
      bytes.push(code);
    } else if (code < 0x800) {
      bytes.push(0xc0 | (code >> 6), 0x80 | (code & 0x3f));
    } else if (code >= 0xd800 && code <= 0xdbff && i + 1 < input.length) {
      const next = input.charCodeAt(i + 1);
      if (next >= 0xdc00 && next <= 0xdfff) {
        code = 0x10000 + ((code - 0xd800) << 10) + (next - 0xdc00);
        i += 1;
        bytes.push(
          0xf0 | (code >> 18),
          0x80 | ((code >> 12) & 0x3f),
          0x80 | ((code >> 6) & 0x3f),
          0x80 | (code & 0x3f)
        );
      }
    } else {
      bytes.push(0xe0 | (code >> 12), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f));
    }
  }
  let out = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i];
    const has1 = i + 1 < bytes.length;
    const has2 = i + 2 < bytes.length;
    const b1 = has1 ? bytes[i + 1] : 0;
    const b2 = has2 ? bytes[i + 2] : 0;
    out += B64_CHARS[b0 >> 2];
    out += B64_CHARS[((b0 & 3) << 4) | (b1 >> 4)];
    out += has1 ? B64_CHARS[((b1 & 15) << 2) | (b2 >> 6)] : '=';
    out += has2 ? B64_CHARS[b2 & 63] : '=';
  }
  return out;
}

export function svgToDataUri(svg) {
  return 'data:image/svg+xml;base64,' + utf8ToBase64(svg.replace(/\s+/g, ' ').trim());
}

const ICON_BODY = {
  tabHome: '<path d="M4 10.5L12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 19v-8.5z"/><path d="M9.5 20.5V14h5v6.5"/>',
  tabSkill: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-3-3 2.3-2.3z"/>',
  tabPrice: '<path d="M4 17l5-5 4 3 7-8"/><path d="M15 7h5v5"/>',
  tabStone: '<polygon points="12 3 20 8.5 17 19.5 7 19.5 4 8.5"/><path d="M12 3v16.5M4 8.5h16"/>',
  tabMe: '<circle cx="12" cy="8.5" r="3.8"/><path d="M5 19.5c1.5-3.4 4.2-5 7-5s5.5 1.6 7 5"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M19.5 19.5l-3.8-3.8"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  share: '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.3 10.8l7.4-4.1M8.3 13.2l7.4 4.1"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  chevL: '<path d="M15 6l-6 6 6 6"/>',
  chevR: '<path d="M9 6l6 6-6 6"/>',
  chevDown: '<path d="M6 9l6 6 6-6"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  coin: '<circle cx="12" cy="12" r="8"/><rect x="9.5" y="9.5" width="5" height="5" rx="0.8"/>',
  trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  sliders: '<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.2"/><circle cx="15" cy="17" r="2.2"/>',
  sparkle: '<path d="M12 3l2.2 6.2L20.5 12l-6.3 2.2L12 20.5l-2.2-6.3L3.5 12l6.3-2.8z"/>',
  fire: '<path d="M12 3c2.5 3 5 5.6 5 9.5a5 5 0 1 1-10 0c0-2.1 1-4.1 2.2-5.6.3 1.5 1.2 2.4 2.1 2.6-.3-2.4.1-4.6.7-6.5z"/>',
  copy: '<rect x="9" y="9" width="10" height="10" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
  trash: '<path d="M4 7h16M9 7V5h6v2M7 7l1 12h8l1-12"/>',
  edit: '<path d="M14.5 5.5l4 4L9 19H5v-4l9.5-9.5z"/>',
  palette: '<path d="M12 3a9 9 0 1 0 0 18h1.5a2.5 2.5 0 0 0 0-5H12a2 2 0 0 1 0-4h4a5 5 0 0 0 0-9h-4z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/>',
  star: '<polygon points="12 2.5 14.9 8.4 21.4 9.3 16.7 13.9 17.8 20.4 12 17.3 6.2 20.4 7.3 13.9 2.6 9.3 9.1 8.4"/>',
  pin: '<path d="M12 19V7M7 12l5-5 5 5M6 4h12"/>'
};

const iconCache = Object.create(null);

export function getIconUri(name, color, strokeWidth) {
  const c = color || '#3f2e2b';
  const sw = strokeWidth || 2.0;
  const key = name + '|' + c + '|' + sw;
  if (iconCache[key]) return iconCache[key];
  const body = ICON_BODY[name] || ICON_BODY.sparkle;
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="' +
    c + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round">' +
    body + '</svg>';
  const uri = svgToDataUri(svg);
  iconCache[key] = uri;
  return uri;
}

export function getStarIconUri(filled, fillColor, strokeColor, strokeWidth) {
  const fill = filled ? (fillColor || '#3f2e2b') : 'none';
  const stroke = strokeColor || '#8e6252';
  const sw = strokeWidth || 1.85;
  const key = 'star2|' + fill + '|' + stroke + '|' + sw;
  if (iconCache[key]) return iconCache[key];
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="' +
    fill + '" stroke="' + stroke + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round">' +
    ICON_BODY.star + '</svg>';
  const uri = svgToDataUri(svg);
  iconCache[key] = uri;
  return uri;
}

const sparklineCache = new Map();
const MAX_SPARKLINE_CACHE = 200;

export function getSparklineUri(values, color) {
  if (!Array.isArray(values) || values.length < 2) return '';
  const nums = values.filter(function (v) { return Number.isFinite(Number(v)) && Number(v) > 0; }).map(Number);
  if (nums.length < 2) return '';
  let min = nums[0];
  let max = nums[0];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] < min) min = nums[i];
    if (nums[i] > max) max = nums[i];
  }
  const span = max - min;
  const pts = [];
  const step = 68 / (nums.length - 1);
  for (let i = 0; i < nums.length; i++) {
    const x = Math.round((3 + i * step) * 10) / 10;
    const norm = span > 1e-6 ? (nums[i] - min) / span : 0.5;
    const y = Math.round((19 - norm * 14) * 10) / 10;
    pts.push(x + ',' + y);
  }
  const c = color || '#12664e';
  const key = 'spk|' + c + '|' + pts.join(';');
  if (sparklineCache.has(key)) {
    const hit = sparklineCache.get(key);
    sparklineCache.delete(key);
    sparklineCache.set(key, hit);
    return hit;
  }
  const last = pts[pts.length - 1].split(',');
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="76" height="24" viewBox="0 0 76 24">' +
    '<polyline fill="none" stroke="' + c + '" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" points="' +
    pts.join(' ') + '"/><circle cx="' + last[0] + '" cy="' + last[1] + '" r="3" fill="' + c + '"/></svg>';
  const uri = svgToDataUri(svg);
  if (sparklineCache.size >= MAX_SPARKLINE_CACHE) {
    const oldest = sparklineCache.keys().next().value;
    if (oldest !== undefined) sparklineCache.delete(oldest);
  }
  sparklineCache.set(key, uri);
  return uri;
}
