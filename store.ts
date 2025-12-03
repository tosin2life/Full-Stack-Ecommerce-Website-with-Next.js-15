import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Product } from "./sanity.types";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface StoreState {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (product: Product) => void;
  deleteCartProduct: (productId: string) => void;
  resetCart: () => void;
  getTotalPrice: () => number;
  getSubTotalPrice: () => number;
  getItemCount: (productId?: string) => number;
  getGroupedItems: () => Record<string, { product: Product; quantity: number }>;
  updateQuantity: (product: Product, quantity: number) => void;
  decreaseQuantity: (product: Product) => void;

  //   favourite
  favouriteProducts: Product[];
  addToFavourite: (product: Product) => void;
  removeFromFavourite: (product: Product) => void;
  resetFavourite: () => void;
  getFavouriteCount?: () => number;
  getFavouriteItems?: () => Product[];
  getFavouriteItemCount?: (product: Product) => number;
  getFavouriteItemTotal?: (product: Product) => number;
}

const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      favouriteProducts: [],
      addToCart: (product: Product) => {
        const cart = get().cart;
        const existingItem = cart.find(
          (item) => item.product._id === product._id
        );
        if (existingItem) {
          set({
            cart: cart.map((item) =>
              item.product._id === product._id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });
        } else {
          set({ cart: [...cart, { product, quantity: 1 }] });
        }
      },
      removeFromCart: (product: Product) => {
        const cart = get().cart;
        set({ cart: cart.filter((item) => item.product._id !== product._id) });
      },
      deleteCartProduct: (productId) =>
        set((state) => ({
          cart: state.cart.filter(({ product }) => product?._id !== productId),
        })),
      updateQuantity: (product: Product, quantity: number) => {
        const cart = get().cart;
        if (quantity <= 0) {
          set({
            cart: cart.filter((item) => item.product._id !== product._id),
          });
        } else {
          set({
            cart: cart.map((item) =>
              item.product._id === product._id ? { ...item, quantity } : item
            ),
          });
        }
      },
      decreaseQuantity: (product: Product) => {
        const cart = get().cart;
        const existingItem = cart.find(
          (item) => item.product._id === product._id
        );
        if (existingItem) {
          if (existingItem.quantity > 1) {
            set({
              cart: cart.map((item) =>
                item.product._id === product._id
                  ? { ...item, quantity: item.quantity - 1 }
                  : item
              ),
            });
          } else {
            set({
              cart: cart.filter((item) => item.product._id !== product._id),
            });
          }
        }
      },
      resetCart: () => {
        set({ cart: [] });
      },
      getTotalPrice: () => {
        const cart = get().cart;
        return cart.reduce(
          (total, item) => total + (item.product.price ?? 0) * item.quantity,
          0
        );
      },
      getSubTotalPrice: () => {
        const cart = get().cart;
        return cart.reduce(
          (total, item) => total + (item.product.price ?? 0) * item.quantity,
          0
        );
      },

      getItemCount: (productId?: string) => {
        const item = get().cart.find((item) => item.product._id === productId);
        return item ? item.quantity : 0;
      },

      getGroupedItems: () => {
        const cart = get().cart;
        return cart.reduce(
          (grouped, item) => {
            const key = item.product._id;
            if (!grouped[key]) {
              grouped[key] = { product: item.product, quantity: 0 };
            }
            grouped[key].quantity += item.quantity;
            return grouped;
          },
          {} as Record<string, { product: Product; quantity: number }>
        );
      },
      addToFavourite: (product: Product) => {
        const favouriteProducts = get().favouriteProducts;
        if (favouriteProducts.some((p) => p._id === product._id)) {
          set({
            favouriteProducts: favouriteProducts.filter(
              (p) => p._id !== product._id
            ),
          });
        } else {
          set({ favouriteProducts: [...favouriteProducts, product] });
        }
      },
      removeFromFavourite: (product: Product) => {
        const favouriteProducts = get().favouriteProducts;
        set({
          favouriteProducts: favouriteProducts.filter(
            (p) => p._id !== product._id
          ),
        });
      },
      resetFavourite: () => {
        set({ favouriteProducts: [] });
      },
      getFavouriteCount: () => {
        const favouriteProducts = get().favouriteProducts;
        return favouriteProducts.length;
      },
      getFavouriteItems: () => {
        const favouriteProducts = get().favouriteProducts;
        return favouriteProducts;
      },
      getFavouriteItemCount: (product: Product) => {
        const favouriteProducts = get().favouriteProducts;
        return favouriteProducts.filter((p) => p._id === product._id).length;
      },
      getFavouriteItemTotal: (product: Product) => {
        const favouriteProducts = get().favouriteProducts;
        return favouriteProducts
          .filter((p) => p._id === product._id)
          .reduce((total, p) => total + (p?.price ?? 0), 0);
      },
    }),
    {
      name: "cart-store",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useStore;
