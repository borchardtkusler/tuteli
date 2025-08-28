import { Text as RNText, TextProps } from 'react-native';
import { ReactNode } from 'react';
import { clsx } from 'clsx';

type Weight = 'regular' | 'medium' | 'semibold' | 'bold';
type Size = 'subtitle-lg' | 'subtitle-md' | 'subtitle-sm';

const SIZE_CLASS: Record<Size, string> = {
	'subtitle-lg': 'text-subtitle-lg',
	'subtitle-md': 'text-subtitle-md',
	'subtitle-sm': 'text-subtitle-sm',
};

const FONT_MAP: Record<Weight, string> = {
	regular: 'Lora-Regular',
	medium: 'Lora-Medium',
	semibold: 'Lora-SemiBold',
	bold: 'Lora-Bold',
};

type Props = TextProps & {
	weight?: Weight;
	size?: Size;
	className?: string;
	children: ReactNode;
};

export function Subtitle({
	weight = 'semibold',
	size = 'subtitle-md',
	className,
	style,
	children,
	...rest
}: Props) {
	const fontFamily = FONT_MAP[weight];
	return (
		<RNText
			{...rest}
			className={clsx(SIZE_CLASS[size], className)}
			style={[{ fontFamily }, style]}>
			{children}
		</RNText>
	);
}
