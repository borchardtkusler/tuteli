import { View } from "react-native";
import { Card, TouchableRipple } from "react-native-paper";
import { Body, Title } from "../typography";

type ShortcutItem = {
	title: string;
	subtitle: string;
	onPress: () => void;
};

const ShortcutCard = ({
	title,
	subtitle,
	onPress
} : ShortcutItem) => {
	return (
		<Card className="rounded-2xl overflow-hidden bg-white w-72" elevation={2}>
			<TouchableRipple onPress={onPress}>
				<View className="p-3">
					<Title weight="bold" size="sm">
						{title}
					</Title>
					<Body weight="medium" size="sm" numberOfLines={2} className="mt-2">
						{subtitle}
					</Body>
				</View>
			</TouchableRipple>
		</Card>
	);
};

export {
	ShortcutCard,
	ShortcutItem
};