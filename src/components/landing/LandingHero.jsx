
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const products = [
  {
    name: "African Craft",
    image:
      "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=700&q=85",
    className: "left-0 top-16 h-48 w-36 rotate-[-8deg] md:h-64 md:w-48",
  },
  {
    name: "Fresh Living",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=85",
    className: "right-0 top-0 h-56 w-40 rotate-[8deg] md:h-72 md:w-52",
  },
  {
    name: "Made with Love",
    image:
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=700&q=85",
    className:
      "bottom-0 left-1/2 h-48 w-40 -translate-x-1/2 rotate-[-3deg] md:h-64 md:w-52",
  },
];

export default function LandingHero() {
  return (
    <section className="relative overflow-hidden px-6 py-20 md:py-28 lg:px-10">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#C58B45]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#173F35]/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <div className="z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#C58B45]/30 bg-white/60 px-4 py-2 text-sm font-medium text-[#173F35]"
          >
            <Sparkles size={16} className="text-[#C58B45]" />
            Discover the beauty of local shopping
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="max-w-2xl text-5xl font-bold leading-[1.12] tracking-tight text-[#173F35] md:text-7xl"
          >
            Discover local.
            <br />
            Shop <span className="font-serif italic text-[#C58B45]">meaningful.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-7 max-w-lg text-base leading-8 text-[#252820]/65 md:text-lg"
          >
            Your marketplace for everyday essentials and unique finds.
            Explore products, support local sellers, and enjoy a shopping
            experience made for you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#shop"
              className="group inline-flex items-center gap-3 rounded-full bg-[#173F35] px-8 py-4 font-semibold text-white shadow-lg shadow-[#173F35]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#C58B45]"
            >
              Explore the market
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

            <a
              href="#story"
              className="rounded-full border border-[#173F35]/20 px-8 py-4 font-semibold text-[#173F35] transition-all hover:border-[#C58B45] hover:text-[#C58B45]"
            >
              Our story
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-14 flex items-center gap-10 border-t border-[#173F35]/10 pt-7"
          >
            <div>
              <p className="text-2xl font-bold text-[#173F35]">Local</p>
              <p className="mt-1 text-xs text-[#252820]/55">Products & sellers</p>
            </div>

            <div className="h-10 w-px bg-[#173F35]/15" />

            <div>
              <p className="text-2xl font-bold text-[#173F35]">Simple</p>
              <p className="mt-1 text-xs text-[#252820]/55">Shopping experience</p>
            </div>

            <div className="h-10 w-px bg-[#173F35]/15" />

            <div>
              <p className="text-2xl font-bold text-[#173F35]">Secure</p>
              <p className="mt-1 text-xs text-[#252820]/55">Cart management</p>
            </div>
          </motion.div>
        </div>

        <div className="relative mx-auto h-[440px] w-full max-w-lg md:h-[560px]">
          <motion.div
            animate={{ rotate: [0, 5, 0], scale: [1, 1.03, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C58B45]/30 md:h-[420px] md:w-[420px]"
          />

          <div className="absolute inset-0">
            {products.map((product, index) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, scale: 0.8, y: 35 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.25 + index * 0.2 }}
                className={`absolute overflow-hidden rounded-3xl border-4 border-white shadow-2xl ${product.className}`}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            ))}
          </div>

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-0 top-1/2 z-20 rounded-2xl border border-white/70 bg-white/90 p-4 shadow-xl backdrop-blur-md"
          >
            <p className="text-xs font-medium text-[#252820]/50">
              Shopping made simple
            </p>
            <p className="mt-1 font-bold text-[#173F35]">
              Made for your everyday.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
