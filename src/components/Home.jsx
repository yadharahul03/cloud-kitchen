import { useState } from "react";
import menuData from "../data/menuData";
import { useCart } from "../context/CartContext";
import ItemCard from "./ItemCard";

export default function Home() {
  const { addToCart } = useCart();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", "Pizza", "Burgers", "Snacks", "Rice"];

  // FILTERING LOGIC
  const filteredItems = menuData.filter((item) => {
    const matchSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());

    const matchCategory =
      category === "All" ? true : item.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <div>
      <h2>Menu</h2>

      {/* Search Bar */}
      <input
        className="input"
        placeholder="Search dishes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ maxWidth: "350px" }}
      />

      {/* Category Tabs */}
      <div className="tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`tab-btn ${cat === category ? "active-tab" : ""}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu Items */}
      <div className="grid">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} onAdd={() => addToCart(item)} />
          ))
        ) : (
          <p>No items found.</p>
        )}
      </div>
    </div>
  );
}
