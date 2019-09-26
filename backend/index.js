/* eslint-disable global-require */
if (!global._babelPolyfill) {
  require('babel-polyfill')
}

require('@babel/register')({
  ignore: [/(node_modules)/],
  presets: ['@babel/preset-env', '@babel/preset-react'],
  plugins: [
    '@babel/plugin-proposal-class-properties',
    '@babel/plugin-transform-destructuring',
    'transform-es2015-destructuring'
  ]
})

require('./server.js')
