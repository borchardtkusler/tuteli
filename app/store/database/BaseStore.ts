import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export interface BaseStoreState<T> {
  items: T[];
  loading: boolean;
  error: string | null;
}

export interface BaseStoreActions<T> {
  setItems: (items: T[]) => void;
  addItem: (item: T) => void;
  updateItem: (id: string, updates: Partial<T>) => void;
  removeItem: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
  reset: () => void;
}

export type BaseStore<T> = BaseStoreState<T> & BaseStoreActions<T>;

export function createBaseStore<T>(initialState: Partial<BaseStoreState<T>> = {}) {
  return create<BaseStore<T>>()(
    devtools(
      (set, get) => ({
        items: [],
        loading: false,
        error: null,
        ...initialState,

        setItems: (items: T[]) => set({ items }),

        addItem: (item: T) => set((state) => ({ 
          items: [...state.items, item] 
        })),

        updateItem: (id: string, updates: Partial<T>) => set((state) => ({
          items: state.items.map(item => 
            (item as any).id === id ? { ...item, ...updates } : item
          )
        })),

        removeItem: (id: string) => set((state) => ({
          items: state.items.filter(item => (item as any).id !== id)
        })),

        setLoading: (loading: boolean) => set({ loading }),

        setError: (error: string | null) => set({ error }),

        clearError: () => set({ error: null }),

        reset: () => set({ items: [], loading: false, error: null }),
      }),
      {
        name: 'base-store',
      }
    )
  );
}

