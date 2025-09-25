import { Pressable, View } from 'react-native';
import { twMerge } from 'tailwind-merge';
import { Body } from '../typography';

type QuizOptionProps = {
	text: string;
	explanation?: string | null;
	isSelected: boolean;
	isCorrect: boolean;
	revealed: boolean;
	editable?: boolean;
	onPress?: () => void;
	disabled?: boolean;
};

export const QuizOption = ({
	text,
	explanation,
	isSelected,
	isCorrect,
	revealed,
	editable = true,
	onPress,
	disabled,
}: QuizOptionProps) => {
	const bgColor =
		!revealed && isSelected
			? 'bg-blue-100'
			: revealed && isSelected && isCorrect
				? 'bg-green-100'
				: revealed && isSelected && !isCorrect
					? 'bg-red-100'
					: revealed && !isSelected && isCorrect
						? 'bg-green-100'
						: 'bg-white';

	const shadow = 'shadow-lg';
	const textColor = 'text-neutrals-900';

	return (
		<Pressable
			onPress={editable && !disabled ? onPress : undefined}
			disabled={disabled || !editable}
			className={twMerge('mb-4 rounded-xl p-4', bgColor, shadow)}
			accessibilityRole="button"
			accessibilityState={{ selected: isSelected, disabled }}>
			<Body size="lg" weight="regular" className={twMerge(textColor)}>
				{text}
			</Body>
			{revealed && isCorrect && explanation && (
				<View className="mt-2">
					<Body size="sm" weight="regular">
						{explanation}
					</Body>
				</View>
			)}
		</Pressable>
	);
};

export default QuizOption;
