import { useToast } from "../context/ToastContext";

export default function ItemCard({ item, onAdd }) {
  const { showToast } = useToast();

  return (
    <div className="card item-card">
      <img src={item.image} alt={item.name} className="item-img" />
      <h3>{item.name}</h3>
      <p className="item-desc">{item.description}</p>
      <p className="item-meta">
        <span>{item.category}</span>
        <span>₹{item.price}</span>
      </p>
      <button
        className="btn btn-sm"
        onClick={() => {
          onAdd();
          showToast(`${item.name} added to cart 🍕`, "success");
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}
