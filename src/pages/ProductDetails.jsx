import { useParams } from "react-router-dom";
import { ShoppingCart, Heart } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import products from "../data/products";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  const addToCart = () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(
      (item) => item.id === product.id
    );

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        ...product,
        quantity: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product Added To Cart");
  };

  const addToWishlist = () => {
    let wishlist =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    const exists = wishlist.find(
      (item) => item.id === product.id
    );

    if (!exists) {
      wishlist.push(product);

      localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
      );
    }

    alert("Added To Wishlist");
  };

  return (
    <>
      <Navbar />

      <section className="details">

        <div className="details-image">

          <img
            src={product.image}
            alt={product.name}
          />

        </div>

        <div className="details-info">

          <span>{product.category}</span>

          <h1>{product.name}</h1>

          <h2>₹{product.price}</h2>

          <p className="rating">
            ⭐ {product.rating} / 5
          </p>

          <p className="description">
            Experience premium quality with this
            amazing product. Designed using modern
            materials to deliver the best performance,
            comfort and durability.
          </p>

          <div className="buttons">

            <button
              className="cart-btn"
              onClick={addToCart}
            >
              <ShoppingCart size={20} />
              Add To Cart
            </button>

            <button
              className="wish-btn"
              onClick={addToWishlist}
            >
              <Heart size={20} />
              Wishlist
            </button>

          </div>

          <div className="specs">

            <h3>Specifications</h3>

            <ul>
              <li>✔ Premium Quality</li>
              <li>✔ 1 Year Warranty</li>
              <li>✔ Fast Delivery</li>
              <li>✔ Easy Return</li>
            </ul>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default ProductDetails;