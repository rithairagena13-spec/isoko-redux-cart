
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const heroSlides = [
  {
    image:
      "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=2000&q=90",
    title: "Discover local.",
    highlight: "Shop meaningful.",
    description:
      "Explore beautiful crafts, unique finds, and products made with creativity and care.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=2000&q=90",
    title: "Fresh choices.",
    highlight: "Everyday living.",
    description:
      "Find everyday essentials and fresh products while supporting local sellers.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2000&q=90",
    title: "Find your style.",
    highlight: "Express yourself.",
    description:
      "Discover collections that bring together personal style and local creativity.",
  },
];

export default function LandingHero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const slide = heroSlides[activeSlide];

  return (
    <section className="relative flex min-h-[680px] items-center overflow-hidden bg-[#173F35] md:min-h-[760px] lg:min-h-[820px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.image}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt="Isoko marketplace collection"
            className="h-full w-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-r from-[#102D26]/95 via-[#102D26]/75 to-[#102D26]/20" />
      <div className="absolute inset-0 bg-black/10" />

      <div
  className="relative z-10 py-28 lg:py-36"
  style={{
    width: "90%",
    maxWidth: "1360px",
    marginInline: "auto",
  }}
>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-md">
              <Sparkles size={17} className="text-[#E3B56D]" />
              Discover the beauty of local shopping
            </div>

            <h1 className="text-5xl font-bold leading-[1.15] tracking-tight text-white md:text-7xl lg:text-8xl">
              {slide.title}
              <br />
              <span className="font-serif italic text-[#E3B56D]">
                {slide.highlight}
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-white/80 md:text-lg">
              {slide.description}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#shop"
                className="group inline-flex min-h-[60px] items-center gap-3 rounded-full bg-[#C58B45] px-9 py-5 font-semibold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-[#A96F2F]"
              >
                Explore the market
                <ArrowRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              <a
                href="#story"
                className="inline-flex min-h-[60px] items-center rounded-full border border-white/50 px-9 py-5 font-semibold text-white transition-colors hover:bg-white hover:text-[#173F35]"
              >
                Our story
              </a>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-16 flex items-center gap-3">
          {heroSlides.map((item, index) => (
            <button
              key={item.title}
              type="button"
              aria-label={`Show slide ${index + 1}`}
              aria-current={activeSlide === index ? "true" : undefined}
              onClick={() => setActiveSlide(index)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                activeSlide === index
                  ? "w-14 bg-[#E3B56D]"
                  : "w-7 bg-white/50 hover:bg-white"
              }`}
            />
          ))}

          <span className="ml-3 text-sm font-medium tracking-widest text-white/70">
            0{activeSlide + 1} / 0{heroSlides.length}
          </span>
        </div>
      </div>
    </section>
  );
}
