import * as React from 'react';
import { View } from 'react-native';
import { ProgressBar as ProgressRP } from 'react-native-paper';

type Props = {
	value: number;
};

function clamp01(n: number) {
	if (isNaN(n)) return 0;
	if (n < 0) return 0;
	if (n > 100) return 1;
	return n / 100;
}

export function ProgressBar({ value }: Props) {
	const progress = clamp01(value);

	return (
		<View
			className="h-5 w-full overflow-hidden rounded-full bg-neutrals-100"
			accessibilityRole="progressbar"
			accessibilityValue={{ now: Math.round(progress * 100), min: 0, max: 100 }}
			testID="progressbar">
			<ProgressRP
				progress={progress}
				color="#20325D"
				style={{
					height: '100%',
					backgroundColor: 'transparent',
					borderRadius: 9999,
				}}
			/>
		</View>
	);
}
