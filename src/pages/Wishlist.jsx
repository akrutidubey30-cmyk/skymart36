import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Wishlist.css";

function Wishlist() {

  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {

    const items =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    setWishlist(items);

  }, []);

  const updateWishlist = (items) => {
    setWishlist(items);
    localStorage.setItem(
      "wishlist",
      JSON.stringify(items)
    );
  };

  const removeItem = (id) => {

    const updated = wishlist.filter(
      (item) => item.id !== id
    );

    updateWishlist(updated);

  };

  const clearWishlist = () => {

    updateWishlist([]);

  };

  const moveToCart = (product) => {

    let cart =
      JSON.parse(localStorage.getItem("cart")) || [];

    const exists = cart.find(
      (item) => item.id === product.id
    );

    if (exists) {

      exists.quantity += 1;

    } else {

      cart.push({
        ...product,
        quantity:1,
      });

    }

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );

    removeItem(product.id);

    alert("Moved To Cart");

  };

  return (
    <>
      <Navbar />

      <div className="wishlist-page">

        <div className="wishlist-top">

          <h1>❤️ My Wishlist</h1>

          {wishlist.length > 0 && (

            <button
              className="clear-btn"
              onClick={clearWishlist}
            >
              Clear Wishlist
            </button>

          )}

        </div>

        {wishlist.length===0 ? (

          <h2 className="empty">
            Your Wishlist is Empty.
          </h2>

        ) : (

          <div className="wishlist-grid">

            {wishlist.map((item)=>(

              <div
                className="wishlist-card"
                key={item.id}
              >

                <img
                  src={item.image}
                  alt={item.name}
                />

                <h3>{item.name}</h3>

                <p>₹{item.price}</p>

                <div className="wishlist-buttons">

                  <button
                    className="cart-btn"
                    onClick={() => moveToCart(item)}
                  >
                    Move To Cart
                  </button>

                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

      <Footer />
    </>
  );
}

export default Wishlist;