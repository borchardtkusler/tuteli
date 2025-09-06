import * as React from 'react';
import { View } from 'react-native';
import { Button as ButtonRP, type ButtonProps } from 'react-native-paper';
import { twMerge } from 'tailwind-merge';
import { Body } from '../typography';

type BodySize = 'xs' | 'sm' | 'md' | 'lg';

type BtnSize = 'sm' | 'md' | 'lg';
type Variant = 'primary' | 'secondary';
type Radius = 8 | 'full';

type Props = Omit<ButtonProps, 'children' | 'icon' | 'mode'> & {
	size: BtnSize;
	variant: Variant;
	radius: Radius;
	icon?: React.ComponentType<{ size?: number; color?: string }>;
	className?: string;
	children: React.ReactNode;
};

const PADDING_BY_SIZE: Record<BtnSize, string> = {
	sm: 'px-3 py-2',
	md: 'px-4 py-3',
	lg: 'px-5 py-4',
};

const BODY_SIZE_BY_BTN: Record<BtnSize, BodySize> = {
	sm: 'sm',
	md: 'md',
	lg: 'lg',
};

const ROUNDED_BY_RADIUS: Record<Radius, string> = {
	8: 'rounded-[8px]',
	full: 'rounded-full',
};

const BG_BY_VARIANT: Record<Variant, string> = {
	primary: 'bg-blue-300',
	secondary: 'bg-neutrals-200',
};
const TEXT_BY_VARIANT: Record<Variant, string> = {
	primary: 'text-white',
	secondary: 'text-neutrals-400',
};

export function Button({
	size,
	variant,
	radius,
	icon: LucideIcon,
	className,
	children,
	style,
	disabled,
	loading,
	onPress,
	...paperProps
}: Props) {
	const radiusClass = ROUNDED_BY_RADIUS[radius];
	const buttonClasses = twMerge(className, PADDING_BY_SIZE[size], TEXT_BY_VARIANT[variant]);

	return (
		<View>
			<ButtonRP
				mode="contained"
				onPress={onPress}
				disabled={disabled}
				loading={loading}
				className={twMerge(radiusClass, BG_BY_VARIANT[variant])}
				icon={
					LucideIcon
						? (p) => (
								<LucideIcon
									size={p.size}
									color={p.color}
								/>
							)
						: undefined
				}
				style={style}
				{...paperProps}>
				<Body
					className={buttonClasses}
					size={BODY_SIZE_BY_BTN[size]}
					weight={'medium'}>
					{children}
				</Body>
			</ButtonRP>
		</View>
	);
}
