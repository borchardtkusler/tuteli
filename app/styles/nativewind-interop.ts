import { cssInterop } from 'nativewind';
import { Button, ProgressBar as PaperProgressBar } from 'react-native-paper';

cssInterop(Button, {
	className: { target: 'style' },
	contentClassName: { target: 'contentStyle' },
	labelClassName: { target: 'labelStyle' },
});

cssInterop(PaperProgressBar, {
	className: { target: 'style' },
});
