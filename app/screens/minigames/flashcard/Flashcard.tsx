import { DefaultBackground } from 'components/background/DefaultBackground';
import { Button } from 'components/ui/button/Button';
import { Header } from 'components/ui/header/Header';
import { ProgressBar } from 'components/ui/progressBar/ProgressBar';
import { Body, Title } from 'components/ui/typography';
import { WalletCards } from 'lucide-react-native';
import React, { useMemo, useState, useEffect } from 'react';
import { Pressable, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Animated, {
	useSharedValue,
	useAnimatedStyle,
	withTiming,
	interpolate,
} from 'react-native-reanimated';

type FlashCardItem = {
	question: string;
	answer: string;
};

const ANIM_DURATION = 500;

const Flashcard = () => {
	const navigation = useNavigation<any>();

	const flashCards: FlashCardItem[] = useMemo(
		() => [
			{ question: 'What is the capital of France?', answer: 'Paris' },
			{ question: 'What is the capital of Norway?', answer: 'Oslo' },
			{ question: 'What is the capital of Germany?', answer: 'Berlin' },
			{ question: 'What is the capital of Canada?', answer: 'Vancouver' },
		],
		[]
	);

	const totalCards = flashCards.length;

	const [currentIndex, setCurrentIndex] = useState(0);

	const [isRevealed, setIsRevealed] = useState(false);

	const rotate = useSharedValue(0);

	useEffect(() => {
		rotate.value = withTiming(isRevealed ? 180 : 0, { duration: ANIM_DURATION });
	}, [isRevealed, rotate]);

	useEffect(() => {
		setIsRevealed(false);
		rotate.value = withTiming(0, { duration: 0 });
	}, [currentIndex, rotate]);

	const flipCard = () => setIsRevealed((prev) => !prev);

	const goPrev = () => {
		if (currentIndex === 0) return;
		setCurrentIndex((i) => i - 1);
	};

	const goNext = () => {
		if (currentIndex >= totalCards - 1) return;
		setCurrentIndex((i) => i + 1);
	};

	const handleFinalize = () => {
		const isLast = currentIndex === totalCards - 1;
		if (isLast) {
			navigation.navigate('Congrats');
		} else {
			goNext();
		}
	};

	const frontAnimatedStyle = useAnimatedStyle(() => ({
		transform: [
			{ perspective: 1000 },
			{ rotateY: `${interpolate(rotate.value, [0, 180], [0, 180])}deg` },
		],
		backfaceVisibility: 'hidden',
	}));

	const backAnimatedStyle = useAnimatedStyle(() => ({
		transform: [
			{ perspective: 1000 },
			{ rotateY: `${interpolate(rotate.value, [0, 180], [180, 360])}deg` },
		],
		backfaceVisibility: 'hidden',
		position: 'absolute',
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
	}));

	const cardBody = (face: 'question' | 'answer') => {
		const current = flashCards[currentIndex];
		return (
			<View className="flex h-full w-full justify-between">
				<View className="flex-row items-start gap-2">
					<WalletCards size={32} color="#20325D" />
					<Title
						size="lg"
						weight="semibold"
						className="!text-blue-300">
						Flashcard
					</Title>
				</View>

				<View className="flex-1 items-center justify-center">
					<Body size="lg" weight="medium" className="text-center">
						{face === 'question'
							? current.question
							: current.answer}
					</Body>
				</View>

				<Pressable onPress={flipCard} className="mt-auto items-center">
					<Body
						size="md"
						weight="regular"
						className="mt-auto !text-blue-300">
						{face === 'question'
							? 'Revelar resposta'
							: 'Esconder resposta'}
					</Body>
				</Pressable>
			</View>
		);
	};

	const canGoPrev = currentIndex > 0;
	const isLast = currentIndex === totalCards - 1;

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
							{currentIndex + 1} / {totalCards}
						</Body>
						<ProgressBar
							value={
								((currentIndex + 1) / totalCards) *
								100
							}
						/>
					</View>

					<View className="relative h-full max-h-[90%] w-full rounded-2xl px-5 py-6">
						{/* Frente */}
						<Animated.View
							style={frontAnimatedStyle}
							className="absolute inset-0 items-center justify-center rounded-2xl bg-neutrals-100 px-5 py-6">
							{cardBody('question')}
						</Animated.View>

						{/* Verso */}
						<Animated.View
							style={backAnimatedStyle}
							className="absolute inset-0 items-center justify-center rounded-2xl bg-neutrals-100 px-5 py-6">
							{cardBody('answer')}
						</Animated.View>
					</View>
				</View>

				<View className="mt-6 flex-row gap-4">
					<View className="flex-1">
						<Button
							size="md"
							variant="tertiary"
							radius={8}
							onPress={goPrev}
							disabled={!canGoPrev}>
							Anterior
						</Button>
					</View>
					<View className="flex-1">
						<Button
							size="md"
							variant="primary"
							radius={8}
							onPress={handleFinalize}>
							{isLast ? 'Finalizar' : 'Próximo'}
						</Button>
					</View>
				</View>
			</View>
		</DefaultBackground>
	);
};

export default Flashcard;
