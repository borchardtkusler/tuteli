import React from "react";
import { View, Text, TouchableOpacity, SafeAreaView } from "react-native";
import { ArrowLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { Title } from "components/ui/typography/Title";

type HeaderProps = {
  title: string;
  showBack?: boolean;
  onBackPress?: () => void;
  color?: string;
};

const Header: React.FC<HeaderProps> = ({
  title,
  showBack = false,
  onBackPress,
  color = "#2F3640",
}) => {
  const navigation = useNavigation();

  const handleBack = onBackPress || (() => navigation.goBack());

  return (
    <SafeAreaView>
      <View
        style={{
          marginTop: 40,
          marginLeft: 20,
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "transparent",
        }}
      >
        {showBack && (
          <TouchableOpacity onPress={handleBack} style={{ marginRight: 12 }}>
            <ArrowLeft color={color} size={30} />
          </TouchableOpacity>
        )}
        <Title
          size="lg"
          weight="semibold"
          style={{ color, flex: 1 }}
          numberOfLines={1}
        >
          {title}
        </Title>
      </View>
    </SafeAreaView>
  );
};

export default Header;