import '@testing-library/jest-native/extend-expect';
import 'react-native-gesture-handler/jestSetup';

/* eslint-disable @typescript-eslint/no-require-imports */
jest.mock('react-native-reanimated', () => require('react-native-reanimated/mock'));

jest.mock('react-native-safe-area-context', () =>
	require('react-native-safe-area-context/jest/mock')
);

jest.mock('expo-asset', () => ({
	Asset: { fromModule: () => ({ downloadAsync: async () => {} }) },
}));
jest.mock('expo-font', () => ({ loadAsync: async () => {} }));
