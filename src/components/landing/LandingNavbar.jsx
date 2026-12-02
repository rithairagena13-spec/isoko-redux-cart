
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "#shop" },
  { name: "Our Story", href: "#story" },
];

export default function LandingNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-[#173F35]/10 bg-[#F5F1E8]/95 backdrop-blur-xl"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10 lg:py-6">
        <a href="/" className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#173F35] text-[#F5F1E8]">
            <ShoppingBag size={24} />
          </span>

          <span className="text-3xl font-bold tracking-tight text-[#173F35]">
            isoko<span className="text-[#C58B45]">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-12 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-base font-semibold text-[#173F35]/75 transition-colors hover:text-[#C58B45]"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a
            href="#shop"
            className="inline-flex items-center gap-3 rounded-full bg-[#173F35] px-7 py-4 text-base font-semibold text-white shadow-lg shadow-[#173F35]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#C58B45]"
          >
            Explore Market
            <ArrowUpRight size={19} />
          </a>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-full border border-[#173F35]/20 p-3 text-[#173F35] md:hidden"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[#173F35]/10 bg-[#F5F1E8] md:hidden"
          >
            <div className="flex flex-col gap-5 px-6 py-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-base font-semibold text-[#173F35]"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="#shop"
                onClick={() => setMenuOpen(false)}
                className="inline-flex w-fit items-center gap-2 rounded-full bg-[#173F35] px-6 py-3 font-semibold text-white"
              >
                Explore Market
                <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
