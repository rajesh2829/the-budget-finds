"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { WATCH_CATALOGUE, WatchProduct } from "@/data/catalogue";

export interface StoredCartEntry {
  productId: string;
  quantity: number;
}

interface StoreContextValue {
  cartEntries: StoredCartEntry[];
  cartItems: { product: WatchProduct; quantity: number }[];
  cartCount: number;
  subtotalAed: number;
  wishlistIds: string[];
  wishlistProducts: WatchProduct[];
  isBagOpen: boolean;
  isWishlistOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: WatchProduct | null;
  toastMessage: string | null;
  openBag: () => void;
  closeBag: () => void;
  openWishlist: () => void;
  closeWishlist: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openQuickView: (product: WatchProduct) => void;
  closeQuickView: () => void;
  addToCart: (productId: string, quantity?: number, openDrawer?: boolean) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = "tbf_dubai_cart_v1";
const WISHLIST_STORAGE_KEY = "tbf_dubai_wishlist_v1";
const STORE_EVENT = "tbf-local-store-change";

function subscribeLocalStore(callback: () => void) {
  const onChange = () => callback();
  window.addEventListener("storage", onChange);
  window.addEventListener(STORE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(STORE_EVENT, onChange);
  };
}

function readStorageRaw(key: string): string {
  try {
    return window.localStorage.getItem(key) ?? "[]";
  } catch {
    return "[]";
  }
}

function writeStorageRaw(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(STORE_EVENT));
  } catch {
    // Ignore storage quota issues
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const cartRaw = useSyncExternalStore(
    subscribeLocalStore,
    () => readStorageRaw(CART_STORAGE_KEY),
    () => "[]"
  );

  const wishlistRaw = useSyncExternalStore(
    subscribeLocalStore,
    () => readStorageRaw(WISHLIST_STORAGE_KEY),
    () => "[]"
  );

  const cartEntries = useMemo<StoredCartEntry[]>(() => {
    try {
      const parsed = JSON.parse(cartRaw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [cartRaw]);

  const wishlistIds = useMemo<string[]>(() => {
    try {
      const parsed = JSON.parse(wishlistRaw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [wishlistRaw]);

  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<WatchProduct | null>(
    null
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const addToCart = useCallback(
    (productId: string, quantity = 1, openDrawer = true) => {
      const safeQty = Math.max(1, Math.min(10, quantity));
      const existing = cartEntries.find((item) => item.productId === productId);
      const next = existing
        ? cartEntries.map((item) =>
            item.productId === productId
              ? { ...item, quantity: Math.min(10, item.quantity + safeQty) }
              : item
          )
        : [...cartEntries, { productId, quantity: safeQty }];

      writeStorageRaw(CART_STORAGE_KEY, next);

      const product = WATCH_CATALOGUE.find((p) => p.id === productId);
      if (openDrawer) {
        setIsWishlistOpen(false);
        setIsBagOpen(true);
      } else if (product) {
        showToast(`${product.name} added to your bag`);
      }
    },
    [cartEntries, showToast]
  );

  const removeFromCart = useCallback(
    (productId: string) => {
      const next = cartEntries.filter((item) => item.productId !== productId);
      writeStorageRaw(CART_STORAGE_KEY, next);
    },
    [cartEntries]
  );

  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      const next =
        quantity <= 0
          ? cartEntries.filter((item) => item.productId !== productId)
          : cartEntries.map((item) =>
              item.productId === productId
                ? { ...item, quantity: Math.min(10, quantity) }
                : item
            );
      writeStorageRaw(CART_STORAGE_KEY, next);
    },
    [cartEntries]
  );

  const clearCart = useCallback(() => {
    writeStorageRaw(CART_STORAGE_KEY, []);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = WATCH_CATALOGUE.find((p) => p.id === productId);
      const exists = wishlistIds.includes(productId);
      const next = exists
        ? wishlistIds.filter((id) => id !== productId)
        : [...wishlistIds, productId];

      writeStorageRaw(WISHLIST_STORAGE_KEY, next);

      if (exists) {
        if (product) showToast("Removed from wishlist");
      } else if (product) {
        showToast(`${product.name} saved to wishlist`);
      }
    },
    [wishlistIds, showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const cartItems = useMemo(() => {
    return cartEntries
      .map((entry) => {
        const product = WATCH_CATALOGUE.find((p) => p.id === entry.productId);
        return product ? { product, quantity: entry.quantity } : null;
      })
      .filter((item): item is { product: WatchProduct; quantity: number } =>
        Boolean(item)
      );
  }, [cartEntries]);

  const wishlistProducts = useMemo(() => {
    return wishlistIds
      .map((id) => WATCH_CATALOGUE.find((p) => p.id === id))
      .filter((p): p is WatchProduct => Boolean(p));
  }, [wishlistIds]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const subtotalAed = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) => sum + item.product.priceAed * item.quantity,
        0
      ),
    [cartItems]
  );

  const value: StoreContextValue = {
    cartEntries,
    cartItems,
    cartCount,
    subtotalAed,
    wishlistIds,
    wishlistProducts,
    isBagOpen,
    isWishlistOpen,
    isSearchOpen,
    quickViewProduct,
    toastMessage,
    openBag: () => {
      setIsWishlistOpen(false);
      setIsSearchOpen(false);
      setIsBagOpen(true);
    },
    closeBag: () => setIsBagOpen(false),
    openWishlist: () => {
      setIsBagOpen(false);
      setIsSearchOpen(false);
      setIsWishlistOpen(true);
    },
    closeWishlist: () => setIsWishlistOpen(false),
    openSearch: () => {
      setIsBagOpen(false);
      setIsWishlistOpen(false);
      setIsSearchOpen(true);
    },
    closeSearch: () => setIsSearchOpen(false),
    openQuickView: (product) => setQuickViewProduct(product),
    closeQuickView: () => setQuickViewProduct(null),
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleWishlist,
    isWishlisted,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
