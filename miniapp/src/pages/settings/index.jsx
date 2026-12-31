import withTheme from '../../components/withTheme';
import { useEffect, useMemo, useState } from 'react';
import { View, Text, Image, Input, Picker, Textarea, Button } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import StageHeader from '../../components/StageHeader';
import BasketBar from '../../components/BasketBar';
import Sheet from '../../components/Sheet';
import Toggle from '../../components/Toggle';
import ShareButton from '../../components/ShareButton';
import { useStore, isOfficialServerId } from '../../store';
import { DATA, isMarketFresh } from '../../shared/engine';
import { fmtTime } from '../../shared/format';
import { syncRemotePrices } from '../../shared/remotePrices';
import { isCloudConfigured } from '../../shared/cloudConfig';
import { THEME_LIST, applyTheme, getTheme, getThemeMeta } from '../../shared/theme';
import { getIconUri } from '../../shared/icons';
import { vibrate } from '../../shared/haptics';
import { usePageShare, buildPath } from '../../shared/share';
import { buildDiagnosticReport } from '../../shared/diagnostics';
import release from '../../shared/release.json';

const IS_WEAPP = process.env.TARO_ENV === 'weapp';

/* 3x2 六主题画廊顺序：保留原有 4 套于前两行，第三行并列展示「千里青绿」与「玄墨鎏金」 */
const GALLERY_ORDER = ['parchment', 'kawaii', 'sticker', 'peach', 'jade', 'ink'];

function Settings() {
  const [state, actions] = useStore();
  const [newName, setNewName] = useState('');
  const [newRegion, setNewRegion] = useState('');
  const [budget, setBudget] = useState(String(state.settings.energyBudget));
  const [gatherEnergy, setGatherEnergy] = useState(String(state.settings.gatherEnergy));
  const [craftEnergy, setCraftEnergy] = useState(String(state.settings.craftEnergy));
  const [tax, setTax] = useState(String(Number(((state.settings.taxRate || 0) * 100).toFixed(1))));
  const [outMult, setOutMult] = useState(String(Number((((state.settings.outputQtyMultiplier == null ? 1 : state.settings.outputQtyMultiplier) * 100)).toFixed(1))));
  const [crit, setCrit] = useState(String(Number(((state.settings.critRate || 0) * 100).toFixed(1))));
  const [focusedField, setFocusedField] = useState('');
  const [backup, setBackup] = useState('');
  const [importText, setImportText] = useState('');
  const [syncing, setSyncing] = useState(false);
  const [showPanel, setShowPanel] = useState(false);
  const [showThemeSheet, setShowThemeSheet] = useState(false);

  const theme = getTheme(state);
  const meta = getThemeMeta(theme);
  const hapticsOn = state.settings && state.settings.haptics !== false;
  const refreshIcon = useMemo(function () { return getIconUri('refresh', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);
  const coinIcon = useMemo(function () { return getIconUri('coin', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);
  const paletteIcon = useMemo(function () { return getIconUri('palette', meta.primaryInk, meta.iconStroke); }, [meta.primaryInk, meta.iconStroke]);
  const chevRIcon = useMemo(function () { return getIconUri('chevR', meta.muted, meta.iconStroke); }, [meta.muted, meta.iconStroke]);
  const slidersIcon = useMemo(function () { return getIconUri('sliders', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);
  const sparkleIcon = useMemo(function () { return getIconUri('sparkle', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);
  const trendIcon = useMemo(function () { return getIconUri('trend', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);
  const serverIcon = useMemo(function () { return getIconUri('tabPrice', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);
  const fireIcon = useMemo(function () { return getIconUri('fire', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);
  const searchIcon = useMemo(function () { return getIconUri('search', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);
  const shareIcon = useMemo(function () { return getIconUri('share', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);

  useDidShow(function () {
    try {
      const section = Taro.getStorageSync('settingsSection');
      if (section === 'data') {
        setShowPanel(true);
        Taro.removeStorageSync('settingsSection');
      }
    } catch (e) {}
  });

  useEffect(function () {
    if (focusedField !== 'budget') setBudget(String(state.settings.energyBudget));
    if (focusedField !== 'gatherEnergy') setGatherEnergy(String(state.settings.gatherEnergy));
    if (focusedField !== 'craftEnergy') setCraftEnergy(String(state.settings.craftEnergy));
    if (focusedField !== 'tax') setTax(String(Number(((state.settings.taxRate || 0) * 100).toFixed(1))));
    if (focusedField !== 'outMult') setOutMult(String(Number((((state.settings.outputQtyMultiplier == null ? 1 : state.settings.outputQtyMultiplier) * 100)).toFixed(1))));
    if (focusedField !== 'crit') setCrit(String(Number(((state.settings.critRate || 0) * 100).toFixed(1))));
  }, [
    focusedField,
    state.settings.energyBudget,
    state.settings.gatherEnergy,
    state.settings.craftEnergy,
    state.settings.taxRate,
    state.settings.outputQtyMultiplier,
    state.settings.critRate
  ]);

  const servers = state.servers || [];
  const notes = (release && release.notes) || [];
  const sources = (DATA.meta && DATA.meta.sources) || [];
  const server = servers.find(function (s) { return s.id === state.serverId; }) || servers[0] || { name: '梦江南', region: '' };
  const marketFresh = isMarketFresh(state);
  const updateText = marketFresh && state.marketMeta
    ? fmtTime(Date.parse(state.marketMeta.priceUpdatedAt))
    : fmtTime(Date.parse(DATA.meta.priceUpdatedAt));
  const userPriceCount = Object.keys((state.prices && state.prices[state.serverId]) || {}).length;

  const galleryThemes = useMemo(function () {
    return GALLERY_ORDER.map(function (id) {
      return THEME_LIST.find(function (t) { return t.id === id; });
    }).filter(Boolean);
  }, []);

  function changeTheme(value) {
    vibrate('light', hapticsOn);
    const next = actions.setTheme(value);
    applyTheme(next, true);
    const nextMeta = getThemeMeta(next);
    Taro.showToast({ title: '已切换至「' + nextMeta.name + '」', icon: 'none' });
  }

  function copyText(text, okText) {
    try {
      const res = Taro.setClipboardData({ data: text });
      if (res && res.then) {
        res.then(function () { Taro.showToast({ title: okText || '已复制', icon: 'none' }); })
          .catch(function () { Taro.showToast({ title: '剪贴板不可用', icon: 'none' }); });
      } else {
        Taro.showToast({ title: okText || '已复制', icon: 'none' });
      }
    } catch (e) {
      Taro.showToast({ title: '剪贴板不可用', icon: 'none' });
    }
  }

  function addServer() {
    const id = actions.addServer(newName, newRegion);
    if (!id) {
      Taro.showToast({ title: newName.trim() ? '服务器名称重复' : '请输入服务器名称', icon: 'none' });
      return;
    }
    actions.setServer(id);
    setNewName('');
    setNewRegion('');
    Taro.showToast({ title: '已新增并切换', icon: 'none' });
  }

  function removeServer(s) {
    if (isOfficialServerId(s.id)) {
      Taro.showToast({ title: '官方区服不可移除', icon: 'none' });
      return;
    }
    if (state.servers.length <= 1) {
      Taro.showToast({ title: '至少保留一个服务器', icon: 'none' });
      return;
    }
    Taro.showModal({
      title: '移除自定义服务器',
      content: '将删除「' + s.name + '」的全部已填价格，配方库不变。',
      confirmColor: meta.dangerInk,
      success: function (res) {
        if (res.confirm) {
          actions.removeServer(s.id);
          Taro.showToast({ title: '已移除', icon: 'none' });
        }
      }
    });
  }

  const missingOfficialCount = (DATA.servers || []).filter(function (ds) {
    return ds && ds.id && !servers.some(function (s) { return s.id === ds.id; });
  }).length;

  function saveNum(key, value, label) {
    setFocusedField('');
    const n = Number(value);
    if (!Number.isFinite(n) || n < 0) {
      Taro.showToast({ title: label + '需为非负数字', icon: 'none' });
      return;
    }
    const next = key === 'energyBudget' ? Math.round(n) : Math.max(1, Math.round(n));
    if (Number(state.settings[key]) === next) return;
    actions.setSetting(key, next);
    Taro.showToast({ title: label + '已保存', icon: 'none' });
  }

  async function syncCloud() {
    if (syncing) return;
    if (!isCloudConfigured()) {
      Taro.showToast({ title: '未配置云环境', icon: 'none' });
      return;
    }
    setSyncing(true);
    Taro.showLoading({ title: '同步行情...' });
    const res = await syncRemotePrices(actions, true, state);
    Taro.hideLoading();
    setSyncing(false);
    if (res.ok && res.stale) Taro.showToast({ title: '云端较旧，已用包内价', icon: 'none' });
    else if (res.ok) Taro.showToast({ title: '行情已更新', icon: 'none' });
    else Taro.showToast({ title: res.error || '同步失败', icon: 'none' });
  }

  function saveTax(value) {
    setFocusedField('');
    const n = Number(value);
    if (!Number.isFinite(n) || n < 0 || n > 100) {
      Taro.showToast({ title: '税率需在 0–100% 之间', icon: 'none' });
      setTax(String(Number(((state.settings.taxRate || 0) * 100).toFixed(1))));
      return;
    }
    const nextRate = Math.round(n * 100) / 10000;
    if (Math.abs((Number(state.settings.taxRate) || 0) - nextRate) < 1e-6) return;
    actions.setTaxRate(n);
    Taro.showToast({ title: '交易税已保存', icon: 'none' });
  }

  function saveOutMult(value) {
    setFocusedField('');
    const n = Number(value);
    if (!Number.isFinite(n) || n < 1 || n > 500) {
      Taro.showToast({ title: '普通产出修正需在 1–500% 之间', icon: 'none' });
      setOutMult(String(Number((((state.settings.outputQtyMultiplier == null ? 1 : state.settings.outputQtyMultiplier) * 100)).toFixed(1))));
      return;
    }
    const nextMult = Math.max(1, n) / 100;
    if (Math.abs((Number(state.settings.outputQtyMultiplier == null ? 1 : state.settings.outputQtyMultiplier)) - nextMult) < 1e-6) return;
    actions.setSetting('outputQtyMultiplier', nextMult);
    Taro.showToast({ title: '普通产出修正已保存', icon: 'none' });
  }

  function saveCrit(value) {
    setFocusedField('');
    const n = Number(value);
    if (!Number.isFinite(n) || n < 0 || n > 100) {
      Taro.showToast({ title: '暴击率需在 0–100% 之间', icon: 'none' });
      setCrit(String(Number(((state.settings.critRate || 0) * 100).toFixed(1))));
      return;
    }
    const nextCrit = Math.round((n / 100) * 1000) / 1000;
    if (Math.abs((Number(state.settings.critRate) || 0) - nextCrit) < 1e-6) return;
    actions.setCritRate(n / 100);
    Taro.showToast({ title: '暴击率已保存', icon: 'none' });
  }

  function copyBackup() {
    const data = actions.exportJSON();
    setBackup(data);
    copyText(data, '备份已复制');
  }

  function copyDiagnostics() {
    vibrate('light', hapticsOn);
    const report = buildDiagnosticReport(state);
    copyText(report.text, '诊断信息已复制，反馈时可直接粘贴');
  }

  function importBackup() {
    if (!importText.trim()) {
      Taro.showToast({ title: '请粘贴备份 JSON', icon: 'none' });
      return;
    }
    try {
      actions.importJSON(importText);
      Taro.showToast({ title: '备份已导入', icon: 'none' });
      setImportText('');
    } catch (e) {
      Taro.showToast({ title: e.message || '导入失败', icon: 'none' });
    }
  }

  function resetPrices() {
    Taro.showModal({
      title: '清空本服价格',
      content: '将删除当前服务器所有手动校准价格，恢复包内报价/示例价。',
      confirmColor: meta.dangerInk,
      success: function (res) {
        if (res.confirm) {
          actions.clearServerPrices(state.serverId);
          Taro.showToast({ title: '已清空本服价格', icon: 'none' });
        }
      }
    });
  }

  function resetCatalog() {
    Taro.showModal({
      title: '恢复示例配方库',
      content: '将移除自定义配方/物品，并恢复当前版本示例。价格记录保留。',
      confirmColor: meta.dangerInk,
      success: function (res) {
        if (res.confirm) {
          actions.resetCatalog();
          Taro.showToast({ title: '已恢复示例配方', icon: 'none' });
        }
      }
    });
  }

  function resetAll() {
    Taro.showModal({
      title: '重置全部数据',
      content: '将清除本机全部配方、价格、服务器与设置。此操作不可撤销。',
      confirmColor: meta.dangerInk,
      success: function (res) {
        if (res.confirm) {
          actions.resetAll();
          Taro.showToast({ title: '已重置全部数据', icon: 'none' });
        }
      }
    });
  }

  function go(url) { Taro.navigateTo({ url: url }); }

  usePageShare(function () {
    return {
      title: '【' + server.name + '】精力做什么 · 剑网3 苍生铸世生活技艺与五行石收益计算器',
      path: buildPath('/pages/overview/index', { server: state.serverId })
    };
  });

  return (
    <View className='v5-page'>
      <StageHeader
        right={
          <View className='v5-nav-icon v5-press' onClick={syncCloud}>
            <View className='v5-unskew'>
              <Image className='v5-ico' src={refreshIcon} mode='aspectFit' />
            </View>
          </View>
        }
      />

      {/* 当前区服与口径焦点卡 */}
      <View className='v5-card-featured'>
        <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16rpx' }}>
          <View style={{ display: 'flex', alignItems: 'center', gap: '16rpx', flex: 1, minWidth: 0 }}>
            <View className='v5-candy v5-candy-1'>
              <View className='v5-unskew'>
                <Image className='v5-ico' src={coinIcon} mode='aspectFit' />
              </View>
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text className='v5-title-lg'>{server.name}</Text>
              <Text className='v5-sub v5-num'>
                {server.region || '自定义'} · 已核 {userPriceCount} 项 · {Math.round((Number(state.settings.critRate) || 0) * 100)}%暴击 · {state.settings.realizableMode !== false ? '实战' : '账面'}
              </Text>
            </View>
          </View>
          <View
            className='v5-btn v5-btn-sm v5-btn-soft v5-press'
            onClick={function () { vibrate('light', hapticsOn); setShowPanel(!showPanel); }}
          >
            <Text className='v5-unskew-lg'>{showPanel ? '收起设置' : '口径与区服'}</Text>
          </View>
        </View>
      </View>

      {/* 偏好与外观（1:1 对齐《一枝风袖》：收起为单行入口，点击弹出外观风格抽屉） */}
      <View className='v5-sec-h' style={{ marginTop: '8rpx' }}>
        <Text className='v5-sec-t'>外观与偏好</Text>
      </View>
      <View className='v5-card' style={{ padding: '8rpx 22rpx' }}>
        <View
          className='v5-row v5-press'
          onClick={function () {
            vibrate('light', hapticsOn);
            setShowThemeSheet(true);
          }}
        >
          <View className='v5-candy v5-candy-sm v5-candy-2'>
            <View className='v5-unskew'>
              <Image className='v5-ico' src={paletteIcon} mode='aspectFit' />
            </View>
          </View>
          <View className='v5-row-main'>
            <Text className='v5-row-nm'>外观风格</Text>
            <Text className='v5-row-ds'>{meta.name} · {meta.badge}</Text>
          </View>
          <View className='v5-theme-entry-right'>
            <View className='v5-theme-swatches-inline'>
              {(meta.swatches || []).map(function (hex, i) {
                return <View key={i} className='v5-tg-dot' style={{ background: hex }} />;
              })}
            </View>
            <Image className='v5-ico-sm' src={chevRIcon} mode='aspectFit' />
          </View>
        </View>
        <View className='v5-row v5-press' onClick={function () { go('/pages/guide/index?replay=1'); }}>
          <View className='v5-candy v5-candy-sm v5-candy-4'>
            <View className='v5-unskew'>
              <Image className='v5-ico' src={sparkleIcon} mode='aspectFit' />
            </View>
          </View>
          <View className='v5-row-main'>
            <Text className='v5-row-nm'>启动封面与引导</Text>
            <Text className='v5-row-ds'>老用户冷启动自动跳过 · 点此随时重温</Text>
          </View>
          <Image className='v5-ico-sm' src={chevRIcon} mode='aspectFit' />
        </View>
        <View className='v5-row v5-press' onClick={function () { setShowPanel(!showPanel); }}>
          <View className='v5-candy v5-candy-sm v5-candy-1'>
            <View className='v5-unskew'>
              <Image className='v5-ico' src={slidersIcon} mode='aspectFit' />
            </View>
          </View>
          <View className='v5-row-main'>
            <Text className='v5-row-nm'>高级设置、区服管理与备份</Text>
            <Text className='v5-row-ds'>{state.settings.energyBudget} 精力 · 税 {Math.round((state.settings.taxRate || 0) * 100)}% · JSON 导入导出</Text>
          </View>
          <Text style={{ color: 'var(--primary-ink)', fontSize: '28rpx', fontWeight: 900 }}>{showPanel ? '⌃' : '›'}</Text>
        </View>
      </View>

      {/* 分析与工具中心 */}
      <View className='v5-sec-h'>
        <Text className='v5-sec-t'>分析与工具中心</Text>
      </View>
      <View className='v5-card' style={{ padding: '8rpx 22rpx' }}>
        <View className='v5-row v5-press' onClick={function () { go('/analytics/pages/analysis/index'); }}>
          <View className='v5-candy v5-candy-sm v5-candy-1'>
            <View className='v5-unskew'>
              <Image className='v5-ico' src={sparkleIcon} mode='aspectFit' />
            </View>
          </View>
          <View className='v5-row-main'>
            <Text className='v5-row-nm'>精力收益分析</Text>
            <Text className='v5-row-ds'>象限分布 · 双配方同口径对比</Text>
          </View>
          <Text style={{ color: 'var(--primary-ink)', fontSize: '30rpx', fontWeight: 900 }}>›</Text>
        </View>
        {IS_WEAPP ? (
          <View className='v5-row v5-press' onClick={function () { go('/analytics/pages/trends/index'); }}>
            <View className='v5-candy v5-candy-sm v5-candy-2'>
              <View className='v5-unskew'>
                <Image className='v5-ico' src={trendIcon} mode='aspectFit' />
              </View>
            </View>
            <View className='v5-row-main'>
              <Text className='v5-row-nm'>物价走势</Text>
              <Text className='v5-row-ds'>历史曲线 · 区间涨跌榜</Text>
            </View>
            <Text style={{ color: 'var(--primary-ink)', fontSize: '30rpx', fontWeight: 900 }}>›</Text>
          </View>
        ) : null}
        {IS_WEAPP ? (
          <View className='v5-row v5-press' onClick={function () { go('/analytics/pages/server-trends/index'); }}>
            <View className='v5-candy v5-candy-sm v5-candy-3'>
              <View className='v5-unskew'>
                <Image className='v5-ico' src={serverIcon} mode='aspectFit' />
              </View>
            </View>
            <View className='v5-row-main'>
              <Text className='v5-row-nm'>17 服趋势</Text>
              <Text className='v5-row-ds'>跨服热力图 · 单品比价</Text>
            </View>
            <Text style={{ color: 'var(--primary-ink)', fontSize: '30rpx', fontWeight: 900 }}>›</Text>
          </View>
        ) : null}
        <View className='v5-row v5-press' onClick={function () { go('/analytics/pages/breakthrough/index'); }}>
          <View className='v5-candy v5-candy-sm v5-candy-4'>
            <View className='v5-unskew'>
              <Image className='v5-ico' src={fireIcon} mode='aspectFit' />
            </View>
          </View>
          <View className='v5-row-main'>
            <Text className='v5-row-nm'>突破升级 1→50</Text>
            <Text className='v5-row-ds'>晋秩材料 · 三种冲级路线</Text>
          </View>
          <Text style={{ color: 'var(--primary-ink)', fontSize: '30rpx', fontWeight: 900 }}>›</Text>
        </View>
        {IS_WEAPP ? (
          <View className='v5-row v5-press' onClick={function () { go('/market/pages/directory/index'); }}>
            <View className='v5-candy v5-candy-sm v5-candy-5'>
              <View className='v5-unskew'>
                <Image className='v5-ico' src={searchIcon} mode='aspectFit' />
              </View>
            </View>
            <View className='v5-row-main'>
              <Text className='v5-row-nm'>行情目录</Text>
              <Text className='v5-row-ds'>家园 / 强化 / 消耗品查价</Text>
            </View>
            <Text style={{ color: 'var(--primary-ink)', fontSize: '30rpx', fontWeight: 900 }}>›</Text>
          </View>
        ) : null}
        <ShareButton className='v5-row v5-press'>
          <View className='v5-candy v5-candy-sm v5-candy-2'>
            <View className='v5-unskew'>
              <Image className='v5-ico' src={shareIcon} mode='aspectFit' />
            </View>
          </View>
          <View className='v5-row-main'>
            <Text className='v5-row-nm'>推荐给亲友</Text>
            <Text className='v5-row-ds'>转发小程序给好友或群聊</Text>
          </View>
          <Text style={{ color: 'var(--primary-ink)', fontSize: '30rpx', fontWeight: 900 }}>›</Text>
        </ShareButton>
      </View>

      {/* 诊断与问题反馈 */}
      <View className='v5-sec-h'>
        <Text className='v5-sec-t'>诊断与问题反馈</Text>
      </View>
      <View className='v5-card' style={{ padding: '8rpx 22rpx' }}>
        <View className='v5-row v5-press' onClick={copyDiagnostics}>
          <View className='v5-candy v5-candy-sm v5-candy-3'>
            <View className='v5-unskew'>
              <Image className='v5-ico' src={slidersIcon} mode='aspectFit' />
            </View>
          </View>
          <View className='v5-row-main'>
            <Text className='v5-row-nm'>复制诊断信息</Text>
            <Text className='v5-row-ds'>一键导出版本、区服、口径与缓存状态（不含隐私）</Text>
          </View>
          <Text style={{ color: 'var(--primary-ink)', fontSize: '26rpx', fontWeight: 900 }}>复制</Text>
        </View>
        {IS_WEAPP ? (
          <Button openType='feedback' className='v5-row v5-press v5-feedback-btn'>
            <View className='v5-candy v5-candy-sm v5-candy-5'>
              <View className='v5-unskew'>
                <Image className='v5-ico' src={sparkleIcon} mode='aspectFit' />
              </View>
            </View>
            <View className='v5-row-main' style={{ textAlign: 'left' }}>
              <Text className='v5-row-nm'>意见与异常反馈</Text>
              <Text className='v5-row-ds'>直连微信官方反馈通道，可粘贴诊断信息快速定位</Text>
            </View>
            <Text style={{ color: 'var(--primary-ink)', fontSize: '30rpx', fontWeight: 900 }}>›</Text>
          </Button>
        ) : null}
      </View>

      {showPanel ? (
        <View style={{ marginTop: '16rpx' }}>
          <View className='v5-card'>
            <Text className='v5-title-md' style={{ marginBottom: '12rpx' }}>触感与口径</Text>
            <Toggle label='按键触感短震动' value={hapticsOn} onChange={function (v) { actions.setHaptics(v); }} />
            <View style={{ marginTop: '10rpx' }}>
              <Toggle
                label='实战到手计价（扣除 48h 同行压价滑点）'
                value={state.settings.realizableMode !== false}
                onChange={function (v) { actions.setRealizableMode(v); }}
              />
            </View>
            <View style={{ marginTop: '10rpx' }}>
              <Toggle
                label='技艺对比智能避坑（剔除当档倒贴品）'
                value={state.settings.smartAvoidance !== false}
                onChange={function (v) { actions.setSmartAvoidance(v); }}
              />
            </View>
            <View className='form-field' style={{ marginTop: '14rpx' }}>
              <Text className='form-label'>精力预算（模拟用）</Text>
              <Input className='input' type='number' value={budget}
                onFocus={function () { setFocusedField('budget'); }}
                onInput={function (e) { setBudget(e.detail.value); }}
                onBlur={function (e) { saveNum('energyBudget', e.detail && e.detail.value != null ? e.detail.value : budget, '精力预算'); }} />
            </View>
            <View className='form-field'>
              <Text className='form-label'>交易税率（%）</Text>
              <Input className='input' type='digit' value={tax}
                onFocus={function () { setFocusedField('tax'); }}
                onInput={function (e) { setTax(e.detail.value); }}
                onBlur={function (e) { saveTax(e.detail && e.detail.value != null ? e.detail.value : tax); }} />
            </View>
            <View className='form-grid'>
              <View className='form-field'>
                <Text className='form-label'>普通产出修正（%）</Text>
                <Input className='input' type='digit' value={outMult}
                  onFocus={function () { setFocusedField('outMult'); }}
                  onInput={function (e) { setOutMult(e.detail.value); }}
                  onBlur={function (e) { saveOutMult(e.detail && e.detail.value != null ? e.detail.value : outMult); }} />
              </View>
              <View className='form-field'>
                <Text className='form-label'>暴击额外产出率（%）</Text>
                <Input className='input' type='digit' value={crit}
                  onFocus={function () { setFocusedField('crit'); }}
                  onInput={function (e) { setCrit(e.detail.value); }}
                  onBlur={function (e) { saveCrit(e.detail && e.detail.value != null ? e.detail.value : crit); }} />
              </View>
            </View>
            <View className='form-grid'>
              <View className='form-field'>
                <Text className='form-label'>新采集默认精力</Text>
                <Input className='input' type='number' value={gatherEnergy}
                  onFocus={function () { setFocusedField('gatherEnergy'); }}
                  onInput={function (e) { setGatherEnergy(e.detail.value); }}
                  onBlur={function (e) { saveNum('gatherEnergy', e.detail && e.detail.value != null ? e.detail.value : gatherEnergy, '采集精力'); }} />
              </View>
              <View className='form-field'>
                <Text className='form-label'>新制造默认精力</Text>
                <Input className='input' type='number' value={craftEnergy}
                  onFocus={function () { setFocusedField('craftEnergy'); }}
                  onInput={function (e) { setCraftEnergy(e.detail.value); }}
                  onBlur={function (e) { saveNum('craftEnergy', e.detail && e.detail.value != null ? e.detail.value : craftEnergy, '制造精力'); }} />
              </View>
            </View>
            <View className='form-field'>
              <Text className='form-label'>默认成本口径</Text>
              <Picker mode='selector' range={['市场价', '取最低（仅成本）']} value={state.settings.basis === 'min' ? 1 : 0}
                onChange={function (e) { actions.setSetting('basis', Number(e.detail.value) === 1 ? 'min' : 'market'); }}>
                <View className='picker'><Text>{state.settings.basis === 'min' ? '取最低（仅成本）' : '市场价'}</Text><Text className='arrow'>▾</Text></View>
              </Picker>
            </View>
            <Text className='v2-tiny' style={{ display: 'block', marginTop: '10rpx', lineHeight: 1.5 }}>
              默认口径：制造 10% 暴击、扣 5% 交易税、实战模式扣 48h 压价滑点，40 种主城金币商店材料默认按商店固定价核算；采集与五行石不吃制造暴击。
            </Text>
          </View>

          <View className='v5-card'>
            <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10rpx' }}>
              <Text className='v5-title-md'>服务器管理</Text>
              {missingOfficialCount > 0 ? (
                <View
                  className='v5-act-pill v5-press'
                  onClick={function () {
                    const n = actions.restoreOfficialServers();
                    Taro.showToast({ title: n > 0 ? ('已恢复 ' + n + ' 个官方区服') : '官方区服已完整', icon: 'none' });
                  }}
                >
                  <Text className='v5-unskew'>恢复官服 (+{missingOfficialCount})</Text>
                </View>
              ) : null}
            </View>
            {servers.map(function (s) {
              const official = isOfficialServerId(s.id);
              return (
                <View className='server-row' key={s.id}>
                  <View className='flex1'>
                    <Text className='nm'>{s.name}</Text>
                    <Text className='rg'>{s.region}</Text>
                    {s.id === state.serverId ? <Text className='tag-current'>当前</Text> : null}
                  </View>
                  <View className='ops'>
                    {s.id === state.serverId ? null : (
                      <View className='v5-btn v5-btn-soft v5-btn-sm v5-press' style={{ marginRight: official ? '0' : '10rpx' }} onClick={function () { actions.setServer(s.id); }}>
                        <Text className='v5-unskew-lg'>切换</Text>
                      </View>
                    )}
                    {!official ? (
                      <View className='v5-btn v5-btn-danger v5-btn-sm v5-press' onClick={function () { removeServer(s); }}>
                        <Text className='v5-unskew-lg'>移除</Text>
                      </View>
                    ) : null}
                  </View>
                </View>
              );
            })}
            <View className='divider' />
            <View className='form-field'>
              <Text className='form-label'>新增服务器</Text>
              <Input className='input' value={newName} placeholder='服务器名称' placeholderStyle={'color:' + meta.muted}
                onInput={function (e) { setNewName(e.detail.value); }} />
            </View>
            <View className='row'>
              <Input className='input flex1' value={newRegion} placeholder='大区（选填）' placeholderStyle={'color:' + meta.muted}
                onInput={function (e) { setNewRegion(e.detail.value); }} />
              <View className='v5-btn v5-btn-sm v5-press ml' onClick={addServer}><Text className='v5-unskew-lg'>新增</Text></View>
            </View>
          </View>

          <View className='v5-card' id='data-section'>
            <Text className='v5-title-md'>数据与备份</Text>
            <Text className='v2-tiny' style={{ marginBottom: '12rpx' }}>{isCloudConfigured() ? '本地存储 · 可选云端行情' : '本地存储 · 不联网'}</Text>
            <View className='v2-kv'><Text className='k'>数据版本</Text><Text className='v'>{DATA.meta && DATA.meta.catalogVersion}</Text></View>
            <View className='v2-kv'><Text className='k'>物品 / 配方</Text><Text className='v'>{(state.items || []).length} / {(state.recipes || []).length}</Text></View>
            <View className='v2-kv'><Text className='k'>云端行情</Text><Text className='v'>{!isCloudConfigured() ? '未配置' : marketFresh ? updateText : (state.marketMeta ? ('包内较新 · ' + updateText) : '未同步')}</Text></View>
            <View style={{ marginTop: '14rpx' }}>
              <View className='v5-btn v5-btn-soft v5-btn-sm v5-press' onClick={copyBackup}>
                <Text className='v5-unskew-lg'>复制本机备份 JSON</Text>
              </View>
            </View>
            {backup ? (
              <View className='mt'>
                <Text className='v2-tiny' style={{ marginBottom: '8rpx' }}>备份已生成（{backup.length} 字符），如剪贴板不可用可长按复制。</Text>
                <Textarea className='textarea' value={backup} maxlength={-1} onInput={function () {}} />
              </View>
            ) : null}
            <View className='divider' />
            <View className='form-field'>
              <Text className='form-label'>导入备份（粘贴 JSON）</Text>
              <Textarea className='textarea' value={importText} placeholder='粘贴从 Web 版或小程序导出的备份 JSON'
                placeholderStyle={'color:' + meta.muted} maxlength={-1} onInput={function (e) { setImportText(e.detail.value); }} />
            </View>
            <View style={{ display: 'flex', gap: '12rpx' }}>
              <View className='v5-btn v5-btn-sm v5-press' onClick={importBackup}><Text className='v5-unskew-lg'>覆盖并导入</Text></View>
              <View className='v5-btn v5-btn-soft v5-btn-sm v5-press' onClick={function () { setImportText(''); }}><Text className='v5-unskew-lg'>清空</Text></View>
            </View>
            <View className='divider' />
            <Text className='form-label' style={{ display: 'block', marginBottom: '10rpx' }}>数据重置</Text>
            <View className='v5-chip-row'>
              <View className='v5-chip danger v5-press' onClick={resetPrices}><Text className='v5-unskew'>清空本服价</Text></View>
              <View className='v5-chip danger v5-press' onClick={resetCatalog}><Text className='v5-unskew'>恢复示例配方</Text></View>
              <View className='v5-chip danger v5-press' onClick={resetAll}><Text className='v5-unskew'>重置全部数据</Text></View>
            </View>
          </View>

          <View className='v5-card'>
            <Text className='v5-title-md'>更新与数据说明</Text>
            <Text className='v2-tiny' style={{ marginBottom: '10rpx' }}>{release.version} · {release.date} · {release.title}</Text>
            {notes.map(function (note, i) {
              return <Text key={i} className='v2-tiny' style={{ marginTop: '6rpx' }}>· {note}</Text>;
            })}
            <View className='divider' />
            {sources.map(function (s, i) {
              return (
                <View className='server-row' key={i}>
                  <View className='flex1'>
                    <Text className='nm'>{s.label}</Text>
                    <Text className='v2-tiny'>{s.note}</Text>
                  </View>
                  <View className='v5-btn v5-btn-soft v5-btn-sm v5-press' onClick={function () { copyText(s.url, '链接已复制'); }}>
                    <Text className='v5-unskew-lg'>复制</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      ) : null}

      <View className='data-note'>数据 {DATA.meta && DATA.meta.catalogVersion} · 价格与配置仅存本机 · 主题：{meta.name}</View>
      <BasketBar />

      {/* 1:1 复刻《一枝风袖》外观风格底部抽屉 */}
      <Sheet
        open={showThemeSheet}
        title='外观风格'
        onClose={function () { setShowThemeSheet(false); }}
      >
        <View className='v5-theme-grid'>
          {galleryThemes.map(function (t) {
            const on = t.id === theme;
            const isSkew = t.id === 'parchment';
            const isKawaii = t.id === 'kawaii';
            const isSticker = t.id === 'peach' || t.id === 'sticker';
            return (
              <View
                key={t.id}
                className={'v5-tg-card v5-press' + (on ? ' active' : '')}
                onClick={function () { changeTheme(t.id); }}
              >
                <View className='v5-tg-preview' style={{ background: t.previewBg, border: t.previewBorder }}>
                  {isKawaii ? <View className='v5-tg-tape' /> : null}
                  <View className='v5-tg-top'>
                    <View
                      className={'v5-tg-pill' + (isSkew ? ' v5-tg-pill-skew' : isSticker ? ' v5-tg-pill-sticker' : '')}
                      style={{ background: t.previewPill }}
                    />
                    <View className='v5-tg-dots'>
                      {t.swatches.map(function (c, i) {
                        return <View key={i} className='v5-tg-dot' style={{ background: c }} />;
                      })}
                    </View>
                  </View>
                  <View
                    className='v5-tg-bar'
                    style={{ border: t.previewBorder, background: t.previewSurface || '#ffffff' }}
                  >
                    {isSticker ? (
                      <View className='v5-tg-goal-wrap'>
                        <View className='v5-tg-goal'><View className='v5-tg-goal-fill' /></View>
                        <View className='v5-tg-stamp' />
                      </View>
                    ) : (
                      <View className='v5-tg-goal-wrap'>
                        <View className='v5-tg-bar-l' style={{ background: t.previewLine || '#485060' }} />
                        <View
                          className={'v5-tg-bar-r' + (isSkew ? ' v5-tg-bar-r-skew' : '')}
                          style={{ background: t.previewBar }}
                        />
                      </View>
                    )}
                  </View>
                </View>

                <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '14rpx', gap: '6rpx' }}>
                  <Text style={{ fontSize: '27rpx', fontWeight: 900, color: 'var(--ink)' }}>{t.name}</Text>
                  <Text className={'v5-pill ' + (on ? 'pos' : 'info')}>
                    <Text className='v5-unskew'>{on ? '使用中' : t.shortName}</Text>
                  </Text>
                </View>
                <Text className='v2-tiny' style={{ marginTop: '6rpx' }}>{t.tagline}</Text>
              </View>
            );
          })}
        </View>
      </Sheet>
    </View>
  );
}

export default withTheme(Settings);
