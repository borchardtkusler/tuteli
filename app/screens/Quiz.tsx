import { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { DefaultBackground } from 'components/background/DefaultBackground';
import { Header } from 'components/ui/header/Header';
import { QuizOption } from 'components/ui/quiz/QuizOption';

const QUESTIONS = [
	{
		question: 'Qual é a capital do Brasil?',
		options: [
			{ text: 'Rio de Janeiro', explanation: null, isCorrect: false },
			{
				text: 'Brasília',
				explanation:
					'Brasília foi construída para ser a capital do Brasil.',
				isCorrect: true,
			},
			{ text: 'São Paulo', explanation: null, isCorrect: false },
			{
				text: 'Salvador',
				explanation: null,
				isCorrect: false,
			},
		],
	},
	{
		question: 'Qual é o maior planeta do sistema solar?',
		options: [
			{ text: 'Terra', explanation: null, isCorrect: false },
			{
				text: 'Júpiter',
				explanation: 'Júpiter é o maior planeta do sistema solar.',
				isCorrect: true,
			},
			{ text: 'Marte', explanation: null, isCorrect: false },
			{ text: 'Saturno', explanation: null, isCorrect: false },
		],
	},
	{
		question: 'Considerando os avanços tecnológicos da última década e o impacto na sociedade contemporânea, qual das seguintes alternativas melhor descreve a relação entre inteligência artificial e o mercado de trabalho atual?',
		options: [
			{
				text: 'A inteligência artificial substituirá completamente todos os empregos humanos dentro dos próximos 5 anos, tornando obsoleta a necessidade de força de trabalho tradicional em todos os setores da economia global',
				explanation: null,
				isCorrect: false,
			},
			{
				text: 'A IA está transformando radicalmente o mercado ao automatizar tarefas repetitivas, mas simultaneamente cria novas oportunidades e demanda por habilidades humanas como criatividade, pensamento crítico e inteligência emocional',
				explanation:
					'Esta afirmação reflete o consenso atual entre especialistas: a IA complementa rather than replace completamente o trabalho humano, automatizando tarefas rotineiras enquanto valoriza habilidades tipicamente humanas que as máquinas ainda não dominam plenamente.',
				isCorrect: true,
			},
			{
				text: 'O impacto da inteligência artificial no emprego é insignificante e temporário, representando apenas mais uma moda tecnológica que não alterará substancialmente as dinâmicas trabalhistas estabelecidas no século XX',
				explanation: null,
				isCorrect: false,
			},
			{
				text: 'Apenas países desenvolvidos serão afetados pela revolução da IA, enquanto economias emergentes permanecerão imunes às mudanças no panorama laboral devido às suas estruturas industriais distintas',
				explanation: null,
				isCorrect: false,
			},
		],
	},
];

const TOTAL_QUESTIONS = QUESTIONS.length;

// To be used in Quiz final screen to show results
export let finalScore = 0; 

const Quiz = () => {
	const [current, setCurrent] = useState(0);
	const [selected, setSelected] = useState<number | null>(null);
	const [revealed, setRevealed] = useState(false);
	const [score, setScore] = useState(0);
	const navigation = useNavigation();

	const currentQuestion = QUESTIONS[current];

	const handleSelect = (idx: number) => {
		if (!revealed) setSelected(idx);
	};

	const handleResponderOuContinuar = () => {
		if (!revealed) {
			if (selected === null) return;
			setRevealed(true);
			if (currentQuestion.options[selected].isCorrect) {
				setScore((s) => s + 1);
			}
		} else {
			if (current < TOTAL_QUESTIONS - 1) {
				setCurrent((c) => c + 1);
				setSelected(null);
				setRevealed(false);
			} else {
				finalScore = score;
				// TODO: Navigate to results screen
				// navigation.navigate('QuizResults');
			}
		}
	};

	let visibleOptions = currentQuestion.options;
	if (revealed && selected !== null) {
		visibleOptions = currentQuestion.options.filter(
			(opt, idx) => opt.isCorrect || idx === selected
		);
	}

	return (
		<DefaultBackground>
			<SafeAreaView className="flex-1">
				<Header title="QUIZ" showBack />
				{/* Progress bar */}
				<View className="mt-4 flex-row items-center justify-between px-6">
					<Text className="text-base font-semibold text-blue-900">
						{current + 1}/{TOTAL_QUESTIONS}
					</Text>
					<View className="ml-4 h-3 flex-1 overflow-hidden rounded-full bg-white">
						<View
							className="h-3 rounded-full bg-blue-900"
							style={{
								width: `${((current + 1) / TOTAL_QUESTIONS) * 100}%`,
							}}
						/>
					</View>
				</View>

				{/* Question */}
				<View className="mx-4 mb-6 mt-6 rounded-xl bg-white p-4 shadow-md">
					<Text className="text-center text-lg font-semibold text-blue-900">
						{currentQuestion.question}
					</Text>
				</View>

				{/* Options */}
				<ScrollView className="px-4">
					<View className="flex flex-col gap-1">
						{visibleOptions.map((opt, idx) => (
							<QuizOption
								key={idx}
								text={opt.text}
								explanation={opt.explanation}
								isSelected={
									selected ===
									currentQuestion.options.indexOf(
										opt
									)
								}
								isCorrect={opt.isCorrect}
								revealed={revealed}
								onPress={() =>
									handleSelect(
										currentQuestion.options.indexOf(
											opt
										)
									)
								}
								editable={!revealed}
							/>
						))}
					</View>
					<TouchableOpacity
						className={`mt-2 rounded-lg py-4 ${
							!revealed && selected === null
								? 'bg-gray-400'
								: 'bg-blue-900'
						}`}
						disabled={!revealed && selected === null}
						onPress={handleResponderOuContinuar}>
						<Text className="text-center text-lg font-semibold text-white">
							{revealed ? 'Continuar' : 'Responder'}
						</Text>
					</TouchableOpacity>
				</ScrollView>
			</SafeAreaView>
		</DefaultBackground>
	);
};

export default Quiz;
