import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";

export default function Layout() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-left">
          <Link to="/" className="brand">
            Cloud Kitchen
          </Link>
        </div>

        <div className="nav-right">

          {/* 🔘 THEME TOGGLE BUTTON */}
          <button className="btn btn-sm" onClick={toggleTheme}>
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          {/* PAGE LINKS */}
          <Link to="/cart" className="nav-item">
            Cart ({cart.length})
          </Link>

          <Link to="/orders" className="nav-item">
            Orders
          </Link>

          <Link to="/profile" className="nav-item">
            Profile
          </Link>

          {/* LOGOUT BUTTON */}
          <button className="btn-danger btn-sm" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      {/* PAGE CONTENT */}
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
