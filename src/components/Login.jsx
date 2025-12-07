import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("ck_user"));

    if (!savedUser) {
      alert("No account found. Please sign up first.");
      return;
    }

    if (email !== savedUser.email || password !== savedUser.password) {
      alert("Incorrect email or password");
      return;
    }

    // login through context
    login(email);

    navigate("/", { replace: true });
  };

  return (
    <div className="auth-container">
      <div className="card auth-card">
        <h2>Login</h2>

        <form onSubmit={submit}>
          <input
            className="input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="input"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn auth-btn" type="submit">
            Login
          </button>
        </form>

        <p className="auth-footer">
          Don’t have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}
