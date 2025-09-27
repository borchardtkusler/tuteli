import { View, FlatList } from "react-native";
import { Header } from 'components/ui/header/Header';
import { GameCard } from 'components/cards/GameCard';
import { mockMinigames } from 'components/mocks/mockMinigames';

const GameSelectionScreen = () => {
  return (
    <View className="flex-1 bg-transparent">
      {/* Header */}
      <Header title="Seleção de jogos" showBack={false} />

      {/* Lista de jogos */}
      <FlatList
        data={mockMinigames}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <GameCard name={item.name} type={item.type} />
        )}
      />
    </View>
  );
};

export { GameSelectionScreen };