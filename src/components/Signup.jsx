import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();

    if (!email.trim()) return alert("Email required");
    const regex = /\S+@\S+\.\S+/;
    if (!regex.test(email)) return alert("Invalid email");
    if (password.length < 4) return alert("Password min 4 chars");

    localStorage.setItem("ck_user", JSON.stringify({ email, password }));
    alert("Account created! Please login.");
    navigate("/login");
  };

  return (
    <div className="auth-container">
      <div className="card auth-card">
        <h2>Sign Up</h2>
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
            Create Account
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
