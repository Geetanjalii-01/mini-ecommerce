import { useEffect, useState } from "react";
import ProductList from "./components/ProductList";
import Filters from "./components/Filters";
import Cart from "./components/Cart";
import { useCart } from "./hooks/useCart";

function App() {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    category: "all",
    sort: "",
  });

  const cart = useCart();

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=20")
      .then(res => res.json())
      .then(data => {
        const updated = data.products.map(p => ({
          ...p,
          stock: Math.floor(Math.random() * 5) + 1,
        }));
        setProducts(updated);
      });
  }, []);

  return (
    <div style={{ display: "flex", padding: "20px", gap: "20px" }}>
      <div style={{ flex: 3 }}>
        <h2>Mini E-Commerce</h2>

        <Filters
          filters={filters}
          setFilters={setFilters}
          products={products}
        />

        <ProductList
          products={products}
          filters={filters}
          addToCart={cart.addToCart}
        />
      </div>

      <div style={{ flex: 1 }}>
        <Cart {...cart} />
      </div>
    </div>
  );
}

export default App;
