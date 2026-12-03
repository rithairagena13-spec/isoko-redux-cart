
import LandingNavbar from "../components/landing/LandingNavbar";
import LandingHero from "../components/landing/LandingHero";
import LandingCategories from "../components/landing/LandingCategories";
import LandingFooter from "../components/landing/LandingFooter";
import ProductGrid from "../features/products/ProductGrid";
import CartDrawer from "../features/cart/CartDrawer";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#F5F1E8]">
      <LandingNavbar />

      <LandingHero />

      <div className="h-24 w-full bg-white lg:h-32" />

      <LandingCategories />

      <div className="h-24 w-full bg-white lg:h-32" />

      <ProductGrid />

      <LandingFooter />

      <CartDrawer />
    </main>
  );
}
