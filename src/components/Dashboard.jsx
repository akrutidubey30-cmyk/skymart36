import "./Dashboard.css";
import { Package, ShoppingCart, Users, Star } from "lucide-react";

function Dashboard() {
  return (
    <section className="dashboard">

      <div className="welcome-card">
        <div>
          <h1>Welcome Back 👋</h1>
          <p>
            Discover the latest products, exclusive deals, and trending
            collections made just for you.
          </p>

          <button>Start Shopping</button>
        </div>

        <img
          src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700"
          alt="Shopping"
        />
      </div>

      <div className="stats">

        <div className="stat-card">
          <Package size={32} />
          <h2>250+</h2>
          <p>Products</p>
        </div>

        <div className="stat-card">
          <ShoppingCart size={32} />
          <h2>1500+</h2>
          <p>Orders</p>
        </div>

        <div className="stat-card">
          <Users size={32} />
          <h2>800+</h2>
          <p>Customers</p>
        </div>

        <div className="stat-card">
          <Star size={32} />
          <h2>4.9</h2>
          <p>Rating</p>
        </div>

      </div>

    </section>
  );
}

export default Dashboard;