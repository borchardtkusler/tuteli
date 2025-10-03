import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { View, ActivityIndicator } from 'react-native';
import { useEffect, useState, useCallback } from 'react';

import { useUserStore } from '../store/database/UserStore';
import { useChatStore } from '../store/database/ChatStore';
import { databaseService } from '../database/services/DatabaseService';

import Onboarding from '../screens/Onboarding';
import Upload from '../screens/Upload';
import Chat from '../screens/Chat';
import Register from '../screens/Register';
import { Congrats, Flashcard, Minigames, Quiz } from 'screens/minigames';

// ADIÇÃO: Importar QuizResults
import QuizResults from '../screens/minigames/quiz/QuizResults';

/* Define the types for the navigation stack */
export type RootStackParamList = {
	Onboarding: undefined;
	Register: undefined;
	Upload: undefined;
	Chat: { chatName: string };
	Flashcard: undefined;
	Congrats: { score?: number };
	Minigames: undefined;
	Quiz: undefined;
	// ADIÇÃO: Tipagem para QuizResults
	QuizResults: {
		score: number;
		totalQuestions: number;
	};
};

const Stack = createStackNavigator<RootStackParamList>();

export default function AppNavigation() {
	const { currentUser } = useUserStore();
	const { setCurrentChat } = useChatStore();
	const [initialRoute, setInitialRoute] = useState<keyof RootStackParamList | null>(null);

	const [fontsLoaded] = useFonts({
		'Montserrat-Regular': require('../assets/fonts/Montserrat-Regular.ttf'),
		'Montserrat-Bold': require('../assets/fonts/Montserrat-Bold.ttf'),
	});

	const determineInitialRoute = useCallback(async (): Promise<keyof RootStackParamList> => {
		if (!currentUser) return 'Onboarding';

		try {
			const defaultFolder = await databaseService.folders.getOrCreateDefault(
				currentUser.id
			);
			if (!defaultFolder) return 'Upload';

			const chats = await databaseService.chats.findByFolderId(defaultFolder.id);

			if (!chats || chats.length === 0) return 'Upload';

			await setCurrentChat(chats[0].id);
			return 'Chat';
		} catch (error) {
			console.error('Error determining initial route:', error);
			return 'Upload';
		}
	}, [currentUser, setCurrentChat]);

	useEffect(() => {
		const initialize = async () => {
			if (fontsLoaded) {
				const route = await determineInitialRoute();
				setInitialRoute(route);
			}
		};
		initialize();
	}, [fontsLoaded, determineInitialRoute]);

	if (!fontsLoaded || !initialRoute) {
		return (
			<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
				<ActivityIndicator size="large" />
			</View>
		);
	}

	return (
		<NavigationContainer>
			<Stack.Navigator
				initialRouteName={initialRoute}
				screenOptions={{ headerShown: false }}>
				<Stack.Screen name="Onboarding" component={Onboarding} />
				<Stack.Screen name="Register" component={Register} />
				<Stack.Screen name="Upload" component={Upload} />
				<Stack.Screen name="Chat" component={Chat} />
				<Stack.Screen name="Minigames" component={Minigames} />
				<Stack.Screen name="Flashcard" component={Flashcard} />
				<Stack.Screen name="Quiz" component={Quiz} />
				<Stack.Screen name="Congrats" component={Congrats} />
				{/* ADIÇÃO: Registrar QuizResults */}
				<Stack.Screen name="QuizResults" component={QuizResults} />
			</Stack.Navigator>
		</NavigationContainer>
	);
}
