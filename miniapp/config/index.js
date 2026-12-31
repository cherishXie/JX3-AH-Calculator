const path = require('node:path');
const env = process.env.TARO_ENV || 'weapp';
const outputRoot = 'dist/' + env;
const compactCatalogLoaderPath = path.resolve(__dirname, '../scripts/loaders/compact-catalog-loader.cjs');

const copyPatterns = [
  { from: 'src/assets/tabs', to: outputRoot + '/assets/tabs' }
];

if (env !== 'xhs') {
  copyPatterns.push(
    { from: 'src/assets/stickers', to: outputRoot + '/assets/stickers' },
    { from: 'src/market/assets/stickers', to: outputRoot + '/market/assets/stickers' },
    { from: 'src/market/stickers-ready.js', to: outputRoot + '/market/stickers-ready.js' },
    {
      from: 'src/shared/trends.json',
      to: outputRoot + '/market/trends-bundled.js',
      transform: function (buf) {
        return 'module.exports=' + buf.toString('utf8') + ';';
      }
    }
  );
}

const config = {
  projectName: 'jingli-zuoshenme',
  date: '2026-11-18',
  designWidth: 750,
  deviceRatio: {
    640: 2.34 / 2,
    750: 1,
    828: 1.81 / 2
  },
  sourceRoot: 'src',
  outputRoot: outputRoot,
  plugins: [
    '@tarojs/plugin-platform-xhs'
  ],
  defineConstants: {},
  copy: {
    patterns: copyPatterns,
    options: {}
  },
  framework: 'react',
  compiler: {
    type: 'webpack5',
    prebundle: { enable: false }
  },
  cache: { enable: false },
  terser: {
    enable: true,
    config: {
      output: { ascii_only: false }
    }
  },
  mini: {
    webpackChain: function (chain) {
      chain.module
        .rule('compactCatalog')
        .test(/src[\\/]shared[\\/]catalog\.json$/)
        .type('javascript/auto')
        .use('compactCatalog')
        .loader(compactCatalogLoaderPath);
    },
    postcss: {
      pxtransform: { enable: true, config: {} },
      autoprefixer: {
        enable: true,
        config: { overrideBrowserslist: ['ios >= 12', 'android >= 8'] }
      },
      url: { enable: true, config: { limit: 1024 } },
      cssModules: { enable: false }
    }
  },
  h5: {
    publicPath: '/',
    staticDirectory: 'static',
    router: { mode: 'hash' }
  }
};

module.exports = function (merge) {
  if (process.env.NODE_ENV === 'development') {
    return merge({}, config, require('./dev'));
  }
  return merge({}, config, require('./prod'));
};
