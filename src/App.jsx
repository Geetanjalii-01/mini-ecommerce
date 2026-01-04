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
        // add fake stock
        const updated = data.products.map(p => ({
          ...p,
          stock: Math.floor(Math.random() * 5) // 0–4
        }));
        setProducts(updated);
      });
  }, []);

  return (
    return (
  <div>
    {/* HEADER */}
    <header
      style={{
        background: "#111827",
        color: "white",
        padding: "15px 30px",
        fontSize: "20px",
        fontWeight: "bold",
      }}
    >
      Mini E-Commerce
    </header>

    {/* MAIN CONTENT */}
    <div
      style={{
        display: "flex",
        padding: "20px",
        gap: "20px",
        background: "#f5f6fa",
        minHeight: "100vh",
      }}
    >
      {/* LEFT SIDE */}
      <div style={{ flex: 3 }}>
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

      {/* RIGHT SIDE CART */}
      <div
        style={{
          flex: 1,
          background: "white",
          padding: "15px",
          borderRadius: "8px",
          height: "fit-content",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        <Cart {...cart} />
      </div>
    </div>
  </div>
);

  );
}

export default App;
