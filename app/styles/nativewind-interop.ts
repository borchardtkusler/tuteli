import { cssInterop } from 'nativewind';
import { Button } from 'react-native-paper';

cssInterop(Button, {
	className: { target: 'style' },
	contentClassName: { target: 'contentStyle' },
	labelClassName: { target: 'labelStyle' },
});
