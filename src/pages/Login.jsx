import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import LoginHero from "../components/LoginHero";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please create an account first.");
      return;
    }

    if (email === user.email && password === user.password) {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/home");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="login-page">

      <LoginHero />

      <div className="login-right">

        <div className="login-box">

          <h1>Sign In</h1>

          <p className="subtitle">
            Welcome back! Login to continue.
          </p>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={login}>
            Sign In
          </button>

          <p className="signup-text">
            Don't have an account?
            <Link to="/signup"> Create One</Link>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;