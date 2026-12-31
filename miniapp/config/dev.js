const env = process.env.TARO_ENV || 'weapp';
const outputRoot = 'dist/' + env;
const extraCopy = env !== 'xhs' ? [
  {
    from: 'src/shared/breakthrough.json',
    to: outputRoot + '/analytics/breakthrough-bundled.js',
    transform: function (buf) {
      return 'module.exports=' + buf.toString('utf8') + ';';
    }
  },
  {
    from: 'src/market/data/market-catalog.json',
    to: outputRoot + '/market/market-catalog-bundled.js',
    transform: function (buf) {
      return 'module.exports=' + buf.toString('utf8') + ';';
    }
  }
] : [];

module.exports = {
  env: { NODE_ENV: '"development"' },
  copy: { patterns: extraCopy, options: {} },
  mini: {},
  h5: {}
};
