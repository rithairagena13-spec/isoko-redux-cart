
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "../cart/cartSlice";

const RWF_RATE = 1300;

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const priceInRWF = product.price * RWF_RATE;

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="group overflow-hidden rounded-2xl border border-[#173F35]/10 bg-white shadow-sm transition-shadow hover:shadow-xl"
    >
      <div className="relative h-56 overflow-hidden bg-[#F5F1E8]">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        <span className="absolute left-4 top-4 rounded-full bg-[#173F35] px-3 py-1 text-xs font-semibold text-white">
          {product.category}
        </span>
      </div>

      <div className="p-5">
        <h3 className="line-clamp-1 text-lg font-bold text-[#173F35]">
          {product.title}
        </h3>

        <p className="mt-2 text-xl font-bold text-[#C58B45]">
          {priceInRWF.toLocaleString("en-RW")} RWF
        </p>

        <p className="mt-2 text-sm text-[#252820]/60">
          {product.stock > 0 ? `${product.stock} available` : "Out of stock"}
        </p>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#173F35] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#C58B45] disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          <ShoppingBag size={18} />
          Add to Cart
        </button>
      </div>
    </motion.article>
  );
}
