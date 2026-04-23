// =============================================
// context/AuthContext.jsx - Global Auth State
// =============================================

import React, { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";

// Create the context
const AuthContext = createContext(null);

// Base URL from environment variable
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// ── AuthProvider Component ──────────────────
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);       // Logged-in user data
  const [loading, setLoading] = useState(true); // Check localStorage on mount

  // On app load: restore user from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("grievanceUser");
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      setUser(parsed);
      // Set axios default auth header
      axios.defaults.headers.common["Authorization"] = `Bearer ${parsed.token}`;
    }
    setLoading(false);
  }, []);

  // ── Register ─────────────────────────────
  const register = async (name, email, password) => {
    const { data } = await axios.post(`${API_URL}/register`, { name, email, password });
    setUser(data);
    localStorage.setItem("grievanceUser", JSON.stringify(data));
    axios.defaults.headers.common["Authorization"] = `Bearer ${data.token}`;
    return data;
  };

  // ── Login ─────────────────────────────────
  const login = async (email, password) => {
    const { data } = await axios.post(`${API_URL}/login`, { email, password });
    setUser(data);
    localStorage.setItem("grievanceUser", JSON.stringify(data));
    axios.defaults.headers.common["Authorization"] = `Bearer ${data.token}`;
    return data;
  };

  // ── Logout ────────────────────────────────
  const logout = () => {
    setUser(null);
    localStorage.removeItem("grievanceUser");
    delete axios.defaults.headers.common["Authorization"];
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context anywhere
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};

export default AuthContext;
