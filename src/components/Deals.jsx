import "./Deals.css";

function Deals() {
  return (
    <section className="deals">

      <h1>💥 Today's Deals</h1>

      <div className="deal-container">

        <div className="deal-card">
          <h2>50% OFF</h2>
          <p>On Electronics</p>
        </div>

        <div className="deal-card">
          <h2>30% OFF</h2>
          <p>Fashion Collection</p>
        </div>

        <div className="deal-card">
          <h2>Buy 1 Get 1</h2>
          <p>Accessories</p>
        </div>

      </div>

    </section>
  );
}

export default Deals;