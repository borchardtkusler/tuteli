import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Title } from 'components/ui/typography';
import { Button } from 'components/ui/button/Button';

const Home = () => {
	const navigation = useNavigation();

	return (
		<View className="flex-1 ">
			<Title className="m-4 text-center" size="lg" weight="bold">
				Home Screen
			</Title>
			<View className="m-4 flex">
				<Button
					radius={8}
					size="md"
					variant="primary"
					onPress={() => alert('Button Pressed!')}>
					Componente de botão
				</Button>
			</View>
			<TouchableOpacity
					onPress={() => navigation.navigate('About' as never)}
						className="m-4 rounded bg-green-500 p-4">
						<Text className="text-center text-white">Ir para sobre</Text>
						</TouchableOpacity>
		
		      {/* Botão para testar o Onboarding */}
      		<TouchableOpacity
        			onPress={() => navigation.navigate('Onboarding' as never)}
        				className="m-4 rounded bg-blue-500 p-4"
      					><Text className="text-center text-white"> Onboarding</Text>
      						</TouchableOpacity>
    						</View>
	);
};

export default Home;
