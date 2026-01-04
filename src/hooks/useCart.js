import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "ADD":
      const existing = state.find(i => i.id === action.product.id);
      if (existing) {
        if (existing.qty < action.product.stock) {
          return state.map(i =>
            i.id === existing.id ? { ...i, qty: i.qty + 1 } : i
          );
        }
        return state;
      }
      return [...state, { ...action.product, qty: 1 }];

    case "REMOVE":
      return state.filter(i => i.id !== action.id);

    case "UPDATE":
      return state.map(i =>
        i.id === action.id ? { ...i, qty: action.qty } : i
      );

    default:
      return state;
  }
}

export function useCart() {
  const [cartItems, dispatch] = useReducer(reducer, []);

  const totalItems = cartItems.reduce((a, b) => a + b.qty, 0);
  const totalPrice = cartItems.reduce((a, b) => a + b.qty * b.price, 0);

  return {
    cartItems,
    totalItems,
    totalPrice,
    addToCart: product => dispatch({ type: "ADD", product }),
    removeFromCart: id => dispatch({ type: "REMOVE", id }),
    updateQty: (id, qty) => dispatch({ type: "UPDATE", id, qty })
  };
}
