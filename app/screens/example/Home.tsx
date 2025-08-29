import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Title } from 'components/ui/typography';
import { Button } from 'components/ui/button/Button';

const Home = () => {
	const navigation = useNavigation();

	return (
		<View className="flex-1 bg-gray-100">
			<Title className="m-4 text-center" size="lg" weight="bold">
				Home Screen
			</Title>
			<Button
				radius={8}
				size="md"
				variant="primary"
				onPress={() => alert('Button Pressed!')}>
				Componente de botão
			</Button>
			<TouchableOpacity
				onPress={() => navigation.navigate('About' as never)}
				className="m-4 rounded bg-green-500 p-4">
				<Text className="text-center text-white">Ir para sobre</Text>
			</TouchableOpacity>
		</View>
	);
};

export default Home;
