import { createStaticNavigation } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useFonts } from 'expo-font';
import { View, Text } from 'react-native';
import { useUserStore } from '../store/database/UserStore';

/* Import screens' components here */
import Onboarding from '../screens/Onboarding';
import Upload from '../screens/Upload';
import Chat from '../screens/Chat';
import { Congrats, Flashcard, Minigames } from 'screens/minigames';

/* Define the types for the navigation stack */
export type RootStackParamList = {
	Onboarding: undefined;
	Upload: undefined;
	Chat: { chatName: string };
	Flashcard: undefined;
	Congrats: { score?: number };
	Minigames: undefined;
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
			Upload,
			Chat,
			Flashcard,
			Congrats,
			Minigames,
		},
		initialRouteName: currentUser ? 'Upload' : 'Onboarding',
		screenOptions: {
			headerShown: false,
		},
	});

	const Navigation = createStaticNavigation(StackWithInitialRoute);
	return <Navigation />;
}
