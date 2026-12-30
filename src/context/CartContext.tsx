import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { MENU_ITEMS, type MenuItem } from '../data/restaurant';

export interface CartEntry {
  itemId: string;
  quantity: number;
}

export interface OrderDraft {
  customerName: string;
  orderType: 'Delivery' | 'Pickup';
  address: string;
  notes: string;
}

interface ResolvedCartItem {
  item: MenuItem;
  quantity: number;
  lineTotal: number;
}

interface CartContextValue {
  entries: CartEntry[];
  items: ResolvedCartItem[];
  totalCount: number;
  totalAmount: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: MenuItem) => void;
  decrementItem: (itemId: string) => void;
  setQuantity: (itemId: string, quantity: number) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
  getItemQuantity: (itemId: string) => number;
  draft: OrderDraft;
  updateDraft: (patch: Partial<OrderDraft>) => void;
  toastItemName: string | null;
  dismissToast: () => void;
}

const STORAGE_KEY_CART = 'linen_and_stone_cart_v1';
const STORAGE_KEY_DRAFT = 'linen_and_stone_order_draft_v1';

const DEFAULT_DRAFT: OrderDraft = {
  customerName: '',
  orderType: 'Delivery',
  address: '',
  notes: '',
};

const CartContext = createContext<CartContextValue | null>(null);

function loadStoredCart(): CartEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_CART);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(MENU_ITEMS.map((m) => m.id));
    return parsed
      .filter(
        (entry): entry is CartEntry =>
          entry &&
          typeof entry.itemId === 'string' &&
          validIds.has(entry.itemId) &&
          typeof entry.quantity === 'number' &&
          entry.quantity > 0,
      )
      .map((entry) => ({
        itemId: entry.itemId,
        quantity: Math.min(50, Math.floor(entry.quantity)),
      }));
  } catch {
    return [];
  }
}

function loadStoredDraft(): OrderDraft {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_DRAFT);
    if (!raw) return DEFAULT_DRAFT;
    const parsed = JSON.parse(raw) as Partial<OrderDraft>;
    return {
      customerName:
        typeof parsed.customerName === 'string' ? parsed.customerName : '',
      orderType: parsed.orderType === 'Pickup' ? 'Pickup' : 'Delivery',
      address: typeof parsed.address === 'string' ? parsed.address : '',
      notes: typeof parsed.notes === 'string' ? parsed.notes : '',
    };
  } catch {
    return DEFAULT_DRAFT;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<CartEntry[]>(() => loadStoredCart());
  const [draft, setDraft] = useState<OrderDraft>(() => loadStoredDraft());
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastItemName, setToastItemName] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_CART, JSON.stringify(entries));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [entries]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_DRAFT, JSON.stringify(draft));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [draft]);

  useEffect(() => {
    if (!toastItemName) return;
    const timer = window.setTimeout(() => setToastItemName(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastItemName]);

  const items = useMemo<ResolvedCartItem[]>(() => {
    const byId = new Map(MENU_ITEMS.map((m) => [m.id, m]));
    return entries
      .map((entry) => {
        const item = byId.get(entry.itemId);
        if (!item) return null;
        return {
          item,
          quantity: entry.quantity,
          lineTotal: item.price * entry.quantity,
        };
      })
      .filter((row): row is ResolvedCartItem => row !== null);
  }, [entries]);

  const totalCount = useMemo(
    () => items.reduce((sum, row) => sum + row.quantity, 0),
    [items],
  );

  const totalAmount = useMemo(
    () => items.reduce((sum, row) => sum + row.lineTotal, 0),
    [items],
  );

  const addItem = (item: MenuItem) => {
    setEntries((prev) => {
      const existing = prev.find((e) => e.itemId === item.id);
      if (existing) {
        return prev.map((e) =>
          e.itemId === item.id
            ? { ...e, quantity: Math.min(50, e.quantity + 1) }
            : e,
        );
      }
      return [...prev, { itemId: item.id, quantity: 1 }];
    });
    setToastItemName(item.name);
  };

  const decrementItem = (itemId: string) => {
    setEntries((prev) =>
      prev
        .map((e) =>
          e.itemId === itemId ? { ...e, quantity: e.quantity - 1 } : e,
        )
        .filter((e) => e.quantity > 0),
    );
  };

  const setQuantity = (itemId: string, quantity: number) => {
    const clamped = Math.min(50, Math.floor(quantity));
    if (clamped <= 0) {
      setEntries((prev) => prev.filter((e) => e.itemId !== itemId));
      return;
    }
    setEntries((prev) =>
      prev.map((e) => (e.itemId === itemId ? { ...e, quantity: clamped } : e)),
    );
  };

  const removeItem = (itemId: string) => {
    setEntries((prev) => prev.filter((e) => e.itemId !== itemId));
  };

  const clearCart = () => setEntries([]);

  const getItemQuantity = (itemId: string) =>
    entries.find((e) => e.itemId === itemId)?.quantity ?? 0;

  const updateDraft = (patch: Partial<OrderDraft>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
  };

  const value: CartContextValue = {
    entries,
    items,
    totalCount,
    totalAmount,
    isDrawerOpen,
    openDrawer: () => setIsDrawerOpen(true),
    closeDrawer: () => setIsDrawerOpen(false),
    addItem,
    decrementItem,
    setQuantity,
    removeItem,
    clearCart,
    getItemQuantity,
    draft,
    updateDraft,
    toastItemName,
    dismissToast: () => setToastItemName(null),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
