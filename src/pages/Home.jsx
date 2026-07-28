import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import FlashSale from "../components/FlashSale";
import TrendingProducts from "../components/TrendingProducts";
import FeaturedProducts from "../components/FeaturedProducts";
import Deals from "../components/Deals";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import LoginHero from "../components/LoginHero";

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <Categories />

      <FlashSale />

      <TrendingProducts />

      <FeaturedProducts />

      <Deals />

      <Testimonials />

      <Footer />
      
      <LoginHero />
    </>
  );
}

export default Home;