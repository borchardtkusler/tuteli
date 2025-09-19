const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

let config = getDefaultConfig(__dirname);

config.resolver.sourceExts.push('sql'); 

config = withNativeWind(config, { input: './global.css' });

config.transformer = {
  ...config.transformer,
  assetRegistryPath: require.resolve('react-native/Libraries/Image/AssetRegistry'),
  babelTransformerPath: require.resolve('react-native-svg-transformer'),
};

config.resolver = {
  ...config.resolver,
  assetExts: config.resolver.assetExts.filter((ext) => ext !== 'svg'),
  sourceExts: Array.from(new Set([...config.resolver.sourceExts, 'svg'])),
};

module.exports = config;
