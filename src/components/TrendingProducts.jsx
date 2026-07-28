import "./TrendingProducts.css";
import { ShoppingCart, Heart } from "lucide-react";

function TrendingProducts() {
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: "₹2,499",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    },
    {
      id: 2,
      name: "Gaming Mouse",
      price: "₹1,499",
      image:
        "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600",
    },
    {
      id: 3,
      name: "Smart Watch",
      price: "₹3,999",
      image:
        "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600",
    },
    {
      id: 4,
      name: "Running Shoes",
      price: "₹2,999",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    },
  ];

  return (
    <section className="trending">

      <div className="trending-title">
        <h2>🔥 Trending Products</h2>
        <p>Most Popular Products This Week</p>
      </div>

      <div className="trending-grid">

        {products.map((product) => (

          <div className="trend-card" key={product.id}>

            <span className="new-badge">NEW</span>

            <img src={product.image} alt={product.name} />

            <h3>{product.name}</h3>

            <p className="price">{product.price}</p>

            <div className="trend-buttons">

              <button className="cart-btn">
                <ShoppingCart size={18}/>
              </button>

              <button className="wish-btn">
                <Heart size={18}/>
              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default TrendingProducts;