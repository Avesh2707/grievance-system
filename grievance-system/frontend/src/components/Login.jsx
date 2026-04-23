// =============================================
// components/Login.jsx - Login Form
// =============================================

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(formData.email, formData.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* Left: Branding Panel */}
      <div className="auth-hero">
        <div className="auth-hero-content">
          <div className="auth-logo">🎓</div>
          <h1>Student Grievance<br />Management System</h1>
          <p>A transparent and efficient platform to report and track your college complaints.</p>
          <div className="auth-features">
            <div className="auth-feature-item">✅ Secure & Private</div>
            <div className="auth-feature-item">📋 Track Your Grievances</div>
            <div className="auth-feature-item">⚡ Real-time Updates</div>
          </div>
        </div>
      </div>

      {/* Right: Login Form */}
      <div className="auth-form-panel">
        <div className="auth-form-card">
          <h2>Welcome Back</h2>
          <p className="auth-subtitle">Login to manage your grievances</p>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary auth-btn" disabled={loading}>
              {loading ? <><span className="spinner"></span> Logging in...</> : "Login"}
            </button>
          </form>

          <p className="auth-switch">
            New student?{" "}
            <Link to="/register">Register here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
