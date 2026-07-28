import "./Hero.css";
import { Link } from "react-router-dom";

function Hero() {
  const hour = new Date().getHours();

  let greeting = "Good Evening";

  if (hour >= 5 && hour < 12) {
    greeting = "Good Morning";
  } else if (hour >= 12 && hour < 17) {
    greeting = "Good Afternoon";
  } else if (hour >= 17 && hour < 21) {
    greeting = "Good Evening";
  } else {
    greeting = "Good Night";
  }

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="login-hero">
      <div className="hero-logo">
        <span className="logo-icon">🛒</span>
        <h2>SkyMart</h2>
      </div>

      <div className="hero-content">
        <p className="greeting">{greeting}</p>

        <h1>Welcome Back</h1>

        <h3>{user?.name || "Guest"}</h3>

        <p className="hero-text">
          Sign in to continue your shopping journey with SkyMart.
          Discover amazing products, exclusive deals, and
          lightning-fast delivery.
        </p>
      </div>
    </div>
  );
}

export default Hero;