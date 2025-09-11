import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Title } from 'components/ui/typography';
import { Button } from 'components/ui/button/Button';
import { UploadAreaWithList } from 'components/uploadArea/UploadArea';
import Header from 'components/ui/header/Header';

const Home = () => {
	const navigation = useNavigation();

	return (
		<View className="flex-1 bg-gray-100">
			<Header title="Início" />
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

			{/* teste para o upload area */}
			<UploadAreaWithList
				style={{ maxHeight: 320, margin: 16 }}
			/>
		</View>
	);
};

export default Home;
