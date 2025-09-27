import { useState } from 'react';
import { View, SafeAreaView, TouchableOpacity, Text } from 'react-native';
import { Header } from 'components/ui/header/Header';
import { QuizOption } from 'components/ui/quiz/QuizOption';

const options = [
	{
		text: 'Opção A (correta)',
		explanation:
			'Explicação da resposta correta. baita explicação grande baita explicação grandebaita explicação grandebaita explicação grandebaita explicação grandebaita explicação grandebaita explicação grandebaita explicação grandebaita explicação grandebaita explicação grande',
		isCorrect: true,
	},
	{
		text: 'Opção B (incorreta)',
		explanation: null,
		isCorrect: false,
	},
	{
		text: 'Opção C (incorreta)',
		explanation: null,
		isCorrect: false,
	},
	{
		text: 'Opção D (incorreta)',
		explanation: null,
		isCorrect: false,
	},
];

const QuizOptionTest = () => {
	const [selected, setSelected] = useState<number | null>(null);
	const [revealed, setRevealed] = useState(false);

	const handleSelect = (idx: number) => {
		if (!revealed) setSelected(idx);
	};

	const handleConfirm = () => {
		if (selected !== null) setRevealed(true);
	};

	let visibleOptions = options;
	if (revealed && selected !== null && !options[selected].isCorrect) {
		visibleOptions = options.filter((opt, idx) => opt.isCorrect || idx === selected);
	}

	return (
		<SafeAreaView style={{ flex: 1, backgroundColor: '#e0f2fe' }}>
			<Header title="Teste QuizOption" showBack className="mt-12" />
			<View style={{ flex: 1, paddingTop: 10 }}>
				{visibleOptions.map((opt, idx) => (
					<View key={idx} style={{ marginBottom: 12 }}>
						<QuizOption
							text={opt.text}
							explanation={opt.explanation}
							isSelected={
								selected === options.indexOf(opt)
							}
							isCorrect={opt.isCorrect}
							revealed={revealed}
							onPress={() =>
								handleSelect(options.indexOf(opt))
							}
							editable={!revealed}
						/>
					</View>
				))}
				<TouchableOpacity
					onPress={handleConfirm}
					disabled={revealed || selected === null}
					style={{
						backgroundColor:
							revealed || selected === null
								? '#ccc'
								: '#22336a',
						padding: 16,
						borderRadius: 8,
						alignItems: 'center',
						marginTop: 24,
					}}>
					<Text style={{ color: '#fff', fontSize: 18 }}>
						Confirmar resposta
					</Text>
				</TouchableOpacity>
			</View>
		</SafeAreaView>
	);
};

export default QuizOptionTest;
