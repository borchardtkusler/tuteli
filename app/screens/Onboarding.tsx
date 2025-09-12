import { useState } from 'react';
import { Image, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Book, ChevronRight, Gamepad2, MessageSquare } from 'lucide-react-native';

import { Button } from 'components/ui/button/Button';
import { Body, Title } from 'components/ui/typography';
import { DefaultBackground } from 'components/background/DefaultBackground';

const Logo = require('../assets/logo.png');

interface Stepper {
	icon: React.ReactNode;
	title: React.ReactNode;
	description: React.ReactNode;
	button: React.ReactNode;
}

const Onboarding = () => {
	const navigation = useNavigation();
	const [currentStep, setCurrentStep] = useState(0);

	const handleNext = () => {
		if (currentStep < stepper.length - 1) setCurrentStep((s) => s + 1);
		else console.log('Onboarding finalizado');
	};

	const stepper: Stepper[] = [
		{
			icon: <Image source={Logo} className="h-48 w-48" />,
			title: (
				<Title size="lg" weight="bold" className="text-center">
					Bem-vindo ao Tuteli!
				</Title>
			),
			description: (
				<Body size="lg" weight="regular" className="text-center">
					Seu assistente de aprendizado personalizado.
				</Body>
			),
			button: (
				<Button radius={8} size="lg" variant="primary" onPress={handleNext}>
					Começar
				</Button>
			),
		},
		{
			icon: <Book size={128} strokeWidth={1.5} color="#3891A6" />,
			title: (
				<Title size="md" weight="semibold" className="text-center">
					Transformamos seus materiais
				</Title>
			),
			description: (
				<Body size="md" weight="regular" className="text-center">
					Converta PDFs e imagens em conteúdo fácil de entender.
				</Body>
			),
			button: (
				<Button radius={8} size="lg" variant="primary" onPress={handleNext}>
					<View className="flex-row items-center gap-2">
						<Text className="font-semibold text-white">
							Próximo
						</Text>
						<ChevronRight size={20} color="white" />
					</View>
				</Button>
			),
		},
		{
			icon: <Gamepad2 size={128} strokeWidth={1.5} color="#3891A6" />,
			title: (
				<Title size="md" weight="semibold" className="text-center">
					Aprenda jogando
				</Title>
			),
			description: (
				<Body size="md" weight="regular" className="text-center">
					Quizzes e jogos interativos para fixar o conhecimento de
					forma divertida.
				</Body>
			),

			button: (
				<Button radius={8} size="lg" variant="primary" onPress={handleNext}>
					<View className="flex-row items-center gap-2">
						<Text className="font-semibold text-white">
							Próximo
						</Text>
						<ChevronRight size={20} color="white" />
					</View>
				</Button>
			),
		},
		{
			icon: <MessageSquare size={128} strokeWidth={1.5} color="#3891A6" />,
			title: (
				<Title size="md" weight="semibold" className="text-center">
					Converse com a IA
				</Title>
			),
			description: (
				<Body size="md" weight="regular" className="text-center">
					Nossa tutora virtual está sempre disponível para tirar
					dúvidas e ajudar você.
				</Body>
			),
			button: (
				<Button
					radius={8}
					size="md"
					variant="primary"
					onPress={() => navigation.navigate('Home' as never)}>
					Vamos começar!
				</Button>
			),
		},
	];

	const { icon, title, description, button } = stepper[currentStep];

	const renderPaginationDots = () => (
		<View className="flex-row items-center justify-center">
			{stepper.map((_, index) => (
				<View
					key={index}
					className={`mx-1 h-4 w-4 rounded-full ${
						index === currentStep
							? 'bg-blue-300'
							: 'bg-gray-400'
					}`}
				/>
			))}
		</View>
	);

	return (
		<DefaultBackground>
			<View className="flex-1 items-center justify-center">
				<View className="flex w-full max-w-md flex-col items-center justify-center gap-14 px-8">
					<View className="flex flex-col items-center justify-center gap-4">
						{icon}
						{title}
					</View>

					{description}

					<View className="flex w-full flex-col gap-6">
						{currentStep > 0 && renderPaginationDots()}

						{button}
					</View>
				</View>
			</View>
		</DefaultBackground>
	);
};

export default Onboarding;
