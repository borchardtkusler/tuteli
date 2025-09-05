import { View, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Title } from 'components/ui/typography';
import { Button } from 'components/ui/button/Button'
import { Text } from 'components/ui/text/Text';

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
			<Text className="m-4 text-center text-gray-700">
				Este é um exemplo de tela inicial usando componentes personalizados.
			</Text>
			<Text className="m-4 text-center text-gray-700">
				Clique no botão abaixo para navegar para a tela Sobre.
			</Text>
			<TouchableOpacity
				onPress={() => navigation.navigate('About' as never)}
				className="m-4 rounded bg-green-500 p-4">
				<Text className="text-center text-white">Ir para sobre</Text>
			</TouchableOpacity>
		</View>
	);
};

export default Home;
