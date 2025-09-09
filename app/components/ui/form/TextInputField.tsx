import React from 'react';
import { View, Text } from 'react-native';
import { TextInput } from 'react-native-paper';
import type { LucideIcon } from 'lucide-react-native';

type Props = {
	value: string;
	onChange: (text: string) => void;
	label?: string;
	placeholder?: string;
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
	keyboardType = 'default',
	rounded = false,
	icon: Icon,
	onIconPress
}: Props) => {
	return (
		<View className="mx-4">
			<Text className="mb-4 text-lg font-semibold text-[#2F3640]">{label}</Text>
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
		</View>
	);
};

export { TextInputField };
