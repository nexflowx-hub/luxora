'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Language } from './i18n';

// ─── Types ───────────────────────────────────────────────────────────────────

export type PageName =
  | 'home'
  | 'products'
  | 'product-detail'
  | 'cart'
  | 'checkout'
  | 'about'
  | 'contact'
  | 'terms'
  | 'privacy'
  | 'returns'
  | 'faq'
  | 'order-confirmation'
  | 'order-success';

export interface CartItemState {
  id: string;
  productId: string;
  name: string;
  slug: string;
  price: number;
  compareAtPrice?: number;
  image: string;
  quantity: number;
  color?: string;
  size?: string;
}

interface NavigatePayload {
  page: PageName;
  category?: string | null;
  productSlug?: string | null;
}

interface FilterState {
  selectedGender: string | null;
  sortBy: string;
  priceRange: [number, number];
}

interface AppState {
  // Navigation
  currentPage: PageName;
  currentCategory: string | null;
  currentProductSlug: string | null;
  searchQuery: string;

  // Language
  language: Language;

  // Cart
  cartItems: CartItemState[];
  cartCount: number;
  cartTotal: number;

  // UI
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isMobileMenuOpen: boolean;
  isLoading: boolean;

  // Filters
  selectedGender: string | null;
  sortBy: string;
  priceRange: [number, number];

  // Actions – Navigation
  navigateTo: (payload: NavigatePayload) => void;
  setSearchQuery: (query: string) => void;

  // Actions – Language
  setLanguage: (lang: Language) => void;

  // Actions – Cart
  addToCart: (product: Omit<CartItemState, 'id'>, quantity?: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;

  // Actions – UI
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleSearch: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
  setLoading: (loading: boolean) => void;

  // Actions – Filters
  setFilter: (filters: Partial<FilterState>) => void;
  resetFilters: () => void;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function computeCartTotals(items: CartItemState[]): { count: number; total: number } {
  let count = 0;
  let total = 0;
  for (const item of items) {
    count += item.quantity;
    total += item.price * item.quantity;
  }
  return { count, total };
}

let cartIdCounter = 0;
function generateCartItemId(): string {
  cartIdCounter += 1;
  return `cart-item-${Date.now()}-${cartIdCounter}`;
}

// ─── Default filter values ───────────────────────────────────────────────────

const DEFAULT_FILTERS: FilterState = {
  selectedGender: null,
  sortBy: 'newest',
  priceRange: [0, 5000],
};

// ─── Store ───────────────────────────────────────────────────────────────────

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      // Navigation
      currentPage: 'home' as PageName,
      currentCategory: null,
      currentProductSlug: null,
      searchQuery: '',

      // Language
      language: 'pt' as Language,

      // Cart
      cartItems: [],
      cartCount: 0,
      cartTotal: 0,

      // UI
      isCartOpen: false,
      isSearchOpen: false,
      isMobileMenuOpen: false,
      isLoading: false,

      // Filters
      ...DEFAULT_FILTERS,

      // ─── Navigation actions ──────────────────────────────────────────

      navigateTo: ({ page, category = null, productSlug = null }: NavigatePayload) => {
        set({
          currentPage: page,
          currentCategory: category ?? null,
          currentProductSlug: productSlug ?? null,
          isMobileMenuOpen: false,
          isSearchOpen: false,
          isLoading: false,
        });
        // Scroll to top on navigation
        if (typeof window !== 'undefined') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      },

      setSearchQuery: (query: string) => {
        set({ searchQuery: query });
      },

      // ─── Language actions ─────────────────────────────────────────────

      setLanguage: (lang: Language) => {
        set({ language: lang });
      },

      // ─── Cart actions ─────────────────────────────────────────────────

      addToCart: (product, quantity = 1) => {
        set((state) => {
          // Check if the same product with same color & size already exists
          const existingIndex = state.cartItems.findIndex(
            (item) =>
              item.productId === product.productId &&
              item.color === product.color &&
              item.size === product.size
          );

          let newItems: CartItemState[];

          if (existingIndex >= 0) {
            // Update quantity of existing item
            newItems = state.cartItems.map((item, idx) =>
              idx === existingIndex
                ? { ...item, quantity: item.quantity + quantity }
                : item
            );
          } else {
            // Add new item
            const newItem: CartItemState = {
              ...product,
              id: generateCartItemId(),
              quantity,
            };
            newItems = [...state.cartItems, newItem];
          }

          const { count, total } = computeCartTotals(newItems);
          return { cartItems: newItems, cartCount: count, cartTotal: total };
        });
      },

      removeFromCart: (cartItemId: string) => {
        set((state) => {
          const newItems = state.cartItems.filter((item) => item.id !== cartItemId);
          const { count, total } = computeCartTotals(newItems);
          return { cartItems: newItems, cartCount: count, cartTotal: total };
        });
      },

      updateCartQuantity: (cartItemId: string, quantity: number) => {
        set((state) => {
          if (quantity <= 0) {
            const newItems = state.cartItems.filter((item) => item.id !== cartItemId);
            const { count, total } = computeCartTotals(newItems);
            return { cartItems: newItems, cartCount: count, cartTotal: total };
          }

          const newItems = state.cartItems.map((item) =>
            item.id === cartItemId ? { ...item, quantity } : item
          );
          const { count, total } = computeCartTotals(newItems);
          return { cartItems: newItems, cartCount: count, cartTotal: total };
        });
      },

      clearCart: () => {
        set({ cartItems: [], cartCount: 0, cartTotal: 0 });
      },

      // ─── UI actions ───────────────────────────────────────────────────

      toggleCart: () => {
        set((state) => ({ isCartOpen: !state.isCartOpen, isSearchOpen: false, isMobileMenuOpen: false }));
      },

      openCart: () => {
        set({ isCartOpen: true, isSearchOpen: false, isMobileMenuOpen: false });
      },

      closeCart: () => {
        set({ isCartOpen: false });
      },

      toggleSearch: () => {
        set((state) => ({ isSearchOpen: !state.isSearchOpen, isCartOpen: false, isMobileMenuOpen: false }));
      },

      openSearch: () => {
        set({ isSearchOpen: true, isCartOpen: false, isMobileMenuOpen: false });
      },

      closeSearch: () => {
        set({ isSearchOpen: false });
      },

      toggleMobileMenu: () => {
        set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen, isCartOpen: false, isSearchOpen: false }));
      },

      closeMobileMenu: () => {
        set({ isMobileMenuOpen: false });
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },

      // ─── Filter actions ───────────────────────────────────────────────

      setFilter: (filters: Partial<FilterState>) => {
        set((state) => ({
          ...state,
          ...filters,
        }));
      },

      resetFilters: () => {
        set(DEFAULT_FILTERS);
      },
    }),
    {
      name: 'luxora-store',
      // Only persist these fields to localStorage
      partialize: (state) => ({
        language: state.language,
        cartItems: state.cartItems,
        cartCount: state.cartCount,
        cartTotal: state.cartTotal,
        currentPage: state.currentPage,
        currentCategory: state.currentCategory,
        currentProductSlug: state.currentProductSlug,
        selectedGender: state.selectedGender,
        sortBy: state.sortBy,
        priceRange: state.priceRange,
      }),
    }
  )
);
