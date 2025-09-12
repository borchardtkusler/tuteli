import { Text } from 'react-native';
import { render, screen, fireEvent } from '@testing-library/react-native';

import { Button } from '../Button';

const Icon = () => <Text testID="icon" />;

describe('Button', () => {
	it('renders children and forwards testID/role', () => {
		render(
			<Button
				size="md"
				variant="primary"
				radius={8}
				onPress={() => {}}
				testID="btn"
				accessibilityRole="button">
				Sign in
			</Button>
		);
		expect(screen.getByText('Sign in')).toBeTruthy();
		expect(screen.getByTestId('btn')).toBeTruthy();
	});

	it('calls onPress when enabled', () => {
		const onPress = jest.fn();
		render(
			<Button
				size="md"
				variant="primary"
				radius={8}
				onPress={onPress}
				testID="btn">
				Continue
			</Button>
		);
		fireEvent.press(screen.getByTestId('btn'));
		expect(onPress).toHaveBeenCalledTimes(1);
	});

	it('does not call onPress when disabled', () => {
		const onPress = jest.fn();
		render(
			<Button
				size="md"
				variant="secondary"
				radius="full"
				onPress={onPress}
				disabled
				testID="btn">
				Continue
			</Button>
		);
		fireEvent.press(screen.getByTestId('btn'));
		expect(onPress).not.toHaveBeenCalled();
	});

	it('renders icon when provided and omits when not', () => {
		const { rerender, queryByTestId } = render(
			<Button
				size="md"
				variant="primary"
				radius={8}
				onPress={() => {}}
				icon={Icon}>
				With icon
			</Button>
		);
		expect(screen.getByTestId('icon')).toBeTruthy();

		rerender(
			<Button size="md" variant="primary" radius={8} onPress={() => {}}>
				Without icon
			</Button>
		);
		expect(queryByTestId('icon')).toBeNull();
	});

	it('accepts loading prop', () => {
		render(
			<Button size="md" variant="primary" radius={8} loading onPress={() => {}}>
				Loading
			</Button>
		);
		expect(screen.getByText('Loading')).toBeTruthy();
	});
});
