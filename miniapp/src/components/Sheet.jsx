import { useEffect, useRef } from 'react';
import { View, Text } from '@tarojs/components';
import { actions } from '../store';

let sheetSeq = 0;

/** 底部抽屉：自动隐藏底部 CustomTabBar，防止遮挡确认按钮。 */
export default function Sheet(props) {
  const keyRef = useRef('sheet_' + (++sheetSeq));

  useEffect(function () {
    actions.setSheetOpen(keyRef.current, !!props.open);
    return function () {
      actions.setSheetOpen(keyRef.current, false);
    };
  }, [props.open]);

  if (!props.open) return null;
  return (
    <View>
      <View className='v2-mask' onClick={props.onClose} />
      <View className='v2-sheet' onClick={function (e) { e.stopPropagation(); }}>
        <View className='v2-sheet-grip' />
        <View className='v2-sheet-head'>
          <Text className='v2-sheet-t'>{props.title || ''}</Text>
          <View className='v2-sheet-x v5-press' onClick={props.onClose}><Text className='v5-unskew'>✕</Text></View>
        </View>
        <View className='v2-sheet-body'>{props.children}</View>
        {props.footer ? <View className='v2-sheet-foot'>{props.footer}</View> : null}
      </View>
    </View>
  );
}
