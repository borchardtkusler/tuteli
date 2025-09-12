import { Text as RNText, TextProps } from 'react-native';
import { ReactNode } from 'react';
import { clsx } from 'clsx';

type Weight = 'regular' | 'medium' | 'semibold' | 'bold';
type Size = 'lg' | 'md' | 'sm' | 'xs';

const SIZE_CLASS: Record<Size, string> = {
	lg: 'text-body-lg',
	md: 'text-body-md',
	sm: 'text-body-sm',
	xs: 'text-body-xs',
};

const FONT_MAP: Record<Weight, string> = {
	regular: 'HindMadurai-Regular',
	medium: 'HindMadurai-Medium',
	semibold: 'HindMadurai-SemiBold',
	bold: 'HindMadurai-Bold',
};

type Props = TextProps & {
	weight: Weight;
	size: Size;
	className?: string;
	children: ReactNode;
};

export function Body({ weight, size, className, style, children, ...rest }: Props) {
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
