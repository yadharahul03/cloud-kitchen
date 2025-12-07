import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

export default function Cart() {
  const { cart, removeFromCart, placeOrder } = useCart();
  const { showToast } = useToast();

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div>
      <h2>Your Cart</h2>
      {cart.length === 0 && <p>Your cart is empty.</p>}

      {cart.map((item) => (
        <div key={item.id} className="card cart-item">
          <div>
            <strong>{item.name}</strong> (x{item.qty})
            <p>₹{item.price} each</p>
          </div>
          <div>
            <p>Subtotal: ₹{item.price * item.qty}</p>
            <button
              className="btn-danger btn-sm"
              onClick={() => {
                removeFromCart(item.id);
                showToast("Item removed ❌", "error");
              }}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      {cart.length > 0 && (
        <div className="card cart-summary">
          <h3>Total: ₹{total}</h3>
          <button
            className="btn"
            onClick={() => {
              placeOrder();
              showToast("Order placed successfully ✔", "success");
            }}
          >
            Place Order
          </button>
        </div>
      )}
    </div>
  );
}
