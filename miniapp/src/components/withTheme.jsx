import { Component, memo, useEffect, useRef } from 'react';
import Taro, { useDidHide, useDidShow, useRouter, useShareAppMessage, useShareTimeline } from '@tarojs/taro';
import { View, Text } from '@tarojs/components';
import { PageActiveContext, useStore, getState } from '../store';
import { findServer } from '../shared/engine';
import { applyTheme, getTheme, currentRoute, tabIndexOfRoute } from '../shared/theme';
import { isSinglePageMode, safeSwitchTab } from '../shared/scene';
import {
  ShareContext, resolveShareAppMessage, resolveShareTimeline, parseSharedBasket, parseSharedWatchlist
} from '../shared/share';
import CustomTabBar from '../custom-tab-bar';

const IS_WEAPP = process.env.TARO_ENV === 'weapp';
const IS_H5 = process.env.TARO_ENV === 'h5';
const APPLIED_SHARE_KEYS = new Set();

class PageBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error: error };
  }

  componentDidCatch(error, info) {
    console.error('[page-error]', error, info);
  }

  backToday() {
    safeSwitchTab('/pages/overview/index');
  }

  render() {
    if (this.state.error) {
      return (
        <View className='v5-page'>
          <View className='v5-card-featured' style={{ marginTop: '48rpx' }}>
            <Text className='v5-title-md'>页面加载失败</Text>
            <Text className='v5-sub' style={{ marginTop: '8rpx' }}>已拦截错误，避免整页白屏。可返回首页后重试。</Text>
            <Text className='v5-muted' style={{ display: 'block', marginTop: '14rpx' }} selectable>
              {String((this.state.error && this.state.error.message) || this.state.error || '未知错误')}
            </Text>
            <View className='v5-btn v5-btn-block' style={{ marginTop: '20rpx' }} onClick={this.backToday}>
              <Text className='v5-unskew-lg'>返回收益首页</Text>
            </View>
          </View>
        </View>
      );
    }
    return this.props.children;
  }
}

export default function withTheme(Page) {
  const MemoPage = memo(Page);

  function ThemedPage(props) {
    const pageCtrlRef = useRef(null);
    if (!pageCtrlRef.current) {
      const subs = new Set();
      pageCtrlRef.current = {
        current: true,
        subs: subs,
        setActive: function (active) {
          const prev = pageCtrlRef.current.current;
          pageCtrlRef.current.current = !!active;
          if (active && !prev) {
            subs.forEach(function (fn) {
              try { fn(); } catch (e) { /* ignore */ }
            });
          }
        }
      };
    }

    const [state, actions] = useStore(pageCtrlRef.current);
    const theme = getTheme(state);
    const shareGetterRef = useRef(null);
    const router = useRouter();
    const routerRef = useRef(router);
    routerRef.current = router;

    const routePath = String((router && router.path) || currentRoute() || '').replace(/^\//, '').split('?')[0].split('#')[0];
    const tabIdx = tabIndexOfRoute(routePath);

    useShareAppMessage(function (res) {
      return resolveShareAppMessage(shareGetterRef.current, res, routerRef.current, getState());
    });

    useShareTimeline(function () {
      return resolveShareTimeline(shareGetterRef.current, routerRef.current, getState());
    });

    useEffect(function () {
      applyTheme(theme);
    }, [theme]);

    useEffect(function () {
      if (tabIdx >= 0) actions.setActiveTab(tabIdx);
    }, [tabIdx]);

    useEffect(function () {
      const params = (routerRef.current && routerRef.current.params) || {};
      const serverParam = params.server ? String(params.server) : '';
      const basketParam = params.basket ? String(params.basket) : '';
      const watchParam = params.watch ? String(params.watch) : '';
      const tabParam = params.tab ? String(params.tab) : '';
      if (!serverParam && !basketParam && !watchParam && !tabParam) return;

      const dedupKey = ((routerRef.current && routerRef.current.path) || '') + '|s=' + serverParam + '|b=' + basketParam + '|w=' + watchParam + '|t=' + tabParam;
      if (APPLIED_SHARE_KEYS.has(dedupKey)) return;
      APPLIED_SHARE_KEYS.add(dedupKey);

      const cur = getState();
      if (serverParam) {
        const sv = findServer(cur, serverParam);
        if (sv && sv.id !== cur.serverId) {
          actions.setServer(sv.id);
          Taro.showToast({ title: '已切至分享区服：' + sv.name, icon: 'none' });
        }
      }

      if (tabParam === 'fav') {
        actions.setPricesSubTab('fav');
      }

      if (watchParam) {
        const parsedW = parseSharedWatchlist(watchParam, getState());
        if (parsedW.keys.length > 0) {
          actions.setPricesSubTab('fav');
          try {
            Taro.showModal({
              title: '导入分享关注物价单',
              content: '收到好友分享的 ' + parsedW.keys.length + ' 项关注物品，是否合并加入我的收藏关注？',
              confirmText: '导入',
              success: function (res) {
                if (res && res.confirm) {
                  const n = actions.importFavorites(parsedW.keys);
                  Taro.showToast({ title: n > 0 ? '已合并 ' + n + ' 项收藏关注' : '这些物品已在关注列表中', icon: 'none' });
                }
              }
            });
          } catch (e) { /* 忽略非交互环境异常 */ }
        }
      }

      if (basketParam) {
        const parsed = parseSharedBasket(basketParam, getState());
        if (parsed.items.length > 0) {
          try {
            Taro.showModal({
              title: '导入分享备料单',
              content: '收到好友分享的 ' + parsed.items.length + ' 项待做配方，是否替换当前备料单？',
              confirmText: '导入',
              success: function (res) {
                if (res && res.confirm) {
                  actions.replaceBasket(parsed.map);
                  Taro.showToast({ title: '已导入 ' + parsed.items.length + ' 项待做配方', icon: 'none' });
                }
              }
            });
          } catch (e) { /* 忽略非交互环境异常 */ }
        }
      }
    }, []);

    useDidShow(function () {
      pageCtrlRef.current.setActive(true);
      applyTheme(theme);
      const curRoute = currentRoute() || (routerRef.current && routerRef.current.path);
      actions.setActiveRoute(curRoute);
      const curIdx = tabIndexOfRoute(curRoute);
      if (curIdx >= 0) actions.setActiveTab(curIdx);
    });

    useEffect(function () {
      return function () {
        actions.clearRouteSheets(routePath);
      };
    }, [routePath]);

    useDidHide(function () {
      pageCtrlRef.current.setActive(false);
    });

    const singlePage = isSinglePageMode();

    return (
      <PageActiveContext.Provider value={pageCtrlRef.current}>
        <ShareContext.Provider value={shareGetterRef}>
          <View className={'theme-root theme-' + theme + (tabIdx >= 0 && !singlePage ? ' is-tab-page' : ' is-sub-page')}>
            {singlePage ? (
              <View className='v5-single-page-bar'>
                <Text>朋友圈单页预览 · 点击右下角「前往小程序」体验完整功能</Text>
              </View>
            ) : null}
            <PageBoundary>
              <MemoPage {...props} />
            </PageBoundary>
            {IS_H5 && tabIdx >= 0 && !singlePage ? <CustomTabBar /> : null}
          </View>
        </ShareContext.Provider>
      </PageActiveContext.Provider>
    );
  }

  if (IS_WEAPP) {
    ThemedPage.enableShareAppMessage = true;
    ThemedPage.enableShareTimeline = true;
  }

  return ThemedPage;
}
