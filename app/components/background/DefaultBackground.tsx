import { ReactNode } from "react";
import { ImageBackground } from "react-native";

const DefaultBackground = ({ children }: { children: ReactNode }) => {
	return (
		<ImageBackground
			source={require('../../assets/background-light.png')}
			className="flex-1"
			resizeMode="cover"
		>
			{children}
		</ImageBackground>
	);
}

export { DefaultBackground }