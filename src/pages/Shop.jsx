import { useState } from "react";
import Navbar from "../components/Navbar";
import Products from "../components/Products";
import Footer from "../components/Footer";
import "./Shop.css";

function Shop() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  return (
    <>
      <Navbar />

      <section className="shop-page">

        <h1>🛍 Shop</h1>

        <div className="shop-controls">

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>All</option>
            <option>Electronics</option>
            <option>Wearables</option>
            <option>Fashion</option>
            <option>Gaming</option>
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Sort By</option>
            <option value="low">Price : Low to High</option>
            <option value="high">Price : High to Low</option>
            <option value="rating">Highest Rating</option>
          </select>

        </div>

        <Products
          search={search}
          category={category}
          sort={sort}
        />

      </section>

      <Footer />
    </>
  );
}

export default Shop;