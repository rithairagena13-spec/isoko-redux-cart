
import { createSlice } from "@reduxjs/toolkit";
import { addToCart } from "../cart/cartSlice";

const initialState = {
  isCartOpen: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,

  reducers: {
    openCart: (state) => {
      state.isCartOpen = true;
    },

    closeCart: (state) => {
      state.isCartOpen = false;
    },

    toggleCart: (state) => {
      state.isCartOpen = !state.isCartOpen;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(addToCart, (state) => {
      state.isCartOpen = true;
    });
  },
});

export const { openCart, closeCart, toggleCart } = uiSlice.actions;

export default uiSlice.reducer;
