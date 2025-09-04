import React from "react";
import { View, Text, TouchableOpacity, SafeAreaView } from "react-native";
import { ArrowLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";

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
          marginTop: 30,
          marginLeft: 10,
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 16,
          paddingVertical: 12,
          backgroundColor: "transparent",
        }}
      >
        {showBack && (
          <TouchableOpacity onPress={handleBack} style={{ marginRight: 12 }}>
            <ArrowLeft color={color} size={30} />
          </TouchableOpacity>
        )}
        <Text
          style={{
            color: color,
            fontSize: 24,
            fontWeight: "bold",
            flex: 1,
          }}
          numberOfLines={1}
        >
          {title}
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default Header;