import { createStaticNavigation, StaticParamList } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

/* Import screens' components here */
import Home from '../screens/example/Home';
import About from '../screens/example/About';

/* Add screens to the navigator */
const Stack = createStackNavigator({
	screens: {
		Home,
		About,
	},
	// Removing the react header
  screenOptions: {
	headerShown: false,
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
