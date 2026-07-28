import "./Categories.css";
import { useNavigate } from "react-router-dom";

function Categories() {
  const navigate = useNavigate();

  const categories = [
    {
      name: "Electronics",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
    },
    {
      name: "Fashion",
      image:
        "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600",
    },
    {
      name: "Gaming",
      image:
        "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600",
    },
    {
      name: "Watches",
      image:
        "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600",
    },
    {
      name: "Shoes",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    },
    {
      name: "Beauty",
      image:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600",
    },
  ];

  return (
    <section className="categories">

      <h2>Shop by Categories</h2>

      <div className="category-grid">

        {categories.map((item, index) => (

          <div
            className="category-card"
            key={index}
            onClick={() => navigate("/shop")}
          >

            <img
              src={item.image}
              alt={item.name}
            />

            <h3>{item.name}</h3>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Categories;