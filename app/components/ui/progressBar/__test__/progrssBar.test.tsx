import { render } from '@testing-library/react-native';
import { ProgressBar } from '../ProgressBar';

jest.mock('react-native-paper', () => {
	const { View } = jest.requireActual('react-native');

	const ProgressBarMock = ({ progress, color, style }: any) => {
		return (
			<View
				testID="paper-progress"
				progress={progress}
				color={color}
				style={style}
			/>
		);
	};

	return {
		ProgressBar: ProgressBarMock,
	};
});

describe('ProgressBar (wrapper)', () => {
	it('renders without crashing', () => {
		const { getByTestId } = render(<ProgressBar value={50} />);
		expect(getByTestId('progressbar')).toBeTruthy();
		expect(getByTestId('paper-progress')).toBeTruthy();
	});

	it('uses accessibilityRole="progressbar" and correct accessibilityValue', () => {
		const { getByTestId } = render(<ProgressBar value={42} />);
		const wrapper = getByTestId('progressbar');

		expect(wrapper.props.accessibilityRole).toBe('progressbar');
		expect(wrapper.props.accessibilityValue).toEqual({
			now: 42,
			min: 0,
			max: 100,
		});
	});

	it('clamps value: <0 → 0, >100 → 1, NaN → 0', () => {
		const { getByTestId, rerender } = render(<ProgressBar value={-10} />);
		let paper = getByTestId('paper-progress');
		expect(paper.props.progress).toBe(0);

		rerender(<ProgressBar value={150} />);
		paper = getByTestId('paper-progress');
		expect(paper.props.progress).toBe(1);

		rerender(<ProgressBar value={NaN} />);
		paper = getByTestId('paper-progress');
		expect(paper.props.progress).toBe(0);
	});

	it('converts percentage correctly: 45 → 0.45', () => {
		const { getByTestId } = render(<ProgressBar value={45} />);
		const paper = getByTestId('paper-progress');
		expect(paper.props.progress).toBeCloseTo(0.45, 5);
	});

	it('applies expected utility classes to the wrapper', () => {
		const { getByTestId } = render(<ProgressBar value={10} />);
		const wrapper = getByTestId('progressbar');

		const cls: string = wrapper.props.className ?? '';
		expect(cls).toContain('w-full');
		expect(cls).toContain('h-5');
		expect(cls).toContain('rounded-full');
		expect(cls).toContain('bg-neutrals-100');
		expect(cls).toContain('overflow-hidden');
	});

	it('sets inner style to occupy full height and rounded borders', () => {
		const { getByTestId } = render(<ProgressBar value={70} />);
		const paper = getByTestId('paper-progress');

		const style = Array.isArray(paper.props.style)
			? Object.assign({}, ...paper.props.style)
			: paper.props.style || {};

		expect(style.height).toBe('100%');
		expect(style.backgroundColor).toBe('transparent');
		expect(style.borderRadius).toBe(9999);
	});
});
