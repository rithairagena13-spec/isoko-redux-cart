
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";
import CartBadge from "../../features/cart/CartBadge";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "#products" },
  { name: "Our Story", href: "#story" },
];

export default function LandingNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="sticky top-0 z-50 w-full border-b border-[#173F35]/5 bg-[#F5F1E8]/50 backdrop-blur-2xl"
    >
      <nav
        className="mx-auto flex items-center justify-between py-5 sm:py-6 lg:py-7"
        style={{
          width: "90%",
          maxWidth: "1360px",
          marginInline: "auto",
        }}
      >
        <a href="/" className="flex items-center gap-3 sm:gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#173F35] text-white sm:h-14 sm:w-14">
            <ShoppingBag size={27} />
          </span>

          <span className="text-3xl font-bold tracking-tight text-[#173F35] sm:text-4xl">
            isoko<span className="text-[#C58B45]">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-10 md:flex lg:gap-14">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-base font-semibold text-[#173F35]/80 transition-colors hover:text-[#C58B45] lg:text-lg"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-10 md:flex lg:gap-12">
          <CartBadge />

          <a
            href="#products"
            className="inline-flex min-h-[60px] items-center justify-center gap-3 px-8 py-5 text-base font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#C58B45] lg:gap-4 lg:px-10 lg:text-lg"
          >
            Explore Market
            <ArrowUpRight size={20} />
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <CartBadge />

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-full border border-[#173F35]/20 p-3 text-[#173F35]"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-[#F5F1E8]/90 backdrop-blur-2xl md:hidden"
          >
            <div
              className="mx-auto flex flex-col gap-5 py-7"
              style={{
                width: "90%",
                maxWidth: "1360px",
                marginInline: "auto",
              }}
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-lg font-semibold text-[#173F35]"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="#products"
                onClick={() => setMenuOpen(false)}
                className="inline-flex w-fit items-center gap-3 px-8 py-4 font-semibold text-[#173F35]"
              >
                Explore Market
                <ArrowUpRight size={18} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
