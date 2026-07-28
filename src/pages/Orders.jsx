import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    setOrders(savedOrders.reverse());
  }, []);

  return (
    <>
      <Navbar />

      <div className="orders-page">

        <h1>📦 My Orders</h1>

        {orders.length === 0 ? (
          <h2>No Orders Found</h2>
        ) : (
          orders.map((order) => (

            <div
              className="order-card"
              key={order.id}
            >

              <div className="order-header">

                <div>
                  <h3>Order #{order.id}</h3>

                  <p>
                    Date : {order.date}
                  </p>
                </div>

                <span className="status">
                  {order.status}
                </span>

              </div>

              <div className="customer-info">

                <h4>Customer Details</h4>

                <p>
                  <strong>Name:</strong> {order.customer.name}
                </p>

                <p>
                  <strong>Phone:</strong> {order.customer.phone}
                </p>

                <p>
                  <strong>City:</strong> {order.customer.city}
                </p>

                <p>
                  <strong>Payment:</strong>{" "}
                  {order.customer.payment}
                </p>

              </div>

              <div className="ordered-products">

                {order.items.map((item) => (

                  <div
                    className="ordered-item"
                    key={item.id}
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                    />

                    <div>

                      <h4>{item.name}</h4>

                      <p>
                        ₹{item.price}
                      </p>

                      <p>
                        Qty : {item.quantity}
                      </p>

                    </div>

                  </div>

                ))}

              </div>

            </div>

          ))
        )}

      </div>

      <Footer />
    </>
  );
}

export default Orders;