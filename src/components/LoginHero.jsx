import "./LoginHero.css";

function LoginHero() {
  const hour = new Date().getHours();

  let greeting = "GOOD EVENING";

  if (hour >= 5 && hour < 12) {
    greeting = "GOOD MORNING";
  } else if (hour >= 12 && hour < 17) {
    greeting = "GOOD AFTERNOON";
  } else if (hour >= 17 && hour < 21) {
    greeting = "GOOD EVENING";
  } else {
    greeting = "GOOD NIGHT";
  }

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <section className="login-hero">

      <div className="bg-circle circle1"></div>
      <div className="bg-circle circle2"></div>

      {/* Logo */}

      <div className="hero-header">

        <h2 className="logo">
          ⚡ <span>SkyMart</span>
        </h2>

      </div>

      {/* Content */}

      <div className="hero-content">

        <span className="greeting">
          {greeting}
        </span>
<h1 className="hero-title">
  <span className="welcome">Welcome</span>
</h1>

        <h3>
          {user && user.name ? user.name : "Guest"} 👋
        </h3>

        <p>
          Shop smarter with premium products,
          exclusive deals, secure checkout
          and lightning-fast delivery.
        </p>

      </div>

      {/* Stats */}

      <div className="stats">

        <div className="card">

          <h2>20K+</h2>

          <p>Products</p>

        </div>

        <div className="card">

          <h2>50K+</h2>

          <p>Users</p>

        </div>

        <div className="card">

          <h2>4.9★</h2>

          <p>Rating</p>

        </div>

      </div>

    </section>
  );
}

export default LoginHero;