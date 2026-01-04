import { filterProducts } from "../utils/filterProducts";
import ProductCard from "./ProductCard";

function ProductList({ products, filters, addToCart }) {
  const filtered = filterProducts(products, filters);

  if (filtered.length === 0) {
    return <p>No products found</p>;
  }

  return (
    <div style={{
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
  gap: "20px"
}}>

      {filtered.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
}

export default ProductList;
