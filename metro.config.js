const { withNativeWind } = require('nativewind/metro');

module.exports = withNativeWind(config, { input: './app/global.css' })