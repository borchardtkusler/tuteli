import { DefaultBackground } from 'components/background/DefaultBackground';
import { Button } from 'components/ui/button/Button';
import { Header } from 'components/ui/header/Header';
import { Body, Title } from 'components/ui/typography';
import { PartyPopper } from 'lucide-react-native';
import React from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const Congrats = () => {
	const navigation = useNavigation<any>();

	const handleNewQuestions = () => {
		// TODO: Adicionar request de novas perguntas
		navigation.reset({
			index: 0,
			routes: [{ name: 'Flashcard', params: { newSession: true } }],
		});
	};

	const handleGoMenu = () => {
		// TODO: Adicionar navegação para o menu de jogos
		navigation.navigate('Upload');
	};

	return (
		<DefaultBackground>
			<View className="flex-1 px-6 pb-10">
				<Header
					title="Parabéns!"
					showBack={false}
					className="mb-8 text-center"
				/>

				<View className="flex-1 items-center justify-center gap-6">
					<PartyPopper size={128} color="#20325D" />
					<Title
						size="lg"
						weight="semibold"
						className="text-center !text-blue-300">
						Você concluiu seus flashcards!
					</Title>
					<Body size="md" weight="medium" className="text-center">
						Excelente! Quer praticar mais ou voltar ao menu?
					</Body>
				</View>

				<View className="mt-6 flex-col gap-4">
					<Button
						size="md"
						variant="primary"
						radius={8}
						onPress={handleNewQuestions}>
						Gerar novas perguntas
					</Button>

					<Button
						size="md"
						variant="secondary"
						radius={8}
						onPress={handleGoMenu}>
						Voltar ao menu
					</Button>
				</View>
			</View>
		</DefaultBackground>
	);
};

export default Congrats;
