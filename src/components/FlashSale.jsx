import "./FlashSale.css";
import { Link } from "react-router-dom";

function FlashSale() {
  const offers = [
    {
      id: 1,
      title: "Wireless Headphones",
      discount: "50% OFF",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    },
    {
      id: 2,
      title: "Smart Watch",
      discount: "40% OFF",
      image:
        "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600",
    },
    {
      id: 3,
      title: "Running Shoes",
      discount: "35% OFF",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    },
  ];

  return (
    <section className="flash-sale">

      <div className="sale-header">
        <h2>⚡ Flash Sale</h2>
        <p>Limited Time Offers - Grab Them Before They're Gone!</p>
      </div>

      <div className="sale-grid">

        {offers.map((item) => (

          <div className="sale-card" key={item.id}>

            <span className="discount">
              {item.discount}
            </span>

            <img src={item.image} alt={item.title} />

            <h3>{item.title}</h3>

            <Link to="/shop">
              <button>Buy Now</button>
            </Link>

          </div>

        ))}

      </div>

    </section>
  );
}

export default FlashSale;