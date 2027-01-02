/* =========================================================================
   轻量诊断报告构建器（纯 JS，不含任何个人隐私或凭据）
   ========================================================================= */
import Taro from '@tarojs/taro';
import { DATA, findServer, isMarketFresh, statsOf } from './engine';
import { fmtTime } from './format';
import { getTrendMeta } from './trends';
import { getTheme, getThemeMeta } from './theme';
import { isCloudConfigured } from './cloudConfig';
import release from './release.json';

function readSysInfo() {
  try {
    if (Taro && typeof Taro.getDeviceInfo === 'function' && typeof Taro.getAppBaseInfo === 'function') {
      const dev = Taro.getDeviceInfo() || {};
      const app = Taro.getAppBaseInfo() || {};
      return {
        platform: dev.platform || '',
        system: dev.system || '',
        model: dev.model || '',
        sdkVersion: app.SDKVersion || '',
        hostVersion: app.version || ''
      };
    }
    if (Taro && typeof Taro.getSystemInfoSync === 'function') {
      const info = Taro.getSystemInfoSync() || {};
      return {
        platform: info.platform || '',
        system: info.system || '',
        model: info.model || '',
        sdkVersion: info.SDKVersion || '',
        hostVersion: info.version || ''
      };
    }
  } catch (e) { /* ignore */ }
  return { platform: 'unknown', system: '', model: '', sdkVersion: '', hostVersion: '' };
}

export function buildDiagnosticReport(state, opts) {
  opts = opts || {};
  const s = state || {};
  const settings = s.settings || {};
  const server = findServer(s, s.serverId) || { id: s.serverId || 'unknown', name: '未知区服' };
  const stats = s.items ? statsOf(s, s.serverId) : { total: 0, user: 0, fixed: 0, missing: 0 };
  const themeId = getTheme(s);
  const themeMeta = getThemeMeta(themeId);
  const sys = opts.sysInfo || readSysInfo();
  const tMeta = opts.trendMeta || getTrendMeta() || {};
  const rel = opts.releaseInfo || release || {};
  const fresh = isMarketFresh(s);

  let totalUserPrices = 0;
  Object.keys(s.prices || {}).forEach(function (sid) {
    totalUserPrices += Object.keys((s.prices && s.prices[sid]) || {}).length;
  });

  const summary = {
    appVersion: rel.version || 'unknown',
    appDate: rel.date || '',
    catalogVersion: (DATA.meta && DATA.meta.catalogVersion) || '',
    env: process.env.TARO_ENV || 'unknown',
    platform: sys.platform || 'unknown',
    sdkVersion: sys.sdkVersion || '',
    serverId: server.id,
    serverName: server.name,
    customServers: (s.servers || []).filter(function (sv) { return sv && sv.custom; }).length,
    theme: themeId,
    energyBudget: Number(settings.energyBudget) || 3000,
    critRatePct: Math.round((Number(settings.critRate) || 0) * 100),
    taxRatePct: Number(((Number(settings.taxRate) || 0) * 100).toFixed(1)),
    basis: settings.basis || 'market',
    realizableMode: settings.realizableMode !== false,
    smartAvoidance: settings.smartAvoidance !== false,
    cloudConfigured: isCloudConfigured(),
    marketFresh: fresh,
    marketUpdatedAt: fresh && s.marketMeta && s.marketMeta.priceUpdatedAt
      ? s.marketMeta.priceUpdatedAt
      : ((DATA.meta && DATA.meta.priceUpdatedAt) || ''),
    userPricesCurrent: stats.user || 0,
    userPricesTotal: totalUserPrices,
    fixedPricesCount: Object.keys(s.fixedPrices || {}).length,
    favoritesCount: Object.keys(s.favorites || {}).length,
    basketCount: Object.keys(s.basket || {}).length,
    stockMatsCount: Object.keys(s.stockMats || {}).length,
    customRecipesCount: (s.recipes || []).filter(function (r) { return r && r.custom; }).length,
    editedRecipesCount: Object.keys(s.recipeEdits || {}).length,
    trendDays: Number(tMeta.days != null ? tMeta.days : tMeta.daysCount) || 0,
    trendSource: tMeta.sourceLabel || tMeta.kind || tMeta.source || 'none'
  };

  const lines = [
    '【精力做什么 · 诊断信息】',
    '版本：' + summary.appVersion + (summary.appDate ? (' (' + summary.appDate + ')') : '') + ' · 目录 ' + summary.catalogVersion,
    '端与环境：' + summary.env + ' / ' + summary.platform + (sys.system ? (' ' + sys.system) : '') + (summary.sdkVersion ? (' · SDK ' + summary.sdkVersion) : ''),
    '区服与外观：' + summary.serverName + ' (' + summary.serverId + ') · 自建服 ' + summary.customServers + ' · 主题 ' + themeMeta.name,
    '计价口径：预算 ' + summary.energyBudget + ' · 暴击 ' + summary.critRatePct + '% · 税率 ' + summary.taxRatePct + '% · ' + (summary.realizableMode ? '实战扣压价' : '账面') + ' · ' + (summary.smartAvoidance ? '智能避坑开' : '智能避坑关') + ' · 成本 ' + summary.basis,
    '行情状态：云端' + (summary.cloudConfigured ? (summary.marketFresh ? '新鲜' : '用包内价') : '未配置') + ' · 更新 ' + (summary.marketUpdatedAt ? fmtTime(Date.parse(summary.marketUpdatedAt)) : '—') + ' · 趋势 ' + summary.trendDays + ' 天(' + summary.trendSource + ')',
    '本地数据：本服手动价 ' + summary.userPricesCurrent + '（全服 ' + summary.userPricesTotal + '）· 固定价 ' + summary.fixedPricesCount + ' · 收藏 ' + summary.favoritesCount + ' · 备料 ' + summary.basketCount + ' · 库存 ' + summary.stockMatsCount + ' · 自定义/改写配方 ' + summary.customRecipesCount + '/' + summary.editedRecipesCount
  ];

  return { text: lines.join('\n'), summary: summary };
}
