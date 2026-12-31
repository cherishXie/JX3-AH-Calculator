import { Button } from '@tarojs/components';
import { getState } from '../store';
import { vibrate } from '../shared/haptics';

const IS_WEAPP = process.env.TARO_ENV === 'weapp';

/**
 * 微信小程序原生转发按钮（openType='share'）。
 * 仅在微信端渲染；小红书端与 H5 预览返回 null，保持布局与编译纯净。
 */
export default function ShareButton(props) {
  if (!IS_WEAPP) return null;
  const cls = 'v4-share-btn' + (props.className ? ' ' + props.className : '');

  function handleClick() {
    const s = getState();
    vibrate('light', !(s && s.settings && s.settings.haptics === false));
    if (typeof props.onTap === 'function') props.onTap();
  }

  return (
    <Button
      id={props.id}
      openType='share'
      hoverClass='v5-share-hover'
      hoverStartTime={10}
      hoverStayTime={70}
      data-share={props.scene || ''}
      className={cls}
      style={props.style}
      onClick={handleClick}
    >
      {props.children}
    </Button>
  );
}
