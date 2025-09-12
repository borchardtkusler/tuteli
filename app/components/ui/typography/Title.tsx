import { Text as RNText, TextProps } from 'react-native';
import { ReactNode } from 'react';
import { clsx } from 'clsx';

type Weight = 'regular' | 'medium' | 'semibold' | 'bold';
type Size = 'xl' | 'lg' | 'md' | 'sm';

const SIZE_CLASS: Record<Size, string> = {
	xl: 'text-title-xl',
	lg: 'text-title-lg',
	md: 'text-title-md',
	sm: 'text-title-sm',
};

const FONT_MAP: Record<Weight, string> = {
	regular: 'Montserrat-Regular',
	medium: 'Montserrat-Medium',
	semibold: 'Montserrat-SemiBold',
	bold: 'Montserrat-Bold',
};

type Props = TextProps & {
	weight: Weight;
	size: Size;
	className?: string;
	children: ReactNode;
};

export function Title({ weight, size, className, style, children, ...rest }: Props) {
	const fontFamily = FONT_MAP[weight];
	return (
		<RNText
			{...rest}
			className={clsx(SIZE_CLASS[size], 'text-blue-400', className)}
			style={[{ fontFamily }, style]}>
			{children}
		</RNText>
	);
}
