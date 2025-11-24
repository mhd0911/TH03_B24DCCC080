import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';
import { Product } from '../types';
import { initialProducts } from '../data/initialProducts';

type Action =
  | { type: 'INIT'; payload: Product[] }
  | { type: 'ADD'; payload: Omit<Product, 'id'> }
  | { type: 'UPDATE'; payload: Product }
  | { type: 'DELETE'; payload: { id: number } };

interface State {
  products: Product[];
  nextId: number;
}

const LOCAL_KEY = 'pm_products_v1';

const initialState: State = {
  products: initialProducts,
  nextId: initialProducts.length + 1,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'INIT': {
      const prods = action.payload;
      const maxId = prods.reduce((m, p) => Math.max(m, p.id), 0);
      return { products: prods, nextId: maxId + 1 || 1 };
    }
    case 'ADD': {
      const newProduct: Product = { id: state.nextId, ...action.payload };
      return { ...state, products: [newProduct, ...state.products], nextId: state.nextId + 1 };
    }
    case 'UPDATE': {
      return { ...state, products: state.products.map(p => (p.id === action.payload.id ? action.payload : p)) };
    }
    case 'DELETE': {
      return { ...state, products: state.products.filter(p => p.id !== action.payload.id) };
    }
    default:
      return state;
  }
}

interface ContextValue {
  state: State;
  add: (p: Omit<Product, 'id'>) => void;
  update: (p: Product) => void;
  remove: (id: number) => void;
  setAll: (items: Product[]) => void;
}

const ProductContext = createContext<ContextValue | undefined>(undefined);

export function useProducts() {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error('useProducts must be used within ProductProvider');
  return ctx;
}

export function ProductProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // init from localStorage
  useEffect(() => {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (raw) {
      try {
        const parsed: Product[] = JSON.parse(raw);
        dispatch({ type: 'INIT', payload: parsed });
      } catch {
        // ignore parse error
      }
    }
  }, []);

  // persist
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(state.products));
    } catch {}
  }, [state.products]);

  const add = (p: Omit<Product, 'id'>) => dispatch({ type: 'ADD', payload: p });
  const update = (p: Product) => dispatch({ type: 'UPDATE', payload: p });
  const remove = (id: number) => dispatch({ type: 'DELETE', payload: { id } });
  const setAll = (items: Product[]) => dispatch({ type: 'INIT', payload: items });

  return <ProductContext.Provider value={{ state, add, update, remove, setAll }}>{children}</ProductContext.Provider>;
}
