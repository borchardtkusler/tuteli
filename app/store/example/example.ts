import { create } from 'zustand';

interface SimpleState {
	count: number;
	increment: () => void;
}

export const useSimpleStore = create<SimpleState>((set) => ({
	count: 0,
	increment: () => set((state) => ({ count: state.count + 1 })),
}));
