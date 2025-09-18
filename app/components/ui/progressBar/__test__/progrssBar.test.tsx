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
	it('renderiza sem crash', () => {
		const { getByTestId } = render(<ProgressBar value={50} />);
		expect(getByTestId('progressbar')).toBeTruthy();
		expect(getByTestId('paper-progress')).toBeTruthy();
	});

	it('usa accessibilityRole="progressbar" e accessibilityValue corretos', () => {
		const { getByTestId } = render(<ProgressBar value={42} />);
		const wrapper = getByTestId('progressbar');

		expect(wrapper.props.accessibilityRole).toBe('progressbar');
		expect(wrapper.props.accessibilityValue).toEqual({
			now: 42,
			min: 0,
			max: 100,
		});
	});

	it('faz clamp do valor: <0 → 0, >100 → 1, NaN → 0', () => {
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

	it('converte porcentagem corretamente: 45 → 0.45', () => {
		const { getByTestId } = render(<ProgressBar value={45} />);
		const paper = getByTestId('paper-progress');
		expect(paper.props.progress).toBeCloseTo(0.45, 5);
	});

	it('aplica classes utilitárias esperadas no wrapper', () => {
		const { getByTestId } = render(<ProgressBar value={10} />);
		const wrapper = getByTestId('progressbar');

		const cls: string = wrapper.props.className ?? '';
		expect(cls).toContain('w-full');
		expect(cls).toContain('h-5');
		expect(cls).toContain('rounded-full');
		expect(cls).toContain('bg-neutrals-100');
		expect(cls).toContain('overflow-hidden');
	});

	it('define estilo interno para ocupar altura total e bordas arredondadas', () => {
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
