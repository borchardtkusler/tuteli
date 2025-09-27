import { View, TouchableOpacity } from "react-native";
import { Body } from 'components/ui/typography/Body';
import { Info, HelpCircle, Book } from "lucide-react-native";

type GameCardProps = {
  name: string;
  type: string;
};

const GameCard = ({ name, type }: GameCardProps) => {
  const renderIcon = () => {
    switch (type) {
      case "quiz":
        return <HelpCircle size={48} color="#2F3640" />;
      case "flashcard":
        return <Book size={48} color="#2F3640" />;
      default:
        return <HelpCircle size={48} color="#2F3640" />;
    }
  };

  return (
    <View className="flex-1 m-2 p-6 bg-white rounded-2xl shadow items-center justify-center">
      {/* Ícone do jogo */}
      <View className="mb-4">{renderIcon()}</View>

      {/* Nome do jogo */}
      <Body size="lg" weight="semibold" className="text-center mb-2">
        {name}
      </Body>

      {/* Botão de informações */}
      <TouchableOpacity>
        <Info size={20} color="#2F3640" />
      </TouchableOpacity>
    </View>
  );
};

export { GameCard };
