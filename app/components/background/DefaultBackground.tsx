import { ReactNode } from "react";
import { ImageBackground } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const DefaultBackground = ({ children }: { children: ReactNode }) => {
	return (
		<ImageBackground
			source={require('../../assets/background-light.png')}
			className="flex-1"
			resizeMode="cover"
		>
			<SafeAreaView className="flex-1">
				{children}
			</SafeAreaView>
		</ImageBackground>
	);
}

export { DefaultBackground }