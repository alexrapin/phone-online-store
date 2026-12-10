'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from 'react';

import { readStore, subscribeStore, writeStore } from '@/lib/localStore';
import { Product, ProductForCart } from '@/types/product';

// Keys are kept from the old CRA version so returning visitors
// keep their cart and favourites.
const CART_KEY = 'Cart';
const FAVOURITES_KEY = 'Favourites';

const EMPTY_CART: ProductForCart[] = [];
const EMPTY_FAVOURITES: Product[] = [];

const isProduct = (value: unknown): value is Product => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const item = value as Record<string, unknown>;

  return (
    typeof item.id === 'number' &&
    typeof item.itemId === 'string' &&
    typeof item.name === 'string' &&
    typeof item.price === 'number' &&
    typeof item.category === 'string' &&
    typeof item.image === 'string'
  );
};

const isCart = (value: unknown): value is ProductForCart[] =>
  Array.isArray(value) &&
  value.every(
    item =>
      isProduct(item) &&
      typeof (item as ProductForCart).quantity === 'number' &&
      (item as ProductForCart).quantity > 0,
  );

const isFavourites = (value: unknown): value is Product[] =>
  Array.isArray(value) && value.every(isProduct);

const getCart = () => readStore(CART_KEY, EMPTY_CART, isCart);
const getFavourites = () =>
  readStore(FAVOURITES_KEY, EMPTY_FAVOURITES, isFavourites);
const getServerCart = () => EMPTY_CART;
const getServerFavourites = () => EMPTY_FAVOURITES;

const subscribeNothing = () => () => {};

// Strip any extra fields (e.g. quantity) so favourites keep the
// same shape as in the old version.
const toProduct = ({
  id,
  category,
  itemId,
  name,
  fullPrice,
  price,
  screen,
  capacity,
  color,
  ram,
  year,
  image,
}: Product): Product => ({
  id,
  category,
  itemId,
  name,
  fullPrice,
  price,
  screen,
  capacity,
  color,
  ram,
  year,
  image,
});

type StoreContextValue = {
  /** False during SSR and the first client render: stored data is unknown. */
  isHydrated: boolean;
  cart: ProductForCart[];
  favourites: Product[];
  cartCount: number;
  cartTotal: number;
  isInCart: (id: number) => boolean;
  isFavourite: (id: number) => boolean;
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  toggleCart: (product: Product) => void;
  changeQuantity: (id: number, delta: number) => void;
  clearCart: () => void;
  toggleFavourite: (product: Product) => void;
  removeFavourite: (id: number) => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const cart = useSyncExternalStore(subscribeStore, getCart, getServerCart);
  const favourites = useSyncExternalStore(
    subscribeStore,
    getFavourites,
    getServerFavourites,
  );
  const isHydrated = useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false,
  );

  const addToCart = useCallback((product: Product) => {
    const current = getCart();

    if (current.some(item => item.id === product.id)) {
      return;
    }

    writeStore(CART_KEY, [...current, { ...toProduct(product), quantity: 1 }]);
  }, []);

  const removeFromCart = useCallback((id: number) => {
    writeStore(
      CART_KEY,
      getCart().filter(item => item.id !== id),
    );
  }, []);

  const toggleCart = useCallback(
    (product: Product) => {
      if (getCart().some(item => item.id === product.id)) {
        removeFromCart(product.id);
      } else {
        addToCart(product);
      }
    },
    [addToCart, removeFromCart],
  );

  const changeQuantity = useCallback((id: number, delta: number) => {
    writeStore(
      CART_KEY,
      getCart().map(item =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(1, Math.min(99, item.quantity + delta)),
            }
          : item,
      ),
    );
  }, []);

  const clearCart = useCallback(() => writeStore(CART_KEY, []), []);

  const removeFavourite = useCallback((id: number) => {
    writeStore(
      FAVOURITES_KEY,
      getFavourites().filter(item => item.id !== id),
    );
  }, []);

  const toggleFavourite = useCallback(
    (product: Product) => {
      const current = getFavourites();

      if (current.some(item => item.id === product.id)) {
        removeFavourite(product.id);
      } else {
        writeStore(FAVOURITES_KEY, [...current, toProduct(product)]);
      }
    },
    [removeFavourite],
  );

  const value = useMemo<StoreContextValue>(() => {
    const cartIds = new Set(cart.map(item => item.id));
    const favouriteIds = new Set(favourites.map(item => item.id));

    return {
      isHydrated,
      cart,
      favourites,
      cartCount: cart.reduce((sum, item) => sum + item.quantity, 0),
      cartTotal: cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      ),
      isInCart: id => cartIds.has(id),
      isFavourite: id => favouriteIds.has(id),
      addToCart,
      removeFromCart,
      toggleCart,
      changeQuantity,
      clearCart,
      toggleFavourite,
      removeFavourite,
    };
  }, [
    isHydrated,
    cart,
    favourites,
    addToCart,
    removeFromCart,
    toggleCart,
    changeQuantity,
    clearCart,
    toggleFavourite,
    removeFavourite,
  ]);

  return <StoreContext value={value}>{children}</StoreContext>;
}

export function useStore(): StoreContextValue {
  const context = useContext(StoreContext);

  if (!context) {
    throw new Error('useStore must be used inside <StoreProvider>');
  }

  return context;
}
