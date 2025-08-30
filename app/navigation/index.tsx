import { createStaticNavigation, StaticParamList } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

/* Import screens' components here */
import Home from '../screens/example/Home';
import About from '../screens/example/About';
import Onboading from 'screens/Onboarding';

/* Add screens to the navigator */
const Stack = createStackNavigator({
	screens: {
		Home,
		About,
		Onboading,
	},
	screenOptions: {
		contentStyle: { backgroundColor: 'transparent' },
		headerStyle: { backgroundColor: 'transparent' },
		cardStyle: { backgroundColor: 'transparent' },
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
export default Navigation;
