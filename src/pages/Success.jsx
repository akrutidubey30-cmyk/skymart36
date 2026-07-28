import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Success.css";

function Success() {
  const navigate = useNavigate();

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length > 0) {
      const orders =
        JSON.parse(localStorage.getItem("orders")) || [];

      const newOrder = {
        id: "ORD" + Date.now(),
        date: new Date().toLocaleString(),
        items: cart,
      };

      orders.push(newOrder);

      localStorage.setItem("orders", JSON.stringify(orders));

      localStorage.removeItem("cart");
    }
  }, []);

  return (
    <>
      <Navbar />

      <div className="success-container">

        <h1>🎉 Order Placed Successfully!</h1>

        <p>
          Thank you for shopping with SkyMart.
        </p>

        <button
          onClick={() => navigate("/orders")}
        >
          View My Orders
        </button>

      </div>
    </>
  );
}

export default Success;