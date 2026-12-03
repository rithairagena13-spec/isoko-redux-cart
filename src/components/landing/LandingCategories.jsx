
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const categories = [
  {
    name: "Fresh & Grocery",
    description: "Fresh picks for everyday living",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=85",
    number: "01",
  },
  {
    name: "Fashion & Style",
    description: "Express yourself with confidence",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85",
    number: "02",
  },
  {
    name: "Home & Living",
    description: "Thoughtful pieces for your space",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85",
    number: "03",
  },
  {
    name: "Arts & Crafts",
    description: "Discover creativity and culture",
    image:
      "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=900&q=85",
    number: "04",
  },
];

export default function LandingCategories() {
  return (
    <section id="shop" className="w-full bg-white pt-24 pt-36 lg:pb-44">
      <div
        className="mx-auto"
        style={{
          width: "90%",
          maxWidth: "1360px",
          marginInline: "auto",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#C58B45]">
              Explore Isoko
            </p>

            <h2 className="max-w-xl text-4xl font-bold leading-tight text-[#173F35] md:text-5xl">
              Everything you love, in one place.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#252820]/60">
            From everyday essentials to special discoveries, explore
            collections made to bring more meaning to your shopping.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <motion.a
              href="#products"
              key={category.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              whileHover={{ y: -8 }}
              className="group relative h-[390px] overflow-hidden rounded-3xl bg-[#173F35]"
            >
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#102D26] via-[#102D26]/20 to-transparent" />

              <span className="absolute right-5 top-5 rounded-full border border-white/40 bg-black/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                {category.number}
              </span>

              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="mb-2 text-xs font-medium text-white/70">
                  {category.description}
                </p>

                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-bold text-white">
                    {category.name}
                  </h3>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C58B45] text-white transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight size={19} />
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
