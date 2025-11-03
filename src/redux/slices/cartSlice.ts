import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ImageSourcePropType } from 'react-native';

export type CartItem = {
  id: string;
  name: string;
  price: number; // number only
  image?: ImageSourcePropType;
  qty: number;
  restaurantId?: string;
  restaurantName?: string;
};

type CartState = {
  items: CartItem[]; // unique by id
};

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Omit<CartItem, 'qty'> & { qty?: number }>) => {
      const payload = action.payload;
      const existing = state.items.find((i) => i.id === payload.id);
      if (existing) {
        existing.qty += payload.qty ?? 1;
      } else {
        state.items.push({
          id: payload.id,
          name: payload.name,
          price: payload.price,
          image: payload.image,
          qty: payload.qty ?? 1,
          restaurantId: payload.restaurantId,
          restaurantName: payload.restaurantName,
        });
      }
    },
    increaseQty: (state, action: PayloadAction<{ id: string; amount?: number }>) => {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item) item.qty += action.payload.amount ?? 1;
    },
    decreaseQty: (state, action: PayloadAction<{ id: string; amount?: number }>) => {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (!item) return;
      item.qty -= action.payload.amount ?? 1;
      if (item.qty <= 0) {
        state.items = state.items.filter((i) => i.id !== action.payload.id);
      }
    },
    removeFromCart: (state, action: PayloadAction<{ id: string }>) => {
      state.items = state.items.filter((i) => i.id !== action.payload.id);
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, increaseQty, decreaseQty, removeFromCart, clearCart } = cartSlice.actions;

// Selectors
export const selectCartItems = (state: { cart: CartState }) => state.cart.items;
export const selectCartCount = (state: { cart: CartState }) =>
  state.cart.items.reduce((sum, it) => sum + it.qty, 0);
export const selectCartTotal = (state: { cart: CartState }) =>
  state.cart.items.reduce((sum, it) => sum + it.qty * it.price, 0);

export default cartSlice.reducer;
