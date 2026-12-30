import withTheme from '../../components/withTheme';
import { useMemo, useState } from 'react';
import { View, Text, Image, Input, Picker, Textarea } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import StageHeader from '../../components/StageHeader';
import BasketBar from '../../components/BasketBar';
import Toggle from '../../components/Toggle';
import ShareButton from '../../components/ShareButton';
import { useStore } from '../../store';
import { DATA } from '../../shared/engine';
import { fmtTime } from '../../shared/format';
import { syncRemotePrices } from '../../shared/remotePrices';
import { isCloudConfigured } from '../../shared/cloudConfig';
import { THEME_LIST, applyTheme, getTheme, getThemeMeta } from '../../shared/theme';
import { getIconUri } from '../../shared/icons';
import { vibrate } from '../../shared/haptics';
import { usePageShare, buildPath } from '../../shared/share';
import release from '../../shared/release.json';

const IS_WEAPP = process.env.TARO_ENV === 'weapp';

/* 2x2 画廊顺序对齐参考截图：漫展明昼 / 软萌甜心 / 萌贴晴空 / 暖杏奶桃 */
const GALLERY_ORDER = ['parchment', 'kawaii', 'sticker', 'peach'];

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
  const [backup, setBackup] = useState('');
  const [importText, setImportText] = useState('');
  const [syncing, setSyncing] = useState(false);
  const [showPanel, setShowPanel] = useState(false);

  const theme = getTheme(state);
  const meta = getThemeMeta(theme);
  const hapticsOn = state.settings && state.settings.haptics !== false;
  const refreshIcon = useMemo(function () { return getIconUri('refresh', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);
  const coinIcon = useMemo(function () { return getIconUri('coin', meta.ink, meta.iconStroke); }, [meta.ink, meta.iconStroke]);

  useDidShow(function () {
    try {
      const section = Taro.getStorageSync('settingsSection');
      if (section === 'data') {
        setShowPanel(true);
        Taro.removeStorageSync('settingsSection');
      }
    } catch (e) {}
  });

  const servers = state.servers || [];
  const notes = (release && release.notes) || [];
  const sources = (DATA.meta && DATA.meta.sources) || [];
  const server = servers.find(function (s) { return s.id === state.serverId; }) || servers[0] || { name: '梦江南', region: '' };
  const serverIdx = Math.max(0, servers.findIndex(function (s) { return s.id === state.serverId; }));
  const serverRange = servers.map(function (s) { return s.name + ' · ' + (s.region || '自定义'); });
  const updateText = state.marketMeta ? fmtTime(Date.parse(state.marketMeta.priceUpdatedAt)) : fmtTime(Date.parse(DATA.meta.priceUpdatedAt));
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
    if (state.servers.length <= 1) {
      Taro.showToast({ title: '至少保留一个服务器', icon: 'none' });
      return;
    }
    Taro.showModal({
      title: '移除服务器',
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

  function saveNum(key, value, label) {
    const n = Number(value);
    if (!Number.isFinite(n) || n < 0) {
      Taro.showToast({ title: label + '需为非负数字', icon: 'none' });
      return;
    }
    actions.setSetting(key, key === 'energyBudget' ? Math.round(n) : Math.max(1, Math.round(n)));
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
    const n = Number(value);
    if (!Number.isFinite(n) || n < 0 || n > 100) {
      Taro.showToast({ title: '税率需在 0–100% 之间', icon: 'none' });
      setTax(String(Number(((state.settings.taxRate || 0) * 100).toFixed(1))));
      return;
    }
    actions.setTaxRate(n);
    Taro.showToast({ title: '交易税已保存', icon: 'none' });
  }

  function saveOutMult(value) {
    const n = Number(value);
    if (!Number.isFinite(n) || n < 1 || n > 500) {
      Taro.showToast({ title: '普通产出修正需在 1–500% 之间', icon: 'none' });
      setOutMult(String(Number((((state.settings.outputQtyMultiplier == null ? 1 : state.settings.outputQtyMultiplier) * 100)).toFixed(1))));
      return;
    }
    actions.setSetting('outputQtyMultiplier', Math.max(1, n) / 100);
    Taro.showToast({ title: '普通产出修正已保存', icon: 'none' });
  }

  function saveCrit(value) {
    const n = Number(value);
    if (!Number.isFinite(n) || n < 0 || n > 100) {
      Taro.showToast({ title: '暴击率需在 0–100% 之间', icon: 'none' });
      setCrit(String(Number(((state.settings.critRate || 0) * 100).toFixed(1))));
      return;
    }
    actions.setCritRate(n / 100);
    Taro.showToast({ title: '暴击率已保存', icon: 'none' });
  }

  function copyBackup() {
    const data = actions.exportJSON();
    setBackup(data);
    copyText(data, '备份已复制');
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
                {server.region || '自定义'} · 已核 {userPriceCount} 项 · 税 {Math.round((state.settings.taxRate || 0) * 100)}%
              </Text>
            </View>
          </View>
          <Picker mode='selector' range={serverRange} value={serverIdx}
            onChange={function (e) {
              const next = servers[Number(e.detail.value)];
              if (next) {
                actions.setServer(next.id);
                Taro.showToast({ title: '已切换到 ' + next.name, icon: 'none' });
              }
            }}>
            <View className='v5-btn v5-btn-sm v5-press'>
              <Text className='v5-unskew-lg'>切区服</Text>
            </View>
          </Picker>
        </View>

        <View style={{ display: 'flex', gap: '12rpx', marginTop: '18rpx' }}>
          <View
            className={'v5-chip v5-press' + (Math.round((state.settings.taxRate || 0) * 100) === 5 ? ' on' : '')}
            style={{ flex: 1 }}
            onClick={function () { actions.setTaxRate(5); setTax('5'); vibrate('light', hapticsOn); }}
          >
            <Text className='v5-unskew'>交易行 5% 税</Text>
          </View>
          <View
            className={'v5-chip v5-press' + (Math.round((state.settings.taxRate || 0) * 100) === 0 ? ' on' : '')}
            style={{ flex: 1 }}
            onClick={function () { actions.setTaxRate(0); setTax('0'); vibrate('light', hapticsOn); }}
          >
            <Text className='v5-unskew'>免税 0%</Text>
          </View>
          <View
            className={'v5-chip v5-press' + (state.settings.realizableMode !== false ? ' on' : '')}
            style={{ flex: 1.25 }}
            onClick={function () {
              const next = actions.setRealizableMode(state.settings.realizableMode === false);
              vibrate('light', hapticsOn);
              Taro.showToast({ title: next ? '已开实战扣48h压价' : '已切账面挂牌', icon: 'none' });
            }}
          >
            <Text className='v5-unskew'>{state.settings.realizableMode !== false ? '扣48h压价 ✓' : '账面不扣压价'}</Text>
          </View>
        </View>
        <View style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10rpx', marginTop: '12rpx' }}>
          {[0, 10, 25, 50].map(function (pct) {
            const on = Math.round((Number(state.settings.critRate) || 0) * 100) === pct;
            return (
              <View
                key={pct}
                className={'v5-chip v5-press' + (on ? ' on' : '')}
                style={{ minHeight: '56rpx', padding: '0 6rpx' }}
                onClick={function () {
                  actions.setCritRate(pct / 100);
                  setCrit(String(pct));
                  vibrate('light', hapticsOn);
                  Taro.showToast({ title: '制造暴击已切至 ' + pct + '%', icon: 'none' });
                }}
              >
                <Text className='v5-unskew'>{pct === 10 ? '10% 默认' : pct + '% 暴击'}</Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* 1:1 复刻 2x2 四套精选主题切换画廊 */}
      <View className='v5-sec-h' style={{ marginTop: '8rpx' }}>
        <Text className='v5-sec-t'>主题风格切换（4 套精选）</Text>
        <Text className='v5-sec-s'>实时生效</Text>
      </View>
      <View className='v5-theme-grid'>
        {galleryThemes.map(function (t) {
          const on = t.id === theme;
          const isSkew = t.id === 'parchment';
          const isKawaii = t.id === 'kawaii';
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
                    className={'v5-tg-pill' + (isSkew ? ' v5-tg-pill-skew' : '')}
                    style={{ background: t.previewPill }}
                  />
                  <View className='v5-tg-dots'>
                    {t.swatches.map(function (c, i) {
                      return <View key={i} className='v5-tg-dot' style={{ background: c }} />;
                    })}
                  </View>
                </View>
                <View className='v5-tg-bar' style={{ border: t.previewBorder }}>
                  <View className='v5-tg-bar-l' />
                  <View className='v5-tg-bar-r' style={{ background: t.previewBar }} />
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

      {/* 分析与工具中心 */}
      <View className='v5-sec-h'>
        <Text className='v5-sec-t'>分析与工具中心</Text>
      </View>
      <View className='v5-card' style={{ padding: '8rpx 22rpx' }}>
        <View className='v5-row' onClick={function () { go('/pages/analysis/index'); }}>
          <View className='v5-candy v5-candy-sm v5-candy-1'><Text className='v5-unskew'>析</Text></View>
          <View className='v5-row-main'>
            <Text className='v5-row-nm'>精力收益分析</Text>
            <Text className='v5-row-ds'>可做/谨慎/不可做 · 组合 · 双制品对比</Text>
          </View>
          <Text style={{ color: 'var(--primary-ink)', fontSize: '30rpx', fontWeight: 900 }}>›</Text>
        </View>
        {IS_WEAPP ? (
          <View className='v5-row' onClick={function () { go('/pages/trends/index'); }}>
            <View className='v5-candy v5-candy-sm v5-candy-2'><Text className='v5-unskew'>势</Text></View>
            <View className='v5-row-main'>
              <Text className='v5-row-nm'>物价走势</Text>
              <Text className='v5-row-ds'>本服历史节点 · 涨跌榜 · 单品曲线</Text>
            </View>
            <Text style={{ color: 'var(--primary-ink)', fontSize: '30rpx', fontWeight: 900 }}>›</Text>
          </View>
        ) : null}
        {IS_WEAPP ? (
          <View className='v5-row' onClick={function () { go('/pages/server-trends/index'); }}>
            <View className='v5-candy v5-candy-sm v5-candy-3'><Text className='v5-unskew'>服</Text></View>
            <View className='v5-row-main'>
              <Text className='v5-row-nm'>17 服趋势</Text>
              <Text className='v5-row-ds'>跨服净广度 · 区服榜 · 跨服涨跌</Text>
            </View>
            <Text style={{ color: 'var(--primary-ink)', fontSize: '30rpx', fontWeight: 900 }}>›</Text>
          </View>
        ) : null}
        <View className='v5-row' onClick={function () { go('/pages/breakthrough/index'); }}>
          <View className='v5-candy v5-candy-sm v5-candy-4'><Text className='v5-unskew'>破</Text></View>
          <View className='v5-row-main'>
            <Text className='v5-row-nm'>突破升级 1→50</Text>
            <Text className='v5-row-ds'>8 技艺 · 30/35/40/45 晋秩 · 三种策略</Text>
          </View>
          <Text style={{ color: 'var(--primary-ink)', fontSize: '30rpx', fontWeight: 900 }}>›</Text>
        </View>
        {IS_WEAPP ? (
          <View className='v5-row' onClick={function () { go('/market/pages/directory/index'); }}>
            <View className='v5-candy v5-candy-sm v5-candy-5'><Text className='v5-unskew'>阁</Text></View>
            <View className='v5-row-main'>
              <Text className='v5-row-nm'>行情目录</Text>
              <Text className='v5-row-ds'>家园 / 强化 / 消耗品分包查价</Text>
            </View>
            <Text style={{ color: 'var(--primary-ink)', fontSize: '30rpx', fontWeight: 900 }}>›</Text>
          </View>
        ) : null}
        <View className='v5-row' onClick={function () { setShowPanel(!showPanel); }}>
          <View className='v5-candy v5-candy-sm v5-candy-1'><Text className='v5-unskew'>设</Text></View>
          <View className='v5-row-main'>
            <Text className='v5-row-nm'>高级设置、区服管理与备份</Text>
            <Text className='v5-row-ds'>{state.settings.energyBudget} 精力 · 税 {Math.round((state.settings.taxRate || 0) * 100)}% · JSON 导入导出</Text>
          </View>
          <Text style={{ color: 'var(--primary-ink)', fontSize: '28rpx', fontWeight: 900 }}>{showPanel ? '⌃' : '›'}</Text>
        </View>
        <ShareButton className='v5-row v5-press' style={{ background: 'transparent', border: 0, width: '100%', textAlign: 'left', padding: '18rpx 0' }}>
          <View className='v5-candy v5-candy-sm v5-candy-2'><Text className='v5-unskew'>享</Text></View>
          <View className='v5-row-main'>
            <Text className='v5-row-nm'>推荐给亲友</Text>
            <Text className='v5-row-ds'>一键转发小程序给好友或亲友群聊</Text>
          </View>
          <Text style={{ color: 'var(--primary-ink)', fontSize: '30rpx', fontWeight: 900 }}>›</Text>
        </ShareButton>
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
              <Input className='input' type='number' value={budget} onInput={function (e) { setBudget(e.detail.value); }}
                onBlur={function () { saveNum('energyBudget', budget, '精力预算'); }} />
            </View>
            <View className='form-field'>
              <Text className='form-label'>交易税率（%）</Text>
              <Input className='input' type='digit' value={tax} onInput={function (e) { setTax(e.detail.value); }}
                onBlur={function () { saveTax(tax); }} />
            </View>
            <View className='form-grid'>
              <View className='form-field'>
                <Text className='form-label'>普通产出修正（%）</Text>
                <Input className='input' type='digit' value={outMult} onInput={function (e) { setOutMult(e.detail.value); }}
                  onBlur={function () { saveOutMult(outMult); }} />
              </View>
              <View className='form-field'>
                <Text className='form-label'>暴击额外产出率（%）</Text>
                <Input className='input' type='digit' value={crit} onInput={function (e) { setCrit(e.detail.value); }}
                  onBlur={function () { saveCrit(crit); }} />
              </View>
            </View>
            <View className='form-grid'>
              <View className='form-field'>
                <Text className='form-label'>新采集默认精力</Text>
                <Input className='input' type='number' value={gatherEnergy} onInput={function (e) { setGatherEnergy(e.detail.value); }}
                  onBlur={function () { saveNum('gatherEnergy', gatherEnergy, '采集精力'); }} />
              </View>
              <View className='form-field'>
                <Text className='form-label'>新制造默认精力</Text>
                <Input className='input' type='number' value={craftEnergy} onInput={function (e) { setCraftEnergy(e.detail.value); }}
                  onBlur={function () { saveNum('craftEnergy', craftEnergy, '制造精力'); }} />
              </View>
            </View>
            <View className='form-field'>
              <Text className='form-label'>默认成本口径</Text>
              <Picker mode='selector' range={['市场价', '取最低（仅成本）']} value={state.settings.basis === 'min' ? 1 : 0}
                onChange={function (e) { actions.setSetting('basis', Number(e.detail.value) === 1 ? 'min' : 'market'); }}>
                <View className='picker'><Text>{state.settings.basis === 'min' ? '取最低（仅成本）' : '市场价'}</Text><Text className='arrow'>▾</Text></View>
              </Picker>
            </View>
          </View>

          <View className='v5-card'>
            <Text className='v5-title-md' style={{ marginBottom: '10rpx' }}>服务器管理</Text>
            {servers.map(function (s) {
              return (
                <View className='server-row' key={s.id}>
                  <View className='flex1'>
                    <Text className='nm'>{s.name}</Text>
                    <Text className='rg'>{s.region}</Text>
                    {s.id === state.serverId ? <Text className='tag-current'>当前</Text> : null}
                  </View>
                  <View className='ops'>
                    {s.id === state.serverId ? null : (
                      <View className='v5-btn v5-btn-soft v5-btn-sm' style={{ marginRight: '10rpx' }} onClick={function () { actions.setServer(s.id); }}>
                        <Text className='v5-unskew-lg'>切换</Text>
                      </View>
                    )}
                    <View className='v5-btn v5-btn-danger v5-btn-sm' onClick={function () { removeServer(s); }}>
                      <Text className='v5-unskew-lg'>移除</Text>
                    </View>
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
              <View className='v5-btn v5-btn-sm ml' onClick={addServer}><Text className='v5-unskew-lg'>新增</Text></View>
            </View>
          </View>

          <View className='v5-card' id='data-section'>
            <Text className='v5-title-md'>数据与备份</Text>
            <Text className='v2-tiny' style={{ marginBottom: '12rpx' }}>{isCloudConfigured() ? '本地存储 · 可选云端行情' : '本地存储 · 不联网'}</Text>
            <View className='v2-kv'><Text className='k'>数据版本</Text><Text className='v'>{DATA.meta && DATA.meta.catalogVersion}</Text></View>
            <View className='v2-kv'><Text className='k'>物品 / 配方</Text><Text className='v'>{(state.items || []).length} / {(state.recipes || []).length}</Text></View>
            <View className='v2-kv'><Text className='k'>云端行情</Text><Text className='v'>{!isCloudConfigured() ? '未配置' : state.marketMeta ? updateText : '未同步'}</Text></View>
            <View className='v5-chip-row' style={{ marginTop: '16rpx' }}>
              {isCloudConfigured() ? <View className='v5-chip' onClick={syncCloud}><Text className='v5-unskew'>{syncing ? '同步中' : '同步行情'}</Text></View> : null}
              <View className='v5-chip' onClick={copyBackup}><Text className='v5-unskew'>复制备份</Text></View>
              <View className='v5-chip' onClick={resetPrices}><Text className='v5-unskew'>清空本服价</Text></View>
              <View className='v5-chip' onClick={resetCatalog}><Text className='v5-unskew'>恢复示例</Text></View>
              <View className='v5-chip danger' onClick={resetAll}><Text className='v5-unskew'>重置全部</Text></View>
            </View>
            {backup ? (
              <View className='mt'>
                <Text className='v2-tiny' style={{ marginBottom: '8rpx' }}>备份已生成（{backup.length} 字符），如剪贴板不可用可长按复制。</Text>
                <Textarea className='textarea' value={backup} maxlength={300000} onInput={function () {}} />
              </View>
            ) : null}
            <View className='divider' />
            <View className='form-field'>
              <Text className='form-label'>导入备份（粘贴 JSON）</Text>
              <Textarea className='textarea' value={importText} placeholder='粘贴从 Web 版或小程序导出的备份 JSON'
                placeholderStyle={'color:' + meta.muted} maxlength={300000} onInput={function (e) { setImportText(e.detail.value); }} />
            </View>
            <View style={{ display: 'flex', gap: '12rpx' }}>
              <View className='v5-btn v5-btn-sm' onClick={importBackup}><Text className='v5-unskew-lg'>覆盖并导入</Text></View>
              <View className='v5-btn v5-btn-soft v5-btn-sm' onClick={function () { setImportText(''); }}><Text className='v5-unskew-lg'>清空</Text></View>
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
                  <View className='v5-btn v5-btn-soft v5-btn-sm' onClick={function () { copyText(s.url, '链接已复制'); }}>
                    <Text className='v5-unskew-lg'>复制</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      ) : null}

      <View className='data-note'>价格与配置仅存本机 · 当前主题：{meta.name}</View>
      <BasketBar />
    </View>
  );
}

export default withTheme(Settings);
