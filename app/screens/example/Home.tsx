import { View, FlatList, ListRenderItem } from 'react-native';
import { ShortcutCard, ShortcutItem } from 'components/ui/chat/ShortcutCard';

const shortcuts: ShortcutItem[] = [
	{
		title: "Resumo Simples",
		subtitle: "Um resumo com linguagem simples do seu material",
		onPress: () => console.log("Resumo Simples")
	},
	{
		title: "Mapa Mental",
		subtitle: "Um mapa mental personalizado baseado em seu material",
		onPress: () => console.log("Mapa Mental")
	},
];

const Home = () => {
	const renderItem: ListRenderItem<ShortcutItem> = ({ item }) => (
		<View className="mr-3">
			<ShortcutCard title={item.title} subtitle={item.subtitle} onPress={item.onPress} />
		</View>
	);

	return (
		<View className="flex-1 bg-gray-100">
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
		</View>
	);
};

export default Home;
