import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react';
import type { Configuration } from '../domain/config';

export type CartLine = {
  key: string;
  productId: string;
  name: string;
  configuration: Configuration;
  price: number;
};

type CartState = { lines: CartLine[] };
type CartAction =
  | { type: 'add'; line: CartLine }
  | { type: 'remove'; key: string };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'add':
      return { lines: [...state.lines, action.line] };
    case 'remove':
      return { lines: state.lines.filter((line) => line.key !== action.key) };
  }
}

type CartValue = {
  lines: CartLine[];
  count: number;
  total: number;
  add: (line: CartLine) => void;
  remove: (key: string) => void;
};

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { lines: [] });

  const value = useMemo<CartValue>(() => {
    const total = state.lines.reduce((sum, line) => sum + line.price, 0);
    return {
      lines: state.lines,
      count: state.lines.length,
      total,
      add: (line) => dispatch({ type: 'add', line }),
      remove: (key) => dispatch({ type: 'remove', key }),
    };
  }, [state.lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartValue {
  const value = useContext(CartContext);
  if (!value) {
    throw new Error('useCart must be used inside CartProvider');
  }
  return value;
}
