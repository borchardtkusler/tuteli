import { useNavigation } from '@react-navigation/native';
import { DefaultBackground } from 'components/background/DefaultBackground';
import { Header } from 'components/ui/header/Header';
import { Body, Title } from 'components/ui/typography';
import { Brain, X as IconX, Info, LucideIcon, WalletCards } from 'lucide-react-native';
import { useEffect, useMemo, useState } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import Animated, {
	interpolate,
	useAnimatedStyle,
	useSharedValue,
	withTiming,
} from 'react-native-reanimated';

interface Minigame {
	name: string;
	instructions: string;
	type: 'quiz' | 'flashcards';
	icon: LucideIcon;
}

const mockMinigames: Minigame[] = [
	{
		name: 'Quiz',
		instructions:
			'O quiz apresenta uma sequência de perguntas de múltipla escolha, onde o jogador deve selecionar a alternativa correta. Seu objetivo é testar conhecimentos de forma dinâmica, fornecendo feedback imediato sobre cada resposta.',
		type: 'quiz',
		icon: Brain,
	},
	{
		name: 'Flashcards',
		instructions:
			'O flashcard utiliza cartas com perguntas de um lado e respostas do outro. O jogador interage revelando as respostas e revisando conceitos, facilitando a memorização e o aprendizado ativo.',
		type: 'flashcards',
		icon: WalletCards,
	},
];

const redirectPage: Record<Minigame['type'], string> = {
	flashcards: 'Flashcard',
	quiz: 'Quiz',
};

const ANIM_DURATION = 500;

function MinigamesCard({
	item,
	onNavigate,
	onOpen,
	onClose,
}: {
	item: Minigame;
	onNavigate: (route: string) => void;
	onOpen?: () => void;
	onClose?: () => void;
}) {
	const [isOpen, setIsOpen] = useState(false);
	const rotate = useSharedValue(0);

	useEffect(() => {
		rotate.value = withTiming(isOpen ? 180 : 0, { duration: ANIM_DURATION });
	}, [isOpen, rotate]);

	const frontStyle = useAnimatedStyle(() => ({
		transform: [
			{ perspective: 1000 },
			{ rotateY: `${interpolate(rotate.value, [0, 180], [0, 180])}deg` },
		],
		backfaceVisibility: 'hidden',
		zIndex: isOpen ? 0 : 10,
	}));

	const backStyle = useAnimatedStyle(() => ({
		transform: [
			{ perspective: 1000 },
			{ rotateY: `${interpolate(rotate.value, [0, 180], [180, 360])}deg` },
		],
		backfaceVisibility: 'hidden',
		position: 'absolute',
		inset: 0 as any,
		zIndex: isOpen ? 10 : 0,
	}));

	const Icon = item.icon;

	const handleOpen = () => {
		setIsOpen(true);
		onOpen?.();
	};

	const handleClose = () => {
		setIsOpen(false);
		onClose?.();
	};

	return (
		<View className="relative mx-2 mb-6">
			<Animated.View
				style={frontStyle}
				className="absolute inset-0 rounded-2xl bg-neutrals-100 shadow"
				pointerEvents={isOpen ? 'none' : 'auto'}>
				<TouchableOpacity
					activeOpacity={0.9}
					className="flex-1 items-center justify-center rounded-2xl p-6"
					onPress={() => onNavigate(redirectPage[item.type])}>
					<View className="mb-4">
						<Icon
							size={130}
							color="#DE493B"
							strokeWidth={0.5}
						/>
					</View>

					<Title
						size="lg"
						weight="semibold"
						className="mb-2 text-center text-warm-100">
						{item.name}
					</Title>

					<TouchableOpacity
						className="absolute right-4 top-4"
						onPress={handleOpen}
						hitSlop={{
							top: 8,
							bottom: 8,
							left: 8,
							right: 8,
						}}>
						<Info size={24} color="#DE493B" />
					</TouchableOpacity>
				</TouchableOpacity>
			</Animated.View>

			<Animated.View
				style={backStyle}
				className="rounded-2xl bg-neutrals-100 shadow"
				pointerEvents={isOpen ? 'auto' : 'none'}>
				<TouchableOpacity
					activeOpacity={1}
					className="flex-1 rounded-2xl px-5 py-4"
					onPress={handleClose}>
					<View className="mb-4 flex-row items-center justify-between">
						<View className="flex-row items-center gap-3">
							<Icon
								size={32}
								color="#DE493B"
								strokeWidth={1.5}
							/>
							<Title
								size="lg"
								weight="semibold"
								className="text-warm-100">
								{item.name}
							</Title>
						</View>

						<IconX size={24} color="#DE493B" />
					</View>

					<Body size="md" weight="medium" className="text-start">
						{item.instructions}
					</Body>
				</TouchableOpacity>
			</Animated.View>

			<View className="rounded-2xl bg-transparent p-6 opacity-0">
				<View className="h-[220px]" />
			</View>
		</View>
	);
}

const Minigames = () => {
	const navigation = useNavigation<any>();
	const data = useMemo(() => mockMinigames, []);

	return (
		<DefaultBackground>
			<View className="flex-1 bg-transparent px-6">
				<Header
					title="Seleção de jogos"
					showBack
					onBackPress={() => navigation.navigate('Chat')}
				/>

				<View className="my-auto flex">
					<FlatList
						data={data}
						keyExtractor={(item) => item.type}
						contentContainerStyle={{ paddingVertical: 8 }}
						renderItem={({ item }) => (
							<MinigamesCard
								item={item}
								onNavigate={(route) =>
									navigation.navigate(route)
								}
							/>
						)}
					/>
				</View>
			</View>
		</DefaultBackground>
	);
};

export default Minigames;
