import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id) =>
    setCart((prev) => prev.filter((i) => i.id !== id));

  const clearCart = () => setCart([]);

  const placeOrder = () => {
    if (cart.length === 0) return;

    const newOrder = {
      id: Date.now(),
      items: cart,
      total: cart.reduce((sum, item) => sum + item.price * item.qty, 0),
      createdAt: new Date().toLocaleString(),
      status: "Placed", // IMPORTANT
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
  };

  // 🔥 FIXED STATUS TRANSITION LOGIC
  const updateOrderStatus = (orderId) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;

        const next = {
          Placed: "Preparing",
          Preparing: "Out for Delivery",
          "Out for Delivery": "Delivered",
          Delivered: "Delivered",
        };

        return {
          ...order,
          status: next[order.status] || "Placed",
        };
      })
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        placeOrder,
        orders,
        updateOrderStatus, // 🔥 DO NOT FORGET THIS
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
