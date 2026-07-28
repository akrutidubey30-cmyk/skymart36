import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Cart.css";

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(items);
  }, []);

  const updateCart = (updated) => {
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const increaseQty = (id) => {
    const updated = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    updateCart(updated);
  };

  const decreaseQty = (id) => {
    const updated = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    updateCart(updated);
  };

  const removeItem = (id) => {
    const updated = cart.filter(
      (item) => item.id !== id
    );

    updateCart(updated);
  };

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = subtotal > 0 ? 99 : 0;

  const gst = subtotal * 0.18;

  const total = subtotal + shipping + gst;

  return (
    <>
      <Navbar />

      <div className="cart-page">

        <h1>🛒 My Cart</h1>

        {cart.length === 0 ? (
          <h2>Your cart is empty.</h2>
        ) : (
          <>

            <div className="cart-items">

              {cart.map((item) => (

                <div
                  className="cart-card"
                  key={item.id}
                >

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="cart-info">

                    <h3>{item.name}</h3>

                    <p>₹{item.price}</p>

                    <div className="qty-box">

                      <button
                        onClick={() =>
                          decreaseQty(item.id)
                        }
                      >
                        -
                      </button>

                      <span>
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          increaseQty(item.id)
                        }
                      >
                        +
                      </button>

                    </div>

                  </div>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      removeItem(item.id)
                    }
                  >
                    Remove
                  </button>

                </div>

              ))}

            </div>

            <div className="cart-summary">

              <h2>Order Summary</h2>

              <p>
                Subtotal
                <span>₹{subtotal.toFixed(2)}</span>
              </p>

              <p>
                Shipping
                <span>₹{shipping}</span>
              </p>

              <p>
                GST (18%)
                <span>₹{gst.toFixed(2)}</span>
              </p>

              <hr />

              <h3>
                Total
                <span>₹{total.toFixed(2)}</span>
              </h3>

              <Link to="/checkout">

                <button className="checkout-btn">
                  Proceed to Checkout
                </button>

              </Link>

            </div>

          </>
        )}

      </div>

      <Footer />
    </>
  );
}

export default Cart;