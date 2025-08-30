import { Button } from 'components/ui/button/Button';
import { Book, Gamepad2, MessageSquare } from 'lucide-react-native';
import { ReactNode } from 'react';
import { View } from 'react-native';

import Logo from '../assets/logo.svg';

interface Stepper {
	icon: ReactNode;
	title: string;
	description: string;
	button: ReactNode;
}

const Onboading = () => {
	// const navigation = useNavigation();

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const stepper: Stepper[] = [
		{
			// Logo (png ou svg)
			icon: <Logo width={64} height={64} />,
			title: 'Bem-vindo ao Tuteli',
			description: 'Seu assistente de aprendizado personalizado',
			button: (
				<Button
					radius={8}
					size="md"
					variant="primary"
					onPress={() => console.log('Avançar 1')}>
					Começar
				</Button>
			),
		},
		{
			// Book icon
			icon: <Book size={48} strokeWidth={1.5} color="blue-200" />,
			title: 'Transformamos seus materiais',
			description: 'Converta PDFs e imagens em conteúdo fácil de entender.',
			button: (
				<Button
					radius={8}
					size="md"
					variant="primary"
					onPress={() => console.log('Avançar 2')}>
					Continuar
				</Button>
			),
		},
		{
			// Videogame controller
			icon: <Gamepad2 size={48} strokeWidth={1.5} color="blue-200" />,
			title: 'Aprenda jogando',
			description:
				'Quizzes e jogos interativos para fixar o conhecimento de forma divertida.',
			button: (
				<Button
					radius={8}
					size="md"
					variant="primary"
					onPress={() => console.log('Avançar 3')}>
					Explorar
				</Button>
			),
		},
		{
			// Chatbox
			icon: <MessageSquare size={48} strokeWidth={1.5} color="blue-200" />,
			title: 'Converse com a IA',
			description:
				'Nossa tutora virtual está sempre disponível para tirar dúvidas e ajudar você.',
			button: (
				<Button
					radius={8}
					size="md"
					variant="primary"
					onPress={() => console.log('Avançar 4')}>
					Conversar
				</Button>
			),
		},
	];

	return (
		<View className="flex-1 ">
			{/* Icon Component recieving stepper icon */}
			{/* Title componente recieving stepper title */}
			{/* Body componente recieving stepper description */}
		</View>
	);
};

export default Onboading;
