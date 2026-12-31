import { View, Text, Image } from '@tarojs/components';
import { getState } from '../store';
import { vibrate } from '../shared/haptics';

export default function Seg(props) {
  function handlePick(val) {
    if (String(props.value) === String(val)) return;
    if (!props.silent) {
      const s = getState();
      vibrate('light', !(s && s.settings && s.settings.haptics === false));
    }
    if (props.onChange) props.onChange(val);
  }

  return (
    <View className={'v5-seg' + (props.className ? ' ' + props.className : '')} style={props.style}>
      {(props.options || []).map(function (o) {
        const active = String(props.value) === String(o.value);
        return (
          <View
            key={o.value}
            className={'v5-seg-it v5-press' + (active ? ' on' : '')}
            onClick={function () { handlePick(o.value); }}
          >
            <View className='v5-unskew-lg'>
              {o.icon ? <Image className='v5-ico-sm' src={o.icon} mode='aspectFit' /> : null}
              <Text>{o.label}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}
