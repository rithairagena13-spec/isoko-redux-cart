
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  selectCartSubtotal,
  selectCartDiscount,
  selectDeliveryFee,
  selectCartTotal,
} from "./cartSelectors";
import { applyCoupon, removeCoupon } from "./cartSlice";

const formatRWF = (amount) =>
  `${Math.round(amount).toLocaleString("en-RW")} RWF`;

export default function CartSummary() {
  const dispatch = useDispatch();
  const [couponCode, setCouponCode] = useState("");

  const subtotal = useSelector(selectCartSubtotal);
  const discount = useSelector(selectCartDiscount);
  const delivery = useSelector(selectDeliveryFee);
  const total = useSelector(selectCartTotal);

  const coupon = useSelector((state) => state.cart.coupon);
  const couponError = useSelector(
    (state) => state.cart.couponError
  );

  const handleApplyCoupon = (event) => {
    event.preventDefault();

    if (!couponCode.trim()) return;

    dispatch(applyCoupon(couponCode));
    
    if (!couponError) {
      setCouponCode("");
    }
  };

  const handleRemoveCoupon = () => {
    dispatch(removeCoupon());
  };

  return (
    <section className="rounded-2xl border border-[#173F35]/10 bg-[#F5F1E8]/50 p-5 sm:p-6">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-xl font-bold text-[#173F35]">
          Order Summary
        </h3>

        <span className="rounded-full bg-[#173F35]/10 px-3 py-1 text-xs font-bold text-[#173F35]">
          ISOKO
        </span>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between text-sm text-[#252820]/70">
          <span>Subtotal</span>
          <span className="font-semibold text-[#252820]">
            {formatRWF(subtotal)}
          </span>
        </div>

        <div className="flex justify-between text-sm text-[#252820]/70">
          <span>Discount</span>
          <span className="font-semibold text-green-700">
            -{formatRWF(discount)}
          </span>
        </div>

        <div className="flex justify-between text-sm text-[#252820]/70">
          <span>Delivery</span>
          <span className="font-semibold text-[#252820]">
            {formatRWF(delivery)}
          </span>
        </div>

        <div className="border-t border-[#173F35]/15 pt-4">
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-[#173F35]">
              Total
            </span>

            <span className="text-xl font-extrabold text-[#C58B45]">
              {formatRWF(total)}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-7">
        <h4 className="mb-3 font-bold text-[#173F35]">
          Have a coupon?
        </h4>

        {coupon ? (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-green-700/20 bg-green-50 p-4">
            <div>
              <p className="font-bold text-green-800">
                {coupon.code}
              </p>
              <p className="text-sm text-green-700">
                {coupon.discount}% discount applied
              </p>
            </div>

            <button
              type="button"
              onClick={handleRemoveCoupon}
              className="text-sm font-bold text-red-600 hover:text-red-800"
            >
              Remove
            </button>
          </div>
        ) : (
          <form onSubmit={handleApplyCoupon}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={couponCode}
                onChange={(event) =>
                  setCouponCode(event.target.value)
                }
                placeholder="Enter coupon code"
                aria-label="Coupon code"
                className="min-w-0 flex-1 rounded-xl border border-[#173F35]/20 bg-white px-4 py-3 text-sm outline-none focus:border-[#C58B45]"
              />

              <button
                type="submit"
                className="rounded-xl bg-[#173F35] px-6 py-3 font-bold text-white transition-colors hover:bg-[#C58B45]"
              >
                Apply
              </button>
            </div>
          </form>
        )}

        {couponError && (
          <p
            role="alert"
            className="mt-3 text-sm font-medium text-red-600"
          >
            {couponError}
          </p>
        )}

        {coupon && (
          <p
            role="status"
            className="mt-3 text-sm font-medium text-green-700"
          >
            Coupon applied successfully!
          </p>
        )}
      </div>
    </section>
  );
}
