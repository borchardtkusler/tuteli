import { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, ListRenderItem } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SendHorizontal } from 'lucide-react-native';

import Header from 'components/ui/header/Header';
import { Title } from 'components/ui/typography';
import { Button } from 'components/ui/button/Button';
import { TextInputField } from 'components/ui/form/TextInputField';
import { UploadAreaWithList } from 'components/uploadArea/UploadArea';
import { ShortcutCard, ShortcutItem } from 'components/ui/chat/ShortcutCard';
import { DefaultBackground } from 'components/background/DefaultBackground';

const shortcuts: ShortcutItem[] = [
	{
		title: 'Resumo Simples',
		subtitle: 'Um resumo com linguagem simples do seu material',
		onPress: () => console.log('Resumo Simples'),
	},
	{
		title: 'Mapa Mental',
		subtitle: 'Um mapa mental personalizado baseado em seu material',
		onPress: () => console.log('Mapa Mental'),
	},
];

const Home = () => {
	const navigation = useNavigation();
	const [name, setName] = useState('');
	const renderItem: ListRenderItem<ShortcutItem> = ({ item }) => (
		<View className="mr-3">
			<ShortcutCard
				title={item.title}
				subtitle={item.subtitle}
				onPress={item.onPress}
			/>
		</View>
	);

	return (
		<DefaultBackground>
			<View className="flex-1">
				<Header title="Início" />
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
					className="m-4 rounded bg-blue-500 p-4">
					<Text className="text-center text-white"> Onboarding</Text>
				</TouchableOpacity>

				{/* teste para o upload area */}
				<UploadAreaWithList style={{ maxHeight: 320, margin: 16 }} />
				<View className="px-4 py-2">
					<FlatList
						data={shortcuts}
						keyExtractor={(_, index) => index.toString()}
						renderItem={renderItem}
						horizontal
						showsHorizontalScrollIndicator={false}
						contentContainerStyle={{ padding: 16 }}
					/>
				</View>
				<TextInputField
					label="Nome"
					placeholder="Digite seu nome"
					value={name}
					onChange={setName}
					rounded
					icon={SendHorizontal}
					onIconPress={() => {
						setName('');
					}}
				/>
			</View>
		</DefaultBackground>
	);
};

export default Home;
