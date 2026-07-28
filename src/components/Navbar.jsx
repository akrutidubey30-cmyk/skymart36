import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  ShoppingCart,
  Heart,
  User,
} from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  useEffect(() => {
    const updateCounts = () => {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      const wishlist =
        JSON.parse(localStorage.getItem("wishlist")) || [];

      const totalCart = cart.reduce(
        (sum, item) => sum + (item.quantity || 1),
        0
      );

      setCartCount(totalCart);
      setWishlistCount(wishlist.length);
    };

    updateCounts();

    window.addEventListener("storage", updateCounts);
    window.addEventListener("focus", updateCounts);

    return () => {
      window.removeEventListener("storage", updateCounts);
      window.removeEventListener("focus", updateCounts);
    };
  }, []);

  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        SkyMart
      </Link>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>

        <li><Link to="/">Home</Link></li>

        <li><Link to="/shop">Shop</Link></li>

        <li>
          <Link to="/wishlist">
            <Heart size={20} />
            {wishlistCount > 0 &&
              <span className="badge">{wishlistCount}</span>}
          </Link>
        </li>

        <li>
          <Link to="/cart">
            <ShoppingCart size={20} />
            {cartCount > 0 &&
              <span className="badge">{cartCount}</span>}
          </Link>
        </li>

        <li><Link to="/orders">Orders</Link></li>

        <li>
          <Link to="/profile">
            <User size={20} />
          </Link>
        </li>

        <li>
          <Link to="/login" className="login-btn">
            Login
          </Link>
        </li>

        <li>
          <Link to="/signup" className="signup-btn">
            Sign Up
          </Link>
        </li>

      </ul>

      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

    </nav>
  );
}

export default Navbar;