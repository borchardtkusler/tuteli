'use client';

import * as React from 'react';
import { Pressable, View } from 'react-native';
import { twMerge } from 'tailwind-merge';
import { Body } from '../typography';

type Size = 'sm' | 'md' | 'lg';

type Props = {
	size: Size;
	label: string;
	checked?: boolean;
	defaultChecked?: boolean;
	onChange?: (checked: boolean) => void;
	disabled?: boolean;
	className?: string;
	icon?: React.ReactNode;
};

export function Checkbox({
	size,
	label,
	checked: checkedProp,
	defaultChecked,
	onChange,
	disabled,
	className,
	icon,
}: Props) {
	const [internalChecked, setInternalChecked] = React.useState<boolean>(!!defaultChecked);
	const isControlled = typeof checkedProp === 'boolean';
	const checked = isControlled ? (checkedProp as boolean) : internalChecked;

	const toggle = React.useCallback(() => {
		if (disabled) return;
		const next = !checked;
		if (!isControlled) setInternalChecked(next);
		onChange?.(next);
	}, [checked, disabled, isControlled, onChange]);

	const innerContainer = 'flex-row items-center';
	const gap = size === 'lg' ? 'gap-3' : 'gap-2';

	const boxClasses = twMerge(
		'justify-center items-center',
		'border-2',
		checked ? 'border-blue-300 bg-blue-300' : 'border-neutrals-300 bg-transparent',
		disabled ? 'opacity-50' : '',
		'rounded-md'
	);

	const labelColorClass = checked ? 'text-blue-300' : 'text-blue-400';

	const containerClasses = twMerge(
		'bg-neutrals-100 rounded-lg p-4 border-2',
		checked ? 'border-blue-300' : 'border-transparent',
		className
	);

	return (
		<View className={containerClasses}>
			<Pressable
				onPress={toggle}
				disabled={disabled}
				accessibilityRole="checkbox"
				accessibilityState={{ checked, disabled }}
				className={twMerge(innerContainer, gap, className)}>
				<View
					style={{ width: 20, height: 20 }}
					className={boxClasses}></View>

				<View className="flex-row items-center gap-2">
					{icon && (
						<View className="justify-center items-center">
							{icon}
						</View>
					)}
					<Body size="lg" weight="regular" className={labelColorClass}>
						{label}
					</Body>
				</View>
			</Pressable>
		</View>
	);
}

export default Checkbox;
