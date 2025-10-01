import { Pressable, View} from 'react-native';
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
			? 'bg-default-100'
			: revealed && isSelected && isCorrect
				? 'bg-success-100'
				: revealed && isSelected && !isCorrect
					? 'bg-error-100'
					: revealed && !isSelected && isCorrect
						? 'bg-success-100'
						: 'bg-neutrals-100';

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
				className={'text-center'}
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
					<Body size="sm" weight="regular">
						{explanation}
					</Body>
				</AnimatedView>
			)}
		</AnimatedPressable>
	);
};

export { QuizOption };
