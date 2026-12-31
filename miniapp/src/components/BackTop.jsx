import { memo, useRef, useState } from 'react';
import { Text, View } from '@tarojs/components';
import Taro, { usePageScroll } from '@tarojs/taro';
import { getState } from '../store';
import { vibrate } from '../shared/haptics';

/**
 * 轻量级一键回顶浮钮：通过 ref 节流仅在跨越 680px 阈值时触发单次 setState，零滚动重渲染。
 */
function BackTop(props) {
  const [visible, setVisible] = useState(false);
  const shownRef = useRef(false);

  usePageScroll(function (res) {
    const over = !!(res && Number(res.scrollTop) > 680);
    if (over !== shownRef.current) {
      shownRef.current = over;
      setVisible(over);
    }
  });

  if (!visible) return null;

  function scrollTop() {
    const s = getState();
    vibrate('light', !(s && s.settings && s.settings.haptics === false));
    try {
      Taro.pageScrollTo({ scrollTop: 0, duration: 220 });
    } catch (e) { /* ignore */ }
  }

  return (
    <View
      className={'v5-back-top v5-press' + (props.subPage ? ' is-sub' : '')}
      onClick={scrollTop}
    >
      <Text className='v5-unskew'>↑</Text>
    </View>
  );
}

export default memo(BackTop);
