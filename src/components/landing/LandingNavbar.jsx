
import { motion } from "framer-motion";
import { ShoppingBag, Menu, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "#shop" },
  { name: "Our Story", href: "#story" },
];

export default function LandingNavbar() {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-[#173F35]/10 bg-[#F5F1E8]/95 backdrop-blur-xl"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#173F35] text-[#F5F1E8]">
            <ShoppingBag size={20} />
          </span>

          <span className="text-2xl font-bold tracking-tight text-[#173F35]">
            isoko<span className="text-[#C58B45]">.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#252820]/70 transition-colors hover:text-[#C58B45]"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden items-center gap-2 rounded-full bg-[#173F35] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#C58B45] sm:flex">
            Explore Market
            <ArrowUpRight size={16} />
          </button>

          <button
            aria-label="Open navigation menu"
            className="rounded-full border border-[#173F35]/15 p-3 text-[#173F35] md:hidden"
          >
            <Menu size={21} />
          </button>
        </div>
      </nav>
    </motion.header>
  );
}
