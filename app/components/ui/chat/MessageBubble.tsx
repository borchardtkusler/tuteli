import { View, Text } from 'react-native';
import { User } from 'lucide-react-native';
import { useTheme } from 'react-native-paper';

type MessageBubbleProps = {
	text: string;
};

const MessageBubble = ({ text }: MessageBubbleProps) => {
	const { colors } = useTheme();
	return (
		<View className="w-full flex-row justify-end gap-x-2 items-center px-4 my-1">
			<View className="bg-blue-300 max-w-[80%] rounded-t-2xl rounded-bl-2xl p-3 shadow">
				<Text className="text-neutrals-100 text-body-md">
					{text}
				</Text>
			</View>
			<View className="w-16 h-16 rounded-full items-center justify-center bg-gray-200">
				<User size={28} color={colors.onBackground} />
			</View>
		</View>
	);
};

export { MessageBubble };