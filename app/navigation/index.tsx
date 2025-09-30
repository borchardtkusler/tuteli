import { createStaticNavigation } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useFonts } from 'expo-font';
import { View, Text } from 'react-native';
import { useUserStore } from '../store/database/UserStore';

/* Import screens' components here */
import Onboarding from '../screens/Onboarding';
import Upload from '../screens/Upload';
import Chat from '../screens/Chat';
import Register from '../screens/Register';
import { Congrats, Flashcard } from 'screens/minigames';

/* Define the types for the navigation stack */
export type RootStackParamList = {
  Onboarding: undefined;
  Register: undefined;
  Upload: undefined;
  Chat: { chatName: string };
  Flashcard: undefined;
  Congrats: { score?: number }; 
};

export default function AppNavigation() {
	const { currentUser } = useUserStore();
	const [fontsLoaded] = useFonts({
		// Load custom fonts here
		'Montserrat-Regular': require('../assets/fonts/Montserrat-Regular.ttf'),
		'Montserrat-Bold': require('../assets/fonts/Montserrat-Bold.ttf'),
	});

	if (!fontsLoaded) {
		return (
			<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
				<Text>Loading Fonts...</Text>
			</View>
		);
	}

	const StackWithInitialRoute = createStackNavigator<RootStackParamList>({
		screens: {
			Onboarding,
			Register,
			Upload,
			Chat,
			Flashcard,
			Congrats,
		},
		initialRouteName: currentUser ? 'Upload' : 'Onboarding',
		screenOptions: {
			headerShown: false,
		},
	});

	const Navigation = createStaticNavigation(StackWithInitialRoute);
	return <Navigation />;
}
