import { useEffect, useRef } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import { actions } from '../store';
import { currentRoute } from '../shared/theme';

let sheetSeq = 0;

/** 底部抽屉：按路由自动隐藏底部 CustomTabBar，蒙层与非滚动区 catchMove 防止底层页面滚动穿透。 */
export default function Sheet(props) {
  const keyRef = useRef('sheet_' + (++sheetSeq));
  const routeRef = useRef('');

  useEffect(function () {
    if (props.open) routeRef.current = currentRoute();
    const r = routeRef.current;
    actions.setSheetOpen(keyRef.current, !!props.open, r);
    return function () {
      actions.setSheetOpen(keyRef.current, false, r);
    };
  }, [props.open]);

  if (!props.open) return null;
  return (
    <View>
      <View className='v2-mask' catchMove onClick={props.onClose} />
      <View className='v2-sheet' onClick={function (e) { e.stopPropagation(); }}>
        <View className='v2-sheet-grip' catchMove />
        <View className='v2-sheet-head' catchMove>
          <Text className='v2-sheet-t'>{props.title || ''}</Text>
          <View className='v2-sheet-x v5-press' onClick={props.onClose}><Text className='v5-unskew'>✕</Text></View>
        </View>
        {props.noScroll ? (
          <View className='v2-sheet-body'>{props.children}</View>
        ) : (
          <ScrollView scrollY className='v2-sheet-body'>{props.children}</ScrollView>
        )}
        {props.footer ? <View className='v2-sheet-foot' catchMove>{props.footer}</View> : null}
      </View>
    </View>
  );
}
