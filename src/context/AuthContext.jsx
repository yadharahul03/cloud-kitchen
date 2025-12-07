import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Load user ONLY if loggedIn == true
  useEffect(() => {
    const isLogged = localStorage.getItem("loggedIn") === "true";
    const saved = JSON.parse(localStorage.getItem("ck_user"));

    if (isLogged && saved) {
      setUser({ email: saved.email });
    }
  }, []);

  // Login
  const login = (email) => {
    setUser({ email });
    localStorage.setItem("loggedIn", "true");
  };

  // Logout (IMPORTANT FIX)
  const logout = () => {
    localStorage.removeItem("loggedIn");   // ❗ remove ONLY session
    setUser(null);                          // ❗ keep ck_user SAFE
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
