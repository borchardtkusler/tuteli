import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Example from '../../components/example/Example';
import { UploadAreaWithList } from 'components/uploadArea/UploadArea';

const Home = () => {
	const navigation = useNavigation();

	return (
		<View className="flex-1 bg-gray-100">
			<Text className="p-4 text-center text-2xl">Home</Text>
			<Example />

			<UploadAreaWithList />

			<TouchableOpacity
				onPress={() => navigation.navigate('About' as never)}
				className="m-4 rounded bg-green-500 p-4">
				<Text className="text-center text-white">Ir para sobre</Text>
			</TouchableOpacity>
		</View>
	);
};

export default Home;
