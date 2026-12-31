import { memo, useMemo } from 'react';
import { Image, Picker, Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useStore } from '../store';
import { getTheme, getThemeMeta } from '../shared/theme';
import { getIconUri } from '../shared/icons';
import { vibrate } from '../shared/haptics';
import { safeSwitchTab } from '../shared/scene';

let CACHED_METRICS = null;

const IS_WEAPP = process.env.TARO_ENV === 'weapp';

function getNavMetrics() {
  if (CACHED_METRICS) return CACHED_METRICS;
  let top = IS_WEAPP ? 44 : 24;
  let height = 40;
  let rightPad = IS_WEAPP ? 96 : 14;
  let validRect = !IS_WEAPP;
  try {
    const sys = Taro.getSystemInfoSync ? Taro.getSystemInfoSync() : {};
    if (sys && sys.statusBarHeight) top = sys.statusBarHeight;
    if (Taro.getMenuButtonBoundingClientRect) {
      const rect = Taro.getMenuButtonBoundingClientRect();
      if (rect && rect.height > 0 && rect.left > 0) {
        top = rect.top ? Math.max(4, rect.top - 2) : top;
        height = Math.max(36, rect.height + 4);
        if (sys.windowWidth) {
          rightPad = Math.max(14, sys.windowWidth - rect.left + 8);
          validRect = true;
        }
      }
    }
  } catch (e) { /* H5 或低版本回退默认值 */ }
  const res = { top: top, height: height, rightPad: rightPad };
  if (validRect) CACHED_METRICS = res;
  return res;
}

/**
 * V5 浅色主题顶部导航栏：
 * - 自动避让微信右上角系统胶囊
 * - 一级页展示区服选择胶囊 + 线性矢量动作图标；二级页展示返回箭头 + 标题
 */
function StageHeader(props) {
  const [state, actions] = useStore();
  const metrics = getNavMetrics();
  const theme = getTheme(state);
  const meta = getThemeMeta(theme);
  const servers = state.servers || [];
  const idx = Math.max(0, servers.findIndex(function (s) { return s.id === state.serverId; }));
  const server = servers[idx] || { name: '梦江南', region: '' };
  const range = useMemo(function () {
    return servers.map(function (s) { return s.name + ' · ' + (s.region || '自定义'); });
  }, [servers]);

  const chevDown = useMemo(function () {
    return getIconUri('chevDown', meta.ink2, meta.iconStroke);
  }, [meta.ink2, meta.iconStroke]);
  const chevLeft = useMemo(function () {
    return getIconUri('chevL', meta.ink, meta.iconStroke);
  }, [meta.ink, meta.iconStroke]);

  function goBack() {
    vibrate('light', state.settings && state.settings.haptics);
    Taro.navigateBack({
      fail: function () { safeSwitchTab('/pages/overview/index'); }
    });
  }

  return (
    <View
      className='v5-nav'
      style={{
        paddingTop: metrics.top + 'px',
        paddingBottom: '10rpx',
        paddingRight: metrics.rightPad + 'px',
        minHeight: (metrics.top + metrics.height) + 'px'
      }}
    >
      {props.back ? (
        <View style={{ display: 'flex', alignItems: 'center', gap: '14rpx', flex: 1, minWidth: 0 }}>
          <View className='v5-nav-back v5-press' onClick={goBack}>
            <View className='v5-unskew'>
              <Image className='v5-ico' src={chevLeft} mode='aspectFit' />
            </View>
          </View>
          <View className='v5-nav-title'>
            <Text className='v5-nav-title-main'>{props.title || ''}</Text>
            {props.sub ? <Text className='v5-nav-title-sub'>{props.sub}</Text> : null}
          </View>
        </View>
      ) : (
        <Picker
          mode='selector'
          range={range}
          value={idx}
          onChange={function (e) {
            const next = servers[Number(e.detail.value)];
            if (next && next.id !== state.serverId) {
              vibrate('light', state.settings && state.settings.haptics);
              actions.setServer(next.id);
              Taro.showToast({ title: '已切换至 ' + next.name, icon: 'none' });
            }
          }}
        >
          <View className='v5-nav-pill v5-press'>
            <View className='v5-unskew'>
              <View className='v5-nav-dot' />
              <Text>{server.name}</Text>
              <Image className='v5-ico-sm' src={chevDown} mode='aspectFit' />
            </View>
          </View>
        </Picker>
      )}
      {props.right ? <View style={{ marginLeft: 'auto', flexShrink: 0 }}>{props.right}</View> : null}
    </View>
  );
}

export default memo(StageHeader);
