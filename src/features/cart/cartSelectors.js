
import { createSelector } from "@reduxjs/toolkit";

const selectCartItems = (state) => state.cart.items;
const selectCoupon = (state) => state.cart.coupon;

export const selectCartCount = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce((total, item) => total + item.quantity, 0)
);

export const selectCartSubtotal = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) => total + item.price * item.quantity * 1300,
      0
    )
);

export const selectCartDiscount = createSelector(
  [selectCartSubtotal, selectCoupon],
  (subtotal, coupon) =>
    coupon ? (subtotal * coupon.discount) / 100 : 0
);

export const selectDeliveryFee = createSelector(
  [selectCartSubtotal],
  (subtotal) =>
    subtotal === 0 || subtotal >= 65000 ? 0 : 3900
);

export const selectCartTotal = createSelector(
  [selectCartSubtotal, selectCartDiscount, selectDeliveryFee],
  (subtotal, discount, delivery) =>
    subtotal - discount + delivery
);
