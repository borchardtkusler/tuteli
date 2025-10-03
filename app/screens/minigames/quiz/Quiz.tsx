import { useState } from 'react';
import { View, SafeAreaView, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Button } from 'components/ui/button/Button';
import { Subtitle } from 'components/ui/typography';
import { Body } from 'components/ui/typography';
import { DefaultBackground } from 'components/background/DefaultBackground';
import { Header } from 'components/ui/header/Header';
import { ProgressBar } from 'components/ui/progressBar/ProgressBar';
import { QuizOption } from 'components/ui/quiz/QuizOption';

// ADIÇÃO: Importar o tipo de navegação
import { RootStackParamList } from '../../navigation';

type QuizNavigationProp = StackNavigationProp<RootStackParamList, 'Quiz'>;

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

const Quiz = () => {
	const [current, setCurrent] = useState(0);
	const [selected, setSelected] = useState<number | null>(null);
	const [revealed, setRevealed] = useState(false);
	const [score, setScore] = useState(0);

	// CORREÇÃO: Tipagem correta da navegação
	const navigation = useNavigation<QuizNavigationProp>();

	const currentQuestion = QUESTIONS[current];

	const handleSelect = (idx: number) => {
		if (!revealed) setSelected(idx);
	};

	const handleConfirmButton = () => {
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
				// CORREÇÃO: Calcular score final corretamente
				let finalScore = score;
				if (currentQuestion.options[selected!].isCorrect) {
					finalScore = score + 1;
				}

				// CORREÇÃO: Navegação tipada
				navigation.navigate('QuizResults', {
					score: finalScore,
					totalQuestions: TOTAL_QUESTIONS,
				});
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
				<View className="mt-4 flex-col mx-4">
					<Body
						size="sm"
						weight="regular"
						className="mb-1 self-end text-blue-300">
						{current + 1}/{TOTAL_QUESTIONS}
					</Body>
					<ProgressBar
						value={((current + 1) / TOTAL_QUESTIONS) * 100}
					/>
				</View>

				{/* Question */}
				<View className="mx-4 mt-2 rounded-xl bg-neutrals-100 p-4 shadow-md">
					<Subtitle
						size="md"
						weight="semibold"
						className="text-center text-blue-300">
						{currentQuestion.question}
					</Subtitle>
				</View>

				{/* Options */}
				<View className="flex-1">
					<FlatList className='pt-8'
						  data={visibleOptions}
						  keyExtractor={(item, index) => index.toString()}
						  renderItem={({ item: opt, index }) => (
							  <View className="mb-1">
								  <QuizOption
									  text={opt.text}
									  explanation={
										  opt.explanation
									  }
									  isSelected={
										  selected === currentQuestion.options.indexOf(opt)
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
							  </View>
						  )}
						  ListFooterComponent={
							  <View className="mx-4 mb-8 mt-4">
								  <Button
									  size="md"
									  variant="primary"
									  radius={8}
									  disabled={
										  !revealed &&
										  selected === null
									  }
									  onPress={
										  handleConfirmButton
									  }>
									  {revealed
										  ? 'Continuar'
										  : 'Responder'}
								  </Button>
							  </View>
						  }
						  showsVerticalScrollIndicator={true}
					/>
				</View>
			</SafeAreaView>
		</DefaultBackground>
	);
};

export default Quiz;
