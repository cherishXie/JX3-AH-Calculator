import { useEffect, useMemo, useState } from 'react';
import Taro from '@tarojs/taro';
import { Image, Text, View } from '@tarojs/components';
import { getTheme, getThemeMeta } from '../shared/theme';
import { getIconUri } from '../shared/icons';
import { vibrate } from '../shared/haptics';
import { isSinglePageMode, safeSwitchTab } from '../shared/scene';
import { actions, getState, getUiState, subscribeUi } from '../store';
import './index.css';

const TAB_ITEMS = [
  { pagePath: '/pages/overview/index', text: '收益', icon: 'tabHome' },
  { pagePath: '/pages/skills/index', text: '工坊', icon: 'tabSkill' },
  { pagePath: '/pages/prices/index', text: '行情', icon: 'tabPrice' },
  { pagePath: '/pages/stones/index', text: '五行石', icon: 'tabStone' },
  { pagePath: '/pages/settings/index', text: '我的', icon: 'tabMe' }
];

export default function CustomTabBar() {
  const [snap, setSnap] = useState(function () {
    const s = getState();
    const ui = getUiState();
    return {
      theme: getTheme(s),
      activeTabIndex: ui.activeTabIndex,
      hidden: ui.tabBarHidden,
      haptics: !(s.settings && s.settings.haptics === false)
    };
  });

  useEffect(function () {
    function sync() {
      const s = getState();
      const ui = getUiState();
      const nextTheme = getTheme(s);
      const nextHaptics = !(s.settings && s.settings.haptics === false);
      setSnap(function (prev) {
        if (
          prev.theme === nextTheme &&
          prev.activeTabIndex === ui.activeTabIndex &&
          prev.hidden === ui.tabBarHidden &&
          prev.haptics === nextHaptics
        ) {
          return prev;
        }
        return {
          theme: nextTheme,
          activeTabIndex: ui.activeTabIndex,
          hidden: ui.tabBarHidden,
          haptics: nextHaptics
        };
      });
    }
    sync();
    return subscribeUi(sync);
  }, []);

  const meta = useMemo(function () { return getThemeMeta(snap.theme); }, [snap.theme]);
  const isSkew = meta.id === 'parchment';
  const isClassic = Boolean(meta.isClassic);
  const isRound = !isSkew && !isClassic;
  const activeBg = meta.tabActiveBg || meta.primary;
  const activeIconColor = meta.tabActiveIcon || meta.onPrimary;

  const icons = useMemo(function () {
    return TAB_ITEMS.map(function (item) {
      return {
        off: getIconUri(item.icon, meta.tabColor, meta.iconStroke),
        on: getIconUri(item.icon, activeIconColor, Math.max(2.3, meta.iconStroke))
      };
    });
  }, [meta.tabColor, activeIconColor, meta.iconStroke]);

  if (isSinglePageMode()) return null;

  function handleSwitch(idx, pagePath) {
    vibrate('light', snap.haptics);
    if (idx === snap.activeTabIndex) {
      try { Taro.pageScrollTo({ scrollTop: 0, duration: 220 }); } catch (e) {}
      return;
    }
    actions.setActiveTab(idx);
    safeSwitchTab(pagePath);
  }

  return (
    <View
      className={'ctb-bar ctb-bar-' + meta.id + (snap.hidden ? ' is-hidden' : '')}
      style={{
        backgroundColor: meta.tabBg,
        borderTopColor: meta.tabBorderColor,
        boxShadow: meta.tabBarShadow
      }}
    >
      {TAB_ITEMS.map(function (item, idx) {
        const active = idx === snap.activeTabIndex;
        const activeStyle = active
          ? {
              backgroundColor: activeBg,
              borderRadius: meta.tabActiveRadius,
              border: meta.tabActiveBorder,
              boxShadow: meta.tabActiveShadow
            }
          : undefined;
        const boxCls = 'ctb-icon-box' + (active && isSkew ? ' ctb-icon-box-skew' : active && isClassic ? ' ctb-icon-box-classic' : active && isRound ? ' ctb-icon-box-sticker' : '');
        return (
          <View
            key={item.pagePath}
            className='ctb-item'
            hoverClass='ctb-item-hover'
            hoverStartTime={10}
            hoverStayTime={60}
            onClick={function () { handleSwitch(idx, item.pagePath); }}
          >
            <View className={boxCls} style={activeStyle}>
              <View className={active && isSkew ? 'ctb-icon-unskew' : ''}>
                <Image className='ctb-icon' src={active ? icons[idx].on : icons[idx].off} mode='aspectFit' />
              </View>
            </View>
            <Text
              className={'ctb-label' + (active ? ' ctb-label-on' : '')}
              style={{ color: active ? meta.tabSelectedColor : meta.tabColor }}
            >
              {item.text}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

CustomTabBar.options = {
  addGlobalClass: true
};
