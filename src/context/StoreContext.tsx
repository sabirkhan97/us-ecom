import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import productsData from '../data/products.json';
import type { CartLine, CustomerInfo, Product } from '../types';
import { readStorage, writeStorage } from '../lib/storage';

type Theme = 'light' | 'dark';
type SavedOrder = { id: string; createdAt: string; customer: CustomerInfo; items: CartLine[]; total: number; status: 'Placed' };
type StoreContextType = {
  products: Product[];
  cart: CartLine[];
  wishlist: string[];
  theme: Theme;
  cartCount: number;
  subtotal: number;
  addToCart: (id: string, quantity?: number, variant?: string) => void;
  updateQuantity: (id: string, quantity: number, variant?: string) => void;
  removeFromCart: (id: string, variant?: string) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
  setTheme: (theme: Theme) => void;
  placeOrder: (customer: CustomerInfo) => string;
};

const StoreContext = createContext<StoreContextType | null>(null);
const STORAGE = {
  cart: 'northstar_cart_v1',
  wishlist: 'northstar_wishlist_v1',
  theme: 'northstar_theme_v1',
  orders: 'northstar_orders_v1',
};

function getInitialTheme(): Theme {
  const saved = readStorage<Theme | null>(STORAGE.theme, null);
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const products = productsData as Product[];
  const [cart, setCart] = useState<CartLine[]>(() => readStorage(STORAGE.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage(STORAGE.wishlist, []));
  const [theme, setThemeState] = useState<Theme>(getInitialTheme);

  useEffect(() => writeStorage(STORAGE.cart, cart), [cart]);
  useEffect(() => writeStorage(STORAGE.wishlist, wishlist), [wishlist]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    writeStorage(STORAGE.theme, theme);
  }, [theme]);

  const addToCart = useCallback((id: string, quantity = 1, variant?: string) => {
    setCart((current) => {
      const found = current.find((line) => line.productId === id && line.variant === variant);
      return found
        ? current.map((line) => line.productId === id && line.variant === variant ? { ...line, quantity: Math.min(99, line.quantity + quantity) } : line)
        : [...current, { productId: id, quantity: Math.max(1, quantity), ...(variant ? { variant } : {}) }];
    });
  }, []);
  const updateQuantity = useCallback((id: string, quantity: number, variant?: string) => {
    setCart((current) => quantity <= 0 ? current.filter((line) => !(line.productId === id && line.variant === variant)) : current.map((line) => line.productId === id && line.variant === variant ? { ...line, quantity: Math.min(99, quantity) } : line));
  }, []);
  const removeFromCart = useCallback((id: string, variant?: string) => setCart((current) => current.filter((line) => !(line.productId === id && line.variant === variant))), []);
  const clearCart = useCallback(() => setCart([]), []);
  const toggleWishlist = useCallback((id: string) => setWishlist((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]), []);
  const setTheme = useCallback((next: Theme) => setThemeState(next), []);
  const placeOrder = useCallback((customer: CustomerInfo) => {
    const id = `NS-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    const items = readStorage<CartLine[]>(STORAGE.cart, []);
    const orderSubtotal = items.reduce((sum, line) => {
      const product = products.find((item) => item.id === line.productId);
      return sum + (product?.price ?? 0) * line.quantity;
    }, 0);
    const shipping = orderSubtotal >= 75 || orderSubtotal === 0 ? 0 : 6.95;
    const total = orderSubtotal + shipping + orderSubtotal * 0.08;
    const orders = readStorage<SavedOrder[]>(STORAGE.orders, []);
    writeStorage(STORAGE.orders, [{ id, createdAt: new Date().toISOString(), customer, items, total, status: 'Placed' }, ...orders]);
    writeStorage('northstar_customer_v1', customer);
    setCart([]);
    return id;
  }, [products]);

  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = useMemo(() => cart.reduce((sum, line) => {
    const product = products.find((item) => item.id === line.productId);
    return sum + (product?.price ?? 0) * line.quantity;
  }, 0), [cart, products]);

  const value = useMemo(() => ({ products, cart, wishlist, theme, cartCount, subtotal, addToCart, updateQuantity, removeFromCart, clearCart, toggleWishlist, setTheme, placeOrder }), [products, cart, wishlist, theme, cartCount, subtotal, addToCart, updateQuantity, removeFromCart, clearCart, toggleWishlist, setTheme, placeOrder]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used inside StoreProvider');
  return context;
}
