import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

export default function Orders() {
  const { orders, updateOrderStatus } = useCart();
  const { showToast } = useToast();

  return (
    <div>
      <h2>Your Orders</h2>

      {orders.length === 0 && <p>No orders yet.</p>}

      {orders.map((order) => {
        const status = order.status || "Placed";

        return (
          <div key={order.id} className="card order-card">
            <p>
              <strong>Order ID:</strong> {order.id}
            </p>
            <p>
              <strong>Placed At:</strong> {order.createdAt}
            </p>

            <h3>Items:</h3>
            <ul>
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.name} x {item.qty} — ₹{item.price * item.qty}
                </li>
              ))}
            </ul>

            <p>
              <strong>Total:</strong> ₹{order.total}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              <span
                className={`status-badge status-${status
                  .replace(/ /g, "")
                  .trim()}`}
              >
                {status}
              </span>
            </p>

            {status !== "Delivered" && (
              <button
                className="btn btn-sm"
                onClick={() => {
                  updateOrderStatus(order.id);
                  showToast("Order moved to next stage 🚚", "info");
                }}
              >
                Move to Next Stage →
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
