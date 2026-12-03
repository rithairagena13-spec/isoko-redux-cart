
import { ShoppingBag } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { selectCartCount } from "./cartSelectors";
import { toggleCart } from "../ui/uiSlice";

export default function CartBadge() {
  const dispatch = useDispatch();
  const cartCount = useSelector(selectCartCount);

  return (
    <button
      type="button"
      onClick={() => dispatch(toggleCart())}
      aria-label={`Open shopping cart with ${cartCount} items`}
      className="relative flex items-center justify-center rounded-full p-3 text-[#173F35] transition-colors hover:bg-[#173F35]/10"
    >
      <ShoppingBag size={23} />

      {cartCount > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C58B45] px-1 text-xs font-bold text-white">
          {cartCount}
        </span>
      )}
    </button>
  );
}
