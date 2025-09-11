import { useNavigation } from '@react-navigation/native';
import { View, Text, TouchableOpacity } from 'react-native';
import Header from 'components/ui/header/Header';

const About = () => {
	const navigation = useNavigation();

	return (
		<View className="flex-1 bg-gray-100">
			<Header
				title="About"
				showBack={true}
				color="#2F3640"
			/>
			<View className="flex-1 items-center justify-center">
				<Text className="mb-4 text-2xl">About</Text>
				<TouchableOpacity
					onPress={() => navigation.goBack()}
					className="rounded bg-red-500 p-4">
					<Text className="text-white">Voltar</Text>
				</TouchableOpacity>
			</View>
		</View>
	);
};

export default About;
