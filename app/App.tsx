import './global.css';

import { DefaultTheme, DarkTheme } from '@react-navigation/native';
import { ImageBackground, useColorScheme } from 'react-native';
import { useMemo } from 'react';

import 'react-native-gesture-handler';
import './styles/nativewind-interop';

import Navigation from './navigation';

import { Provider as PaperProvider, MD3DarkTheme, MD3LightTheme } from 'react-native-paper';
import { useFonts } from 'expo-font';

export default function App() {
	const colorScheme = useColorScheme();
	const paperTheme = colorScheme === 'dark' ? MD3DarkTheme : MD3LightTheme;

	const navTheme = useMemo(
		() => (colorScheme === 'dark' ? DarkTheme : DefaultTheme),
		[colorScheme]
	);

	const [fontsLoaded] = useFonts({
		'Montserrat-Regular': require('./assets/fonts/Montserrat-Regular.ttf'),
		'Montserrat-Medium': require('./assets/fonts/Montserrat-Medium.ttf'),
		'Montserrat-SemiBold': require('./assets/fonts/Montserrat-SemiBold.ttf'),
		'Montserrat-Bold': require('./assets/fonts/Montserrat-Bold.ttf'),

		'Lora-Regular': require('./assets/fonts/Lora-Regular.ttf'),
		'Lora-Medium': require('./assets/fonts/Lora-Medium.ttf'),
		'Lora-SemiBold': require('./assets/fonts/Lora-SemiBold.ttf'),
		'Lora-Bold': require('./assets/fonts/Lora-Bold.ttf'),

		'HindMadurai-Regular': require('./assets/fonts/HindMadurai-Regular.ttf'),
		'HindMadurai-Medium': require('./assets/fonts/HindMadurai-Medium.ttf'),
		'HindMadurai-SemiBold': require('./assets/fonts/HindMadurai-SemiBold.ttf'),
		'HindMadurai-Bold': require('./assets/fonts/HindMadurai-Bold.ttf'),
	});

	if (!fontsLoaded) return null;

	return (
		<PaperProvider theme={paperTheme}>
			<ImageBackground
				source={require('./assets/background-light.png')}
				className="flex-1"
				resizeMode="cover">
				<Navigation theme={navTheme} />
			</ImageBackground>
		</PaperProvider>
	);
}
