import CartItem from "./CartItem";

function Cart({ cartItems, totalItems, totalPrice, removeFromCart, updateQty }) {
  if (cartItems.length === 0) {
    return <p>Your cart is empty</p>;
  }

  return (
    <div style={{ width: "30%" }}>
      <h3>Cart</h3>

      {cartItems.map(item => (
        <CartItem
          key={item.id}
          item={item}
          removeFromCart={removeFromCart}
          updateQty={updateQty}
        />
      ))}

      <hr />
      <p>Total items: {totalItems}</p>
      <p>Total price: ₹{totalPrice}</p>
    </div>
  );
}

export default Cart;
