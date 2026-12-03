
import { motion } from "framer-motion";
import { RefreshCw } from "lucide-react";
import useProducts from "./useProducts";
import ProductCard from "./ProductCard";

export default function ProductGrid() {
  const { data: products, isLoading, isError, error, refetch } = useProducts();

  if (isLoading) {
    return (
      <section className="w-full bg-[#F5F1E8] py-20">
        <div className="mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          style={{ width: "90%", maxWidth: "1360px", marginInline: "auto" }}
        >
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse overflow-hidden rounded-2xl bg-white"
            >
              <div className="h-56 bg-gray-200" />
              <div className="space-y-3 p-5">
                <div className="h-5 w-3/4 rounded bg-gray-200" />
                <div className="h-5 w-1/2 rounded bg-gray-200" />
                <div className="h-10 rounded-full bg-gray-200" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="bg-[#F5F1E8] px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-[#173F35]">
          Unable to load products
        </h2>
        <p className="mt-3 text-[#252820]/60">
          {error.message || "Something went wrong. Please try again."}
        </p>
        <button
          type="button"
          onClick={() => refetch()}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#173F35] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#C58B45]"
        >
          <RefreshCw size={18} />
          Try Again
        </button>
      </section>
    );
  }

  return (
    <section id="products" className="w-full bg-[#F5F1E8] py-24">
      <div
        className="mx-auto"
        style={{ width: "90%", maxWidth: "1360px", marginInline: "auto" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#C58B45]">
            The Isoko Collection
          </p>
          <h2 className="text-4xl font-bold text-[#173F35] md:text-5xl">
            Fresh picks for you.
          </h2>
          <p className="mt-4 max-w-xl leading-7 text-[#252820]/60">
            Discover everyday essentials and quality grocery products
            selected for your shopping experience.
          </p>
        </motion.div>

        {products?.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-[#252820]/60">
            No products are available right now.
          </p>
        )}
      </div>
    </section>
  );
}
