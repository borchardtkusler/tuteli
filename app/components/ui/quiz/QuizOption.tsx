import { Pressable, View, ScrollView } from 'react-native';
import { twMerge } from 'tailwind-merge';
import { Body } from '../typography';
import Animated, { FadeIn, FadeOut, Layout, ZoomIn, ZoomOut } from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const AnimatedView = Animated.createAnimatedComponent(View);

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

const QuizOption = ({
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

	const shadow = 'shadow-lg shadow-black';
	const textColor = 'text-neutrals-900';

	return (
		<AnimatedPressable
			onPress={editable && !disabled ? onPress : undefined}
			disabled={disabled || !editable}
			className={twMerge('mb-4 rounded-xl p-4', bgColor, shadow)}
			accessibilityRole="button"
			accessibilityState={{ selected: isSelected, disabled }}
			layout={Layout.springify()}
			entering={FadeIn.duration(300)}
			exiting={FadeOut.duration(200)}>
			{/* Option Text */}
			<Body
				size="lg"
				weight="regular"
				className={twMerge(textColor)}
				numberOfLines={isSelected ? undefined : 2}
				ellipsizeMode="tail">
				{text}
			</Body>

			{/* Explanation */}
			{revealed && isCorrect && explanation && (
				<AnimatedView
					className="mt-2"
					entering={ZoomIn.duration(400).delay(200)}
					layout={Layout.springify()}>
					<ScrollView
						showsVerticalScrollIndicator={true}
						contentContainerStyle={{ flexGrow: 1 }}
						style={{ maxHeight: 80 }}
					>
						<Body size="sm" weight="regular">
							{explanation}
						</Body>
					</ScrollView>
				</AnimatedView>
			)}
		</AnimatedPressable>
	);
};

export { QuizOption };
