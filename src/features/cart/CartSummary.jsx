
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
  const [message, setMessage] = useState("");

  const subtotal = useSelector(selectCartSubtotal);
  const discount = useSelector(selectCartDiscount);
  const delivery = useSelector(selectDeliveryFee);
  const total = useSelector(selectCartTotal);
  const coupon = useSelector((state) => state.cart.coupon);

  const handleApplyCoupon = () => {
    const code = couponCode.trim().toUpperCase();

    if (!["MURAKOZE10", "ISOKO20"].includes(code)) {
      setMessage("Invalid coupon code. Please try again.");
      return;
    }

    dispatch(applyCoupon(code));
    setMessage("Coupon applied successfully!");
    setCouponCode("");
  };

  const handleRemoveCoupon = () => {
    dispatch(removeCoupon());
    setMessage("Coupon removed.");
  };

  return (
    <section className="rounded-2xl border border-[#173F35]/10 bg-[#F5F1E8] p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-[#173F35]">
          Order Summary
        </h3>

        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#173F35]">
          Isoko
        </span>
      </div>

      <div className="mt-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-[#252820]/70">
            Subtotal
          </span>
          <span className="font-semibold text-[#252820]">
            {formatRWF(subtotal)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-[#252820]/70">
            Discount
          </span>
          <span className="font-semibold text-green-700">
            -{formatRWF(discount)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-[#252820]/70">
            Delivery
          </span>
          <span className="font-semibold text-[#252820]">
            {formatRWF(delivery)}
          </span>
        </div>
      </div>

      <div className="my-5 border-t border-[#173F35]/15" />

      <div className="flex items-center justify-between gap-3">
        <span className="text-lg font-bold text-[#173F35]">
          Total
        </span>
        <span className="text-xl font-extrabold text-[#173F35]">
          {formatRWF(total)}
        </span>
      </div>

      <div className="mt-7">
        <label
          htmlFor="coupon"
          className="mb-3 block text-sm font-bold text-[#173F35]"
        >
          Have a coupon?
        </label>

        {coupon ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#173F35]/15 bg-white p-4">
            <div>
              <p className="font-bold text-[#173F35]">
                {coupon.code}
              </p>
              <p className="mt-1 text-xs text-green-700">
                {coupon.discount}% discount applied
              </p>
            </div>

            <button
              type="button"
              onClick={handleRemoveCoupon}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C58B45]"
            >
              Remove
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
            <input
              id="coupon"
              type="text"
              value={couponCode}
              onChange={(event) => {
                setCouponCode(event.target.value);
                setMessage("");
              }}
              placeholder="Enter coupon code"
              className="w-full min-w-0 rounded-xl border border-[#173F35]/15 bg-white px-3 py-3 text-sm text-[#252820] outline-none transition focus:border-[#C58B45] focus:ring-2 focus:ring-[#C58B45]/20"
            />

            <button
              type="button"
              onClick={handleApplyCoupon}
              disabled={!couponCode.trim()}
              className="shrink-0 rounded-xl bg-[#173F35] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#C58B45] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Apply
            </button>
          </div>
        )}

        {message && (
          <p
            aria-live="polite"
            className="mt-3 text-sm font-medium text-[#173F35]"
          >
            {message}
          </p>
        )}
      </div>
    </section>
  );
}
