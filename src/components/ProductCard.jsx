import "./ProductCard.css";
import { ShoppingCart, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const navigate = useNavigate();

  const addToCart = (e) => {
    e.stopPropagation();

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        ...product,
        quantity: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(`${product.name} added to cart!`);
  };

  const addToWishlist = (e) => {
    e.stopPropagation();

    let wishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    const alreadyExists = wishlist.find(
      (item) => item.id === product.id
    );

    if (alreadyExists) {
      alert("Already in Wishlist ❤️");
      return;
    }

    wishlist.push(product);

    localStorage.setItem(
      "wishlist",
      JSON.stringify(wishlist)
    );

    alert(`${product.name} added to Wishlist ❤️`);
  };

  return (
    <div className="product-card">
      <button
        className="wishlist-btn"
        onClick={addToWishlist}
      >
        <Heart size={20} />
      </button>

      <img
        src={product.image}
        alt={product.name}
        className="product-image"
        onClick={() => navigate(`/product/${product.id}`)}
      />

      <div className="product-info">
        <span className="category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p>⭐ {product.rating}</p>

        <div className="bottom">
          <h2>₹{product.price}</h2>

          <button onClick={addToCart}>
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;