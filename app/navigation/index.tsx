import { createStaticNavigation, StaticParamList } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useFonts } from 'expo-font';
import { View, Text } from 'react-native';

/* Import screens' components here */
import Onboarding from '../screens/Onboarding';
import Upload from '../screens/Upload';
import Chat from '../screens/Chat';

/* Import test screens here */
import QuizOptionTest from 'screens/QuizTest';

/* Add screens to the navigator */
const Stack = createStackNavigator({
	screens: {
		Onboarding,
		Upload,
		Chat,
		QuizOptionTest, //test screen
	},
	initialRouteName: 'Onboarding',
	screenOptions: {
		headerShown: false
	},
});

type RootNavigatorParamList = StaticParamList<typeof Stack>;

declare global {
	namespace ReactNavigation {
		// eslint-disable-next-line @typescript-eslint/no-empty-object-type
		interface RootParamList extends RootNavigatorParamList {}
	}
}

const Navigation = createStaticNavigation(Stack);

export default function AppNavigation() {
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
	return <Navigation />;
}
