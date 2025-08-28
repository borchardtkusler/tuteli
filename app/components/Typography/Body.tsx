import { Text as RNText, TextProps } from 'react-native';
import { ReactNode } from 'react';
import { clsx } from 'clsx';

type Weight = 'regular' | 'medium' | 'semibold' | 'bold';
type Size = 'body-lg' | 'body-md' | 'body-sm' | 'body-xs';

const SIZE_CLASS: Record<Size, string> = {
	'body-lg': 'text-body-lg',
	'body-md': 'text-body-md',
	'body-sm': 'text-body-sm',
	'body-xs': 'text-body-xs',
};

const FONT_MAP: Record<Weight, string> = {
	regular: 'HindMadurai-Regular',
	medium: 'HindMadurai-Medium',
	semibold: 'HindMadurai-SemiBold',
	bold: 'HindMadurai-Bold',
};

type Props = TextProps & {
	weight?: Weight;
	size?: Size;
	className?: string;
	children: ReactNode;
};

export function Body({
	weight = 'regular',
	size = 'body-md',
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
