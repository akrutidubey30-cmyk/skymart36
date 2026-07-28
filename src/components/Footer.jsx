import "./Footer.css";
import { Link } from "react-router-dom";

import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h2>SkyMart</h2>

          <p>
            Your one-stop destination for online shopping.
            Shop with confidence at the best prices.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/profile">Profile</Link>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>

          <p>📞 +91 9876543210</p>
          <p>📧 support@skymart.com</p>
          <p>📍 Lucknow, Uttar Pradesh</p>
        </div>

        <div className="footer-section">
          <h3>Follow Us</h3>

          <div className="social-icons">
            <FaFacebook />
            <FaInstagram />
            <FaTwitter />
            <FaLinkedin />
          </div>
        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 SkyMart. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;