function ProductCard({ product, addToCart }) {
  const outOfStock = product.stock === 0;

  return (
    <div style={{
      background: "white",
      borderRadius: "8px",
      padding: "15px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between"
    }}>
      <div>
        <h4 style={{ margin: "0 0 5px 0" }}>{product.title}</h4>
        <p style={{ fontWeight: "bold" }}>₹{product.price}</p>
        <p style={{ fontSize: "12px", color: "#555" }}>{product.category}</p>
        <p style={{ color: outOfStock ? "red" : "green" }}>
          {outOfStock ? "Out of stock" : "In stock"}
        </p>
      </div>

      <button
        disabled={outOfStock}
        onClick={() => addToCart(product)}
        style={{
          marginTop: "10px",
          padding: "8px",
          border: "none",
          borderRadius: "5px",
          background: outOfStock ? "#ccc" : "#2563eb",
          color: "white"
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
