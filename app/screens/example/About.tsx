import { useNavigation } from '@react-navigation/native';
import { View, Text, TouchableOpacity } from 'react-native';

const About = () => {
	const navigation = useNavigation();

	return (
		<View className="flex-1 items-center justify-center bg-gray-100">
			<Text className="mb-4 text-2xl">About</Text>
			<TouchableOpacity
				onPress={() => navigation.goBack()}
				className="rounded bg-red-500 p-4">
				<Text className="text-white">Voltar</Text>
			</TouchableOpacity>
		</View>
	);
};

export default About;
