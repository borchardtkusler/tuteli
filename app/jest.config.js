/** @type {import('jest').Config} */
module.exports = {
	preset: 'jest-expo',
	testEnvironment: 'jsdom',
	setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
	transformIgnorePatterns: [
		'node_modules/(?!(react-native' +
			'|@react-native' +
			'|react-native-svg' +
			'|react-native-reanimated' +
			'|react-native-safe-area-context' +
			'|react-native-gesture-handler' +
			'|react-native-paper' +
			'|react-native-css-interop' +
			'|@react-navigation' +
			'|expo(nent)?' +
			'|@expo' +
			'|expo-.*' +
			'|nativewind' +
			')/)',
	],
};
