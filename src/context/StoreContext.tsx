import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { DEFAULT_ORDER, PRODUCTS } from '../data/products';
import type {
  CartItem,
  FinishName,
  OrderRecord,
  Product,
  RoutePage,
  UserProfile,
} from '../types/store';

interface StoreContextValue {
  page: RoutePage;
  selectedProductId: string;
  selectedProduct: Product;
  navigate: (nextPage: RoutePage, options?: { productId?: string; anchor?: string; orderId?: string }) => void;

  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  promoCode: string;
  discountRate: number;
  discountAmount: number;
  applyPromoCode: (code: string) => { valid: boolean; message: string };
  clearPromo: () => void;
  addToCart: (item: {
    productId: string;
    name: string;
    price: number;
    image: string;
    isCustomDock?: boolean;
    finish: FinishName;
    edition?: string;
    qty?: number;
  }, openDrawer?: boolean) => void;
  updateQty: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;

  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;

  isAuthOpen: boolean;
  setAuthOpen: (open: boolean) => void;
  user: UserProfile | null;
  signIn: (profile: UserProfile) => void;
  signOut: () => void;

  quickViewProduct: { product: Product; finish: FinishName } | null;
  openQuickView: (product: Product, finish: FinishName) => void;
  closeQuickView: () => void;

  orders: OrderRecord[];
  activeOrderId: string;
  setActiveOrderId: (id: string) => void;
  placeOrder: (input: {
    customerName: string;
    email: string;
    address: string;
    city: string;
    country: string;
    postalCode: string;
    shippingCost: number;
  }) => OrderRecord;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_CART = 'zyven_cart_v1';
const STORAGE_USER = 'zyven_user_v1';
const STORAGE_ORDERS = 'zyven_orders_v1';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState<RoutePage>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('zyven-one');
  const [pendingAnchor, setPendingAnchor] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => readJson<CartItem[]>(STORAGE_CART, []));
  const [promoCode, setPromoCode] = useState<string>('');
  const [discountRate, setDiscountRate] = useState<number>(0);

  const [isCartOpen, setCartOpen] = useState(false);
  const [isAuthOpen, setAuthOpen] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(() =>
    readJson<UserProfile | null>(STORAGE_USER, null),
  );
  const [quickViewProduct, setQuickViewProduct] = useState<{
    product: Product;
    finish: FinishName;
  } | null>(null);

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    const saved = readJson<OrderRecord[]>(STORAGE_ORDERS, []);
    if (!saved.some((o) => o.id === DEFAULT_ORDER.id)) {
      return [DEFAULT_ORDER, ...saved];
    }
    return saved;
  });
  const [activeOrderId, setActiveOrderId] = useState<string>(DEFAULT_ORDER.id);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      if (user) {
        window.localStorage.setItem(STORAGE_USER, JSON.stringify(user));
      } else {
        window.localStorage.removeItem(STORAGE_USER);
      }
    } catch {
      // ignore storage errors
    }
  }, [user]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_ORDERS, JSON.stringify(orders));
    } catch {
      // ignore storage errors
    }
  }, [orders]);

  useEffect(() => {
    if (!pendingAnchor) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(pendingAnchor);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setPendingAnchor(null);
    }, 80);
    return () => window.clearTimeout(timer);
  }, [page, pendingAnchor]);

  const navigate = useCallback(
    (
      nextPage: RoutePage,
      options?: { productId?: string; anchor?: string; orderId?: string },
    ) => {
      if (options?.productId) {
        setSelectedProductId(options.productId);
      }
      if (options?.orderId) {
        setActiveOrderId(options.orderId);
      }
      setCartOpen(false);
      setQuickViewProduct(null);
      setPage(nextPage);

      if (options?.anchor) {
        setPendingAnchor(options.anchor);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [],
  );

  const selectedProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0],
    [selectedProductId],
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart],
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart],
  );

  const discountAmount = useMemo(
    () => Math.round(cartSubtotal * discountRate),
    [cartSubtotal, discountRate],
  );

  const applyPromoCode = useCallback((rawCode: string) => {
    const normalized = rawCode.trim().toUpperCase();
    if (normalized === 'ZYVEN10') {
      setPromoCode('ZYVEN10');
      setDiscountRate(0.1);
      return { valid: true, message: 'ZYVEN10 applied — 10% studio discount active.' };
    }
    setPromoCode('');
    setDiscountRate(0);
    return { valid: false, message: 'Invalid code. Try ZYVEN10.' };
  }, []);

  const clearPromo = useCallback(() => {
    setPromoCode('');
    setDiscountRate(0);
  }, []);

  const addToCart = useCallback(
    (
      item: {
        productId: string;
        name: string;
        price: number;
        image: string;
        isCustomDock?: boolean;
        finish: FinishName;
        edition?: string;
        qty?: number;
      },
      openDrawer = false,
    ) => {
      const editionLabel = item.edition ?? 'Standard Edition';
      const key = `${item.productId}-${item.finish}-${editionLabel}`;
      const addQty = item.qty ?? 1;
      setCart((prev) => {
        const existing = prev.find((entry) => entry.key === key);
        if (existing) {
          return prev.map((entry) =>
            entry.key === key ? { ...entry, qty: entry.qty + addQty } : entry,
          );
        }
        return [
          ...prev,
          {
            key,
            productId: item.productId,
            name: item.name,
            price: item.price,
            image: item.image,
            isCustomDock: item.isCustomDock,
            finish: item.finish,
            edition: editionLabel,
            qty: addQty,
          },
        ];
      });
      if (openDrawer) {
        setCartOpen(true);
      }
    },
    [],
  );

  const updateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode('');
    setDiscountRate(0);
  }, []);

  const signIn = useCallback((profile: UserProfile) => {
    setUser(profile);
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
  }, []);

  const openQuickView = useCallback((product: Product, finish: FinishName) => {
    setQuickViewProduct({ product, finish });
  }, []);

  const closeQuickView = useCallback(() => {
    setQuickViewProduct(null);
  }, []);

  const placeOrder = useCallback(
    (input: {
      customerName: string;
      email: string;
      address: string;
      city: string;
      country: string;
      postalCode: string;
      shippingCost: number;
    }): OrderRecord => {
      const id = `ZYV-${Math.floor(10000 + Math.random() * 89999)}`;
      const dateStr = new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
      const itemsSnapshot =
        cart.length > 0
          ? cart
          : [
              {
                key: 'zyven-one-Graphite-Standard Edition',
                productId: 'zyven-one',
                name: 'ZYVEN ONE',
                price: 349,
                image: PRODUCTS[0].image,
                finish: 'Graphite' as FinishName,
                edition: 'Standard Edition',
                qty: 1,
              },
            ];
      const sub = itemsSnapshot.reduce((sum, i) => sum + i.price * i.qty, 0);
      const disc = Math.round(sub * discountRate);
      const total = Math.max(0, sub - disc + input.shippingCost);
      const record: OrderRecord = {
        id,
        customerName: input.customerName,
        email: input.email,
        address: input.address,
        city: input.city || 'Seattle',
        country: input.country || 'United States',
        postalCode: input.postalCode || '98101',
        items: itemsSnapshot,
        subtotal: sub,
        discount: disc,
        shipping: input.shippingCost,
        total,
        createdAt: dateStr,
        status: 'Queued for Dispatch',
        eta: input.shippingCost > 0 ? 'Est. Tomorrow 10:00' : 'Est. 2 Business Days',
        steps: [
          { title: '1. Confirmed', detail: `${dateStr} · Just now`, completed: true, active: true },
          { title: '2. Studio QC', detail: 'Scheduled', completed: false },
          { title: '3. Air Transit', detail: 'Pending', completed: false },
          { title: '4. Delivered', detail: 'Pending', completed: false },
        ],
      };
      setOrders((prev) => [record, ...prev]);
      setActiveOrderId(record.id);
      setCart([]);
      setPromoCode('');
      setDiscountRate(0);
      return record;
    },
    [cart, discountRate],
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      page,
      selectedProductId,
      selectedProduct,
      navigate,
      cart,
      cartCount,
      cartSubtotal,
      promoCode,
      discountRate,
      discountAmount,
      applyPromoCode,
      clearPromo,
      addToCart,
      updateQty,
      removeItem,
      clearCart,
      isCartOpen,
      setCartOpen,
      isAuthOpen,
      setAuthOpen,
      user,
      signIn,
      signOut,
      quickViewProduct,
      openQuickView,
      closeQuickView,
      orders,
      activeOrderId,
      setActiveOrderId,
      placeOrder,
    }),
    [
      page,
      selectedProductId,
      selectedProduct,
      navigate,
      cart,
      cartCount,
      cartSubtotal,
      promoCode,
      discountRate,
      discountAmount,
      applyPromoCode,
      clearPromo,
      addToCart,
      updateQty,
      removeItem,
      clearCart,
      isCartOpen,
      isAuthOpen,
      user,
      signIn,
      signOut,
      quickViewProduct,
      openQuickView,
      closeQuickView,
      orders,
      activeOrderId,
      placeOrder,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
