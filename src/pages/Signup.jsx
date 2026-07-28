import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import LoginHero from "../components/LoginHero";
import "./Login.css";

function Signup() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = () => {

    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    const user = {
      name,
      email,
      password,
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Account Created Successfully!");

    navigate("/login");

  };

  return (

    <div className="login-page">

      <LoginHero />

      <div className="login-right">

        <div className="login-box">

          <h1>Create Account</h1>

          <p className="subtitle">
            Join SkyMart today
          </p>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button onClick={register}>
            Create Account
          </button>

          <p className="signup-text">

            Already have an account?

            <Link to="/login">
              Sign In
            </Link>

          </p>

        </div>

      </div>

    </div>

  );

}

export default Signup;