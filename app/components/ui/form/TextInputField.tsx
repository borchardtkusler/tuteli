import React from 'react';
import { View, Text } from 'react-native';
import { TextInput } from 'react-native-paper';
import type { LucideIcon } from 'lucide-react-native';

import { Body } from '../typography/Body';

type Props = {
	value: string;
	onChange: (text: string) => void;
	label?: string;
	placeholder?: string;
	error?: string;
	className?: string;
	keyboardType?: React.ComponentProps<typeof TextInput>['keyboardType'];
	rounded?: boolean;
	icon?: LucideIcon;
	onIconPress?: () => void;
};

const TextInputField = ({
	label,
	value,
	onChange,
	placeholder,
	error,
	className,
	keyboardType = 'default',
	rounded = false,
	icon: Icon,
	onIconPress
}: Props) => {
	return (
		<View className={className}>
			{label && (
				<Body size="sm" weight="medium" className="mb-2 text-neutral-700">
					{label}
				</Body>
			)}
			<TextInput
				mode="outlined"
				value={value}
				onChangeText={onChange}
				placeholder={placeholder}
				keyboardType={keyboardType}
				style={{ height: 54 }}
				contentStyle={{ fontSize: 16, paddingHorizontal: 16 }}
				outlineStyle={{ borderRadius: rounded ? 24 : 8 }}
				outlineColor="#FFFFFF"
				placeholderTextColor="#757575"
				activeOutlineColor="#757575"
				right={
					Icon ? (
						<TextInput.Icon
							icon={() => <Icon size={20} color={value ? '#757575' : '#BDBDBD'} />}
							onPress={onIconPress}
							disabled={!value}
						/>
					) : undefined
				}
			/>
			{error && (
				<Body size="xs" weight="regular" className="mt-1 text-red-500">
					{error}
				</Body>
			)}
		</View>
	);
};

export { TextInputField };
