import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './index';

// Overwrites the useNavigation hook from React Navigation
declare module '@react-navigation/native' {
  export function useNavigation(): NativeStackNavigationProp<RootStackParamList>;
}
