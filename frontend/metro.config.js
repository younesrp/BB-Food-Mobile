const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

const WEB_STUBS = new Set(['@rnmapbox/maps', 'mapbox-gl']);

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (
    platform === 'web' &&
    (WEB_STUBS.has(moduleName) || moduleName.startsWith('@rnmapbox/maps/'))
  ) {
    return {
      filePath: path.resolve(__dirname, 'src/lib/empty-module.js'),
      type: 'sourceFile',
    };
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = withNativeWind(config, { input: './src/globals.css' });
