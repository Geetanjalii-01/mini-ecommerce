function CartItem({ item, removeFromCart, updateQty }) {
  return (
    <div>
      <p>{item.title}</p>

      <input
        type="number"
        min="1"
        max={item.stock}
        value={item.qty}
        onChange={e => updateQty(item.id, Number(e.target.value))}
      />

      <button onClick={() => removeFromCart(item.id)}>Remove</button>
    </div>
  );
}

export default CartItem;
