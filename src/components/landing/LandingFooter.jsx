
import { motion } from "framer-motion";
import {
  ShoppingBag,
  Instagram,
  Facebook,
  Twitter,
  ArrowUpRight,
} from "lucide-react";

const footerLinks = [
  {
    title: "Explore",
    links: ["Home", "Shop", "Our Story"],
  },
  {
    title: "Support",
    links: ["Help Center", "Contact Us", "FAQs"],
  },
  {
    title: "Discover",
    links: ["Local Products", "New Arrivals", "Our Community"],
  },
];

export default function LandingFooter() {
  return (
    <footer
      id="story"
      className="bg-[#173F35] px-6 pb-8 pt-16 text-[#F5F1E8] lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 border-b border-white/15 pb-14 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C58B45] text-[#173F35]">
                <ShoppingBag size={21} />
              </span>

              <span className="text-3xl font-bold tracking-tight">
                isoko<span className="text-[#C58B45]">.</span>
              </span>
            </div>

            <p className="mt-6 max-w-xs text-sm leading-7 text-white/60">
              A marketplace that brings people and products together.
              Discover something meaningful with Isoko.
            </p>

            <div className="mt-7 flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ y: -4, backgroundColor: "#C58B45" }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors"
                  aria-label="Social media"
                >
                  <Icon size={17} />
                </motion.a>
              ))}
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.15em] text-[#C58B45]">
                {group.title}
              </h3>

              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/65 transition-colors hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between gap-5 pt-8 text-sm text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Isoko. All rights reserved.</p>

          <a
            href="#"
            className="inline-flex items-center gap-2 transition-colors hover:text-[#C58B45]"
          >
            Made with purpose
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
