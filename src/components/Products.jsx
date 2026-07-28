import products from "../data/products";
import ProductCard from "./ProductCard";
import "./Products.css";

function Products({ search = "", category = "All" }) {
  const filteredProducts = products.filter((product) => {
    const matchSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" ||
      product.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <div className="products-grid">
      {filteredProducts.length > 0 ? (
        filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))
      ) : (
        <h2>No Products Found</h2>
      )}
    </div>
  );
}

export default Products;