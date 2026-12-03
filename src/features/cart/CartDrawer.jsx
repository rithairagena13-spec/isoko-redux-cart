
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { X, ShoppingBag } from "lucide-react";
import { closeCart } from "../ui/uiSlice";
import { clearCart } from "./cartSlice";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

export default function CartDrawer() {
  const dispatch = useDispatch();
  const isCartOpen = useSelector((state) => state.ui.isCartOpen);
  const items = useSelector((state) => state.cart.items);

  useEffect(() => {
    if (!isCartOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        dispatch(closeCart());
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isCartOpen, dispatch]);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="Close shopping cart"
        onClick={() => dispatch(closeCart())}
        className="absolute inset-0 h-full w-full bg-black/50"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="absolute right-0 top-0 flex h-full w-full max-w-lg flex-col bg-white shadow-2xl"
      >
        <header className="flex items-center justify-between border-b border-[#173F35]/10 px-6 py-5">
          <div>
            <h2
              id="cart-title"
              className="text-2xl font-bold text-[#173F35]"
            >
              Your Shopping Bag
            </h2>
            <p className="mt-1 text-sm text-[#252820]/60">
              {items.reduce((total, item) => total + item.quantity, 0)} items
            </p>
          </div>

          <button
            type="button"
            onClick={() => dispatch(closeCart())}
            aria-label="Close cart"
            className="rounded-full p-2 text-[#173F35] transition-colors hover:bg-[#F5F1E8]"
          >
            <X size={23} />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <ShoppingBag size={48} className="text-[#C58B45]" />
            <h3 className="mt-5 text-xl font-bold text-[#173F35]">
              Your bag is empty
            </h3>
            <p className="mt-2 text-sm text-[#252820]/60">
              Discover something wonderful at Isoko.
            </p>
            <button
              type="button"
              onClick={() => dispatch(closeCart())}
              className="mt-6 rounded-full bg-[#173F35] px-6 py-3 font-semibold text-white hover:bg-[#C58B45]"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-1 overflow-y-auto px-6">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>

            <footer className="space-y-5 border-t border-[#173F35]/10 p-6">
              <CartSummary />

              <button
                type="button"
                onClick={() => dispatch(clearCart())}
                className="w-full text-sm font-semibold text-red-600 hover:underline"
              >
                Clear Cart
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
