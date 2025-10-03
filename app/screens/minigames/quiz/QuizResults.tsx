import { View, SafeAreaView, Image } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Button } from 'components/ui/button/Button';
import { Title } from 'components/ui/typography';
import { DefaultBackground } from 'components/background/DefaultBackground';
import { Header } from 'components/ui/header/Header';

// ADIÇÃO: Importar tipos de navegação
import { RootStackParamList } from '../../navigation';

type QuizResultsRouteProp = RouteProp<RootStackParamList, 'QuizResults'>;
type QuizResultsNavigationProp = StackNavigationProp<RootStackParamList, 'QuizResults'>;

const QuizResults = () => {
	const navigation = useNavigation<QuizResultsNavigationProp>();
	const route = useRoute<QuizResultsRouteProp>();

	const { score, totalQuestions } = route.params;

	const handleBackToChat = () => {
		// Navegar de volta para Minigames ou Chat
		navigation.navigate('Minigames');
	};

	return (
		<DefaultBackground>
			<SafeAreaView className="flex-1">
				<Header title="RESULTADO" showBack />

				<View className="flex-1 justify-center items-center px-6">

					<View className="flex-1 justify-center items-center">

						<Title
							size="lg"
							weight="bold"
							className="text-blue-300 text-center mb-2"
						>
							Você acertou
						</Title>

						<Title
							size="xl"
							weight="bold"
							className="text-blue-300 text-center mb-12"
						>
							{score}/{totalQuestions} perguntas
						</Title>

						<View className="mb-12">
							<Image
								source={require('../../../assets/trophy.png')}
								className="w-40 h-40"
								resizeMode="contain"
							/>
						</View>

					</View>

					<View className="w-full pb-6">
						<Button
							size="md"
							variant="primary"
							radius={8}
							onPress={handleBackToChat}
						>
							Voltar ao Chat
						</Button>
					</View>

				</View>
			</SafeAreaView>
		</DefaultBackground>
	);
};

export default QuizResults;
