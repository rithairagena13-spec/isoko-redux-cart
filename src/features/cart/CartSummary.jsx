
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  selectCartSubtotal,
  selectCartDiscount,
  selectDeliveryFee,
  selectCartTotal,
} from "./cartSelectors";
import { applyCoupon, removeCoupon } from "./cartSlice";

const formatRWF = (amount) => `${Math.round(amount).toLocaleString("en-RW")} RWF`;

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
    <div className="rounded-2xl bg-[#F5F1E8] p-5">
      <h3 className="text-xl font-bold text-[#173F35]">
        Order Summary
      </h3>

      <div className="mt-5 space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-[#252820]/70">Subtotal</span>
          <span className="font-semibold">{formatRWF(subtotal)}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-[#252820]/70">Discount</span>
          <span className="font-semibold text-green-700">
            -{formatRWF(discount)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-[#252820]/70">Delivery</span>
          <span className="font-semibold">{formatRWF(delivery)}</span>
        </div>
      </div>

      <div className="my-5 border-t border-[#173F35]/15" />

      <div className="flex justify-between text-lg font-bold text-[#173F35]">
        <span>Total</span>
        <span>{formatRWF(total)}</span>
      </div>

      <div className="mt-6">
        <label
          htmlFor="coupon"
          className="mb-2 block text-sm font-semibold text-[#173F35]"
        >
          Have a coupon?
        </label>

        {coupon ? (
          <div className="flex items-center justify-between rounded-xl border border-[#173F35]/15 bg-white p-3">
            <span className="font-semibold text-[#173F35]">
              {coupon.code} ({coupon.discount}% off)
            </span>

            <button
              type="button"
              onClick={handleRemoveCoupon}
              className="text-sm font-semibold text-red-600 hover:underline"
            >
              Remove
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <input
              id="coupon"
              type="text"
              value={couponCode}
              onChange={(event) => setCouponCode(event.target.value)}
              placeholder="Enter coupon code"
              className="min-w-0 flex-1 rounded-xl border border-[#173F35]/15 bg-white px-3 py-3 outline-none focus:border-[#C58B45]"
            />

            <button
              type="button"
              onClick={handleApplyCoupon}
              className="rounded-xl bg-[#173F35] px-4 py-3 font-semibold text-white transition-colors hover:bg-[#C58B45]"
            >
              Apply
            </button>
          </div>
        )}

        {message && (
          <p aria-live="polite" className="mt-2 text-sm text-[#173F35]">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
