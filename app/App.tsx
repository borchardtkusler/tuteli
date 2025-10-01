import './global.css';

import { useColorScheme } from 'react-native';
import { useEffect, useState } from 'react';

import 'react-native-gesture-handler';
import './styles/nativewind-interop';

import Navigation from './navigation';
import { useDbMigration } from './database';
import { useUserStore } from './store/database/UserStore';
import { databaseService } from './database/services/DatabaseService';
import { useFonts } from 'expo-font';
import { MD3DarkTheme, MD3LightTheme, Provider as PaperProvider } from 'react-native-paper';

export default function App() {
	//DEBUG
	const deleteForTest = false; //True para limpar o banco
	const createTestUser = false; //True para criar um novo user a cada execução

	const colorScheme = useColorScheme();
	const paperTheme = colorScheme === 'dark' ? MD3DarkTheme : MD3LightTheme;
	const { setCurrentUser, createUser } = useUserStore();
	const [userInitialized, setUserInitialized] = useState(false);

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

	const { success: migrationsLoaded } = useDbMigration();

	useEffect(() => {
		const initializeDefaultUser = async () => {
			if (userInitialized || !migrationsLoaded) {
				return;
			}

			setUserInitialized(true);

			try {
				if (createTestUser) {
					const testUser = await createUser({
						name: 'Pedro',
						id: 'test-user-' + Date.now(),
						age: 21,
					});
					if (testUser) {
						setCurrentUser(testUser);
						return;
					}
				}

				const existingUser = await databaseService.users.GetUnicUser();
				if (existingUser) {
					setCurrentUser(existingUser);
					return;
				}
			} catch (error) {
				console.log(error);
			}
		};

		initializeDefaultUser();
	}, [migrationsLoaded, userInitialized, createTestUser]);

	useEffect(() => {
		const deleteDatabaseForTesting = async () => {
			if (deleteForTest) {
				await databaseService.clearAllData();
			}
		};

		deleteDatabaseForTesting();
	}, [deleteForTest]);

	if (!fontsLoaded) return null;

	return (
		<PaperProvider theme={paperTheme}>
			<Navigation />
		</PaperProvider>
	);
}
