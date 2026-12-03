
import { createSlice } from "@reduxjs/toolkit";

const COUPONS = {
  MURAKOZE10: 10,
  ISOKO20: 20,
};

const initialState = {
  items: [],
  coupon: null,
  couponError: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;

      const existingItem = state.items.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        if (existingItem.quantity < existingItem.stock) {
          existingItem.quantity += 1;
        }
      } else if (product.stock > 0) {
        state.items.push({
          ...product,
          quantity: 1,
        });
      }
    },

    increaseQuantity: (state, action) => {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item && item.quantity < item.stock) {
        item.quantity += 1;
      }
    },

    decreaseQuantity: (state, action) => {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item) {
        item.quantity -= 1;

        if (item.quantity <= 0) {
          state.items = state.items.filter(
            (cartItem) => cartItem.id !== action.payload
          );
        }
      }
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    clearCart: (state) => {
      state.items = [];
      state.coupon = null;
      state.couponError = null;
    },

    applyCoupon: (state, action) => {
      const code = action.payload.trim().toUpperCase();

      if (COUPONS[code]) {
        state.coupon = {
          code,
          discount: COUPONS[code],
        };

        state.couponError = null;
      } else {
        state.couponError = `"${code}" is not a valid coupon`;
      }
    },

    removeCoupon: (state) => {
      state.coupon = null;
      state.couponError = null;
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
  applyCoupon,
  removeCoupon,
} = cartSlice.actions;

export default cartSlice.reducer;
