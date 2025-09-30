import { useNavigation } from '@react-navigation/native';
import { DefaultBackground } from 'components/background/DefaultBackground';
import { Header } from 'components/ui/header/Header';
import { Title } from 'components/ui/typography';
import { Brain, Info, WalletCards } from 'lucide-react-native';
import { FlatList, TouchableOpacity, View } from 'react-native';

interface Minigame {
	id: string;
	name: string;
	instructions: string;
	type: 'quiz' | 'flashcard';
}

const mockMinigames: Minigame[] = [
	{
		id: '1',
		name: 'Quiz',
		instructions:
			'O quiz apresenta uma sequência de perguntas de múltipla escolha, onde o jogador deve selecionar a alternativa correta. Seu objetivo é testar conhecimentos de forma dinâmica, fornecendo feedback imediato sobre cada resposta.¸',
		type: 'quiz',
	},
	{
		id: '2',
		name: 'Flashcards',
		instructions:
			'O flashcard utiliza cartas com perguntas de um lado e respostas do outro. O jogador interage revelando as respostas e revisando conceitos, facilitando a memorização e o aprendizado ativo.',
		type: 'flashcard',
	},
];

const redirectPage: Record<Minigame['type'], string> = {
	flashcard: 'Flashcard',
	quiz: 'Quiz',
};

const Minigames = () => {
	const navigation = useNavigation();

	const renderIcon = (type: Minigame['type']) => {
		if (type === 'quiz') {
			return <Brain size={130} color="#DE493B" strokeWidth={0.5} />;
		} else return <WalletCards size={130} color="#DE493B" strokeWidth={0.5} />;
	};

	return (
		<DefaultBackground>
			<View className="flex-1 bg-transparent px-4 py-3">
				<Header title="Seleção de jogos" showBack />

				<View className="my-auto flex">
					<FlatList
						data={mockMinigames}
						renderItem={({ item }) => (
							<TouchableOpacity
								className="mx-2 mb-6 flex-1 items-center justify-center rounded-2xl bg-neutrals-100 p-6 shadow"
								onPress={() => {
									navigation.navigate(
										redirectPage[
											item.type
										]
									);
								}}>
								<View className="mb-4">
									{renderIcon(item.type)}
								</View>

								<Title
									size="lg"
									weight="semibold"
									className="mb-2 text-center text-warm-100">
									{item.name}
								</Title>

								<TouchableOpacity
									className="absolute right-4 top-4"
									onPress={() =>
										alert(
											item.instructions
										)
									}>
									<Info
										size={24}
										color="#DE493B"
									/>
								</TouchableOpacity>
							</TouchableOpacity>
						)}
					/>
				</View>
			</View>
		</DefaultBackground>
	);
};

export default Minigames;
