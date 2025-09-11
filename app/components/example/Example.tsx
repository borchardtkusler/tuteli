import { View, Text, TouchableOpacity } from 'react-native';
import { useSimpleStore } from '../../store/example/example';

const Example = () => {
	const { count, increment } = useSimpleStore();

	return (
		<View className="m-4 rounded bg-white p-4">
			<Text className="mb-4 text-center text-xl">{count}</Text>
			<TouchableOpacity onPress={increment} className="rounded bg-blue-500 p-4">
				<Text className="text-center text-white">Clique</Text>
			</TouchableOpacity>
		</View>
	);
};

export default Example;
