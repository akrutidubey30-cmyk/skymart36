import products from "../data/products";
import ProductCard from "./ProductCard";
import "./FeaturedProducts.css";

function FeaturedProducts() {
  return (
    <section className="featured">

      <h1>🔥 Featured Products</h1>

      <p>Best Selling Products of SkyMart</p>

      <div className="featured-grid">

        {products.slice(0,4).map((product)=>(
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}

      </div>

    </section>
  );
}

export default FeaturedProducts;