
import { motion } from "framer-motion";
import {
  ShoppingBag,
  ArrowUpRight,
  Globe,
  Heart,
} from "lucide-react";

const footerLinks = [
  {
    title: "Explore",
    links: [
      { name: "Home", href: "/" },
      { name: "Shop", href: "#shop" },
      { name: "Our Story", href: "#story" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Help Center", href: "#story" },
      { name: "Contact Us", href: "mailto:hello@isoko.rw" },
      { name: "FAQs", href: "#story" },
    ],
  },
  {
    title: "Discover",
    links: [
      { name: "Local Products", href: "#products" },
      { name: "New Arrivals", href: "#products" },
      { name: "Our Community", href: "#story" },
    ],
  },
];

export default function LandingFooter() {
  return (
    <motion.footer
      id="story"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="w-full bg-[#173F35] py-16 pb-8 text-[#F5F1E8]"
    >
      <div
        className="mx-auto"
        style={{
          width: "90%",
          maxWidth: "1360px",
          marginInline: "auto",
        }}
      >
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

            <div className="mt-7 flex items-center gap-3 text-sm text-white/60">
              <Globe size={17} className="text-[#C58B45]" />
              <span>Discover. Shop. Support local.</span>
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.15em] text-[#C58B45]">
                {group.title}
              </h3>

              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-white"
                    >
                      {link.name}
                      <ArrowUpRight size={13} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between gap-5 pt-8 text-sm text-white/50 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Isoko. All rights reserved.
          </p>

          <p className="inline-flex items-center gap-2">
            Made with
            <Heart size={15} className="text-[#C58B45]" />
            for local shopping
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
