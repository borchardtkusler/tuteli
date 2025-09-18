import { DefaultBackground } from 'components/background/DefaultBackground';
import { Button } from 'components/ui/button/Button';
import { Header } from 'components/ui/header/Header';
import { ProgressBar } from 'components/ui/progressBar/ProgressBar';
import { Body, Title } from 'components/ui/typography';
import { WalletCards } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

const Flashcard = () => {
	const flashCard = {
		question: 'What is the capital of France?',
		answer: 'Paris',
	};
	const totalCards = 10;
	const currentCardIndex = 5;

	return (
		<DefaultBackground>
			<View className="flex-1 flex-col gap-8 px-6 pb-10">
				<Header title="Flashcard" showBack className="mb-8 text-center" />

				<View className="flex-1 flex-col items-center justify-center gap-4">
					<View className="w-full">
						<Body
							size="md"
							weight="regular"
							className="self-end">
							{totalCards} / {currentCardIndex}{' '}
						</Body>
						<ProgressBar value={50} />
					</View>
					<View className="h-full max-h-[90%] w-full rounded-2xl bg-neutrals-100 px-5 py-6 shadow-[] ">
						<View className="flex h-full justify-between">
							<View className="flex-row items-start gap-2">
								<WalletCards
									size={32}
									color="#20325D"
								/>
								<Title
									size="lg"
									weight="semibold"
									className="!text-blue-300">
									Flashcard
								</Title>
							</View>

							<View className="flex-1 items-center justify-center">
								<Body
									size="lg"
									weight="medium"
									className="text-center">
									{flashCard.question}
								</Body>
							</View>

							<Pressable
								onPress={() =>
									console.log(
										'Revelar resposta'
									)
								}
								className="mt-auto items-center">
								<Body
									size="md"
									weight="regular"
									className="mt-auto !text-blue-300">
									Revelar resposta
								</Body>
							</Pressable>
						</View>
					</View>
				</View>

				<View className="mt-6 flex-row gap-4">
					<View className="flex-1">
						<Button
							size="md"
							variant="tertiary"
							radius={8}
							onPress={() => console.log('Cancelar')}>
							Anterior
						</Button>
					</View>
					<View className="flex-1">
						<Button
							size="md"
							variant="primary"
							radius={8}
							onPress={() => console.log('Iniciar Chat')}>
							Próximo
						</Button>
					</View>
				</View>
			</View>
		</DefaultBackground>
	);
};

export default Flashcard;
