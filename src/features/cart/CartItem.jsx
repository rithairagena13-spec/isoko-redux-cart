
import { Minus, Plus, Trash2 } from "lucide-react";
import { useDispatch } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "./cartSlice";

const RWF_RATE = 1300;

export default function CartItem({ item }) {
  const dispatch = useDispatch();
  const priceInRWF = item.price * RWF_RATE;

  return (
    <article className="flex gap-4 border-b border-[#173F35]/10 py-5">
      <img
        src={item.thumbnail}
        alt={item.title}
        className="h-24 w-24 rounded-xl bg-[#F5F1E8] object-cover"
      />

      <div className="min-w-0 flex-1">
        <h3 className="line-clamp-2 font-bold text-[#173F35]">
          {item.title}
        </h3>

        <p className="mt-2 font-semibold text-[#C58B45]">
          {(priceInRWF * item.quantity).toLocaleString("en-RW")} RWF
        </p>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => dispatch(decreaseQuantity(item.id))}
              aria-label={`Decrease ${item.title} quantity`}
              className="rounded-full border border-[#173F35]/20 p-1 text-[#173F35] hover:bg-[#F5F1E8]"
            >
              <Minus size={16} />
            </button>

            <span className="min-w-5 text-center font-semibold">
              {item.quantity}
            </span>

            <button
              type="button"
              onClick={() => dispatch(increaseQuantity(item.id))}
              disabled={item.quantity >= item.stock}
              aria-label={`Increase ${item.title} quantity`}
              className="rounded-full border border-[#173F35]/20 p-1 text-[#173F35] hover:bg-[#F5F1E8] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus size={16} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => dispatch(removeFromCart(item.id))}
            aria-label={`Remove ${item.title} from cart`}
            className="rounded-full p-2 text-red-600 transition-colors hover:bg-red-50"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
