import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { DATA } from '../shared/engine';
import { isSinglePageMode, safeSwitchTab } from '../shared/scene';

export default function DataNote(props) {
  if (props.show === false) return null;
  const singlePage = isSinglePageMode();
  return (
    <View className='data-note'>
      <Text>非官方工具 · {DATA.meta.catalogVersion} · </Text>
      {singlePage ? (
        <Text>价格仅供参考可校准</Text>
      ) : (
        <Text
          className='link'
          onClick={function () {
            try { Taro.setStorageSync('settingsSection', 'data'); } catch (e) {}
            safeSwitchTab('/pages/settings/index');
          }}
        >口径与说明</Text>
      )}
      {props.extra ? <Text> · {props.extra}</Text> : null}
    </View>
  );
}
