const IS_WEAPP = process.env.TARO_ENV === 'weapp';

export default {
  navigationBarTitleText: '跨服趋势',
  navigationStyle: 'custom',
  backgroundColor: '#FFEFC2',
  backgroundColorTop: '#FFEFC2',
  backgroundColorBottom: '#FFFBF4',
  ...(IS_WEAPP ? {
    usingComponents: {
      'st-heat-table': '../../components/st-heat-table/index'
    }
  } : {})
};
