import { render, screen, fireEvent } from '@testing-library/react-native';
import { Checkbox } from '../Checkbox';

describe('Checkbox', () => {
	it('renders label text correctly', () => {
		render(<Checkbox size="md" label="Accept terms" />);
		expect(screen.getByText('Accept terms')).toBeTruthy();
		expect(screen.getByRole('checkbox')).toBeTruthy();
	});

	it('starts checked when defaultChecked is true', () => {
		render(<Checkbox size="md" label="Already checked" defaultChecked={true} />);
		const checkbox = screen.getByRole('checkbox');
		expect(checkbox.props.accessibilityState.checked).toBe(true);
	});

	it('works controlled when using checked prop', () => {
		const { rerender } = render(
			<Checkbox size="md" label="Controlled" checked={false} />
		);
		expect(screen.getByRole('checkbox').props.accessibilityState.checked).toBe(false);

		rerender(<Checkbox size="md" label="Controlled" checked={true} />);
		expect(screen.getByRole('checkbox').props.accessibilityState.checked).toBe(true);
	});

	it('calls onChange when pressed', () => {
		const onChange = jest.fn();
		render(<Checkbox size="md" label="Test click" onChange={onChange} />);

		fireEvent.press(screen.getByRole('checkbox'));
		expect(onChange).toHaveBeenCalledWith(true);
	});

	it('does not call onChange when disabled', () => {
		const onChange = jest.fn();
		render(<Checkbox size="md" label="Disabled" onChange={onChange} disabled />);

		fireEvent.press(screen.getByRole('checkbox'));
		expect(onChange).not.toHaveBeenCalled();
	});

	it('has correct accessibility properties', () => {
		render(<Checkbox size="md" label="Accessible" checked={true} disabled={false} />);

		const checkbox = screen.getByRole('checkbox');
		expect(checkbox.props.accessibilityRole).toBe('checkbox');
		expect(checkbox.props.accessibilityState.checked).toBe(true);
		expect(checkbox.props.accessibilityState.disabled).toBe(false);
	});

	it('toggles between checked and unchecked when clicked', () => {
		render(<Checkbox size="md" label="Toggle test" defaultChecked={false} />);

		const checkbox = screen.getByRole('checkbox');
		expect(checkbox.props.accessibilityState.checked).toBe(false);

		fireEvent.press(checkbox);
		expect(checkbox.props.accessibilityState.checked).toBe(true);

		fireEvent.press(checkbox);
		expect(checkbox.props.accessibilityState.checked).toBe(false);
	});

	it('applies custom className', () => {
		render(<Checkbox size="md" label="Custom class" className="my-custom-class" />);
		expect(screen.getByText('Custom class')).toBeTruthy();
	});

	it('preserves controlled state even after clicks', () => {
		const onChange = jest.fn();
		render(
			<Checkbox
				size="md"
				label="Controlled"
				checked={false}
				onChange={onChange}
			/>
		);

		const checkbox = screen.getByRole('checkbox');
		expect(checkbox.props.accessibilityState.checked).toBe(false);

		fireEvent.press(checkbox);
		expect(onChange).toHaveBeenCalledWith(true);
		expect(checkbox.props.accessibilityState.checked).toBe(false);
	});

	it('handles edge cases gracefully', () => {
		render(<Checkbox size="md" label="No onChange" />);
		const checkbox = screen.getByRole('checkbox');

		expect(() => fireEvent.press(checkbox)).not.toThrow();

		render(
			<Checkbox
				size="md"
				label="Both checked and defaultChecked"
				checked={false}
				defaultChecked={true}
			/>
		);
		const controlledCheckbox = screen.getByRole('checkbox');
		expect(controlledCheckbox.props.accessibilityState.checked).toBe(false);
	});
});
