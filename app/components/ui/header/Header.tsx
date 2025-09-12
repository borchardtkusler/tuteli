import { View, TouchableOpacity, SafeAreaView } from "react-native";
import { ArrowLeft } from "lucide-react-native";
import { useNavigation } from "@react-navigation/native";
import { Title } from "components/ui/typography/Title";

type HeaderProps = {
	title: string;
	className?: string;
	showBack?: boolean;
	onBackPress?: () => void;
	color?: string;
};

const Header = ({
	title,
	className,
	showBack = false,
	onBackPress,
	color = "#2F3640",
} : HeaderProps) => {
	const navigation = useNavigation();

	const handleBack = onBackPress || (() => navigation.goBack());

	return (
		<SafeAreaView>
			<View className={`flex-row items-center bg-transparent ${className}`}>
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

export { Header };