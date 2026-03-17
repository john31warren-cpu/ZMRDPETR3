"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  type ReactNode,
} from "react";

type CartOpenContextType = {
  openCart: () => void;
  registerOpenCart: (fn: () => void) => () => void;
};

const CartOpenContext = createContext<CartOpenContextType>({
  openCart: () => {},
  registerOpenCart: () => () => {},
});

export function useCartOpen() {
  return useContext(CartOpenContext);
}

export function CartOpenProvider({ children }: { children: ReactNode }) {
  const implRef = useRef<(() => void) | null>(null);

  const openCart = useCallback(() => {
    implRef.current?.();
  }, []);

  const registerOpenCart = useCallback((fn: () => void) => {
    implRef.current = fn;
    return () => {
      implRef.current = null;
    };
  }, []);

  const value = useMemo(
    () => ({ openCart, registerOpenCart }),
    [openCart, registerOpenCart]
  );

  return (
    <CartOpenContext.Provider value={value}>{children}</CartOpenContext.Provider>
  );
}
