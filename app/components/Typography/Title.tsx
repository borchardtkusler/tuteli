import { Text as RNText, TextProps } from 'react-native';
import { ReactNode } from 'react';
import { clsx } from 'clsx';

type Weight = 'regular' | 'medium' | 'semibold' | 'bold';
type Size = 'title-xl' | 'title-lg' | 'title-md' | 'title-sm';

const SIZE_CLASS: Record<Size, string> = {
	'title-xl': 'text-title-xl',
	'title-lg': 'text-title-lg',
	'title-md': 'text-title-md',
	'title-sm': 'text-title-sm',
};

const FONT_MAP: Record<Weight, string> = {
	regular: 'Montserrat-Regular',
	medium: 'Montserrat-Medium',
	semibold: 'Montserrat-SemiBold',
	bold: 'Montserrat-Bold',
};

type Props = TextProps & {
	weight?: Weight;
	size?: Size;
	className?: string;
	children: ReactNode;
};

export function Title({
	weight = 'bold',
	size = 'title-md',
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
