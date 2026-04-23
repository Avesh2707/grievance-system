// =============================================
// components/Dashboard.jsx - Main Dashboard
// =============================================

import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import "./Dashboard.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// ── Initial form state ──────────────────────
const emptyForm = { title: "", description: "", category: "Academic", status: "Pending" };

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // State
  const [grievances, setGrievances] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);       // null = create mode, id = edit mode
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [showForm, setShowForm] = useState(false);

  // ── Show temporary toast message ──────────
  const showMessage = (text, type = "success") => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 3500);
  };

  // ── Fetch all grievances ───────────────────
  const fetchGrievances = useCallback(async () => {
    setFetchLoading(true);
    try {
      const { data } = await axios.get(`${API_URL}/grievances`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setGrievances(data);
    } catch (err) {
      if (err.response?.status === 401) { logout(); navigate("/login"); }
      else showMessage("Failed to fetch grievances", "error");
    } finally {
      setFetchLoading(false);
    }
  }, [user, logout, navigate]);

  useEffect(() => { fetchGrievances(); }, [fetchGrievances]);

  // ── Search grievances ─────────────────────
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return fetchGrievances();
    try {
      const { data } = await axios.get(
        `${API_URL}/grievances/search?title=${encodeURIComponent(searchTerm)}`,
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      setGrievances(data);
    } catch (err) {
      showMessage("Search failed", "error");
    }
  };

  // ── Clear search ──────────────────────────
  const clearSearch = () => { setSearchTerm(""); fetchGrievances(); };

  // ── Form submit: Create or Update ─────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editId) {
        // UPDATE mode
        await axios.put(`${API_URL}/grievances/${editId}`, form, {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        showMessage("Grievance updated successfully!");
      } else {
        // CREATE mode
        await axios.post(`${API_URL}/grievances`, form, {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        showMessage("Grievance submitted successfully!");
      }
      setForm(emptyForm);
      setEditId(null);
      setShowForm(false);
      fetchGrievances();
    } catch (err) {
      showMessage(err.response?.data?.message || "Something went wrong", "error");
    } finally {
      setLoading(false);
    }
  };

  // ── Pre-fill form for edit ─────────────────
  const handleEdit = (g) => {
    setForm({ title: g.title, description: g.description, category: g.category, status: g.status });
    setEditId(g._id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ── Delete grievance ──────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this grievance?")) return;
    try {
      await axios.delete(`${API_URL}/grievances/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      showMessage("Grievance deleted successfully!");
      fetchGrievances();
    } catch (err) {
      showMessage("Failed to delete grievance", "error");
    }
  };

  // ── Cancel edit / form ────────────────────
  const handleCancel = () => {
    setForm(emptyForm);
    setEditId(null);
    setShowForm(false);
  };

  // ── Logout ────────────────────────────────
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // ── Category badge helper ──────────────────
  const getCategoryClass = (cat) => `badge badge-${cat?.toLowerCase()}`;

  return (
    <div className="dashboard">
      {/* ── Navbar ── */}
      <nav className="navbar">
        <div className="container nav-inner">
          <div className="nav-brand">
            <span className="nav-logo">🎓</span>
            <span>Grievance Portal</span>
          </div>
          <div className="nav-right">
            <span className="nav-user">👤 {user?.name}</span>
            <button className="btn btn-outline btn-sm" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="container dashboard-body">
        {/* ── Toast Message ── */}
        {message.text && (
          <div className={`alert alert-${message.type === "error" ? "error" : "success"} toast`}>
            {message.text}
          </div>
        )}

        {/* ── Stats Row ── */}
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-number">{grievances.length}</div>
            <div className="stat-label">Total Grievances</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{grievances.filter(g => g.status === "Pending").length}</div>
            <div className="stat-label">Pending</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{grievances.filter(g => g.status === "Resolved").length}</div>
            <div className="stat-label">Resolved</div>
          </div>
        </div>

        {/* ── Submit / Edit Form ── */}
        {showForm ? (
          <div className="card form-card">
            <div className="form-card-header">
              <h3>{editId ? "✏️ Edit Grievance" : "📝 Submit New Grievance"}</h3>
              <button className="close-btn" onClick={handleCancel}>✕</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Title</label>
                  <input
                    type="text"
                    placeholder="Brief title of your issue"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    <option>Academic</option>
                    <option>Hostel</option>
                    <option>Transport</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  placeholder="Describe your grievance in detail..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  required
                />
              </div>

              {editId && (
                <div className="form-group">
                  <label>Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                  >
                    <option>Pending</option>
                    <option>Resolved</option>
                  </select>
                </div>
              )}

              <div className="form-actions">
                <button type="button" className="btn btn-outline" onClick={handleCancel}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? <><span className="spinner"></span> Saving...</> :
                   editId ? "Update Grievance" : "Submit Grievance"}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <button
            className="btn btn-primary new-grievance-btn"
            onClick={() => setShowForm(true)}
          >
            + Submit New Grievance
          </button>
        )}

        {/* ── Search Bar ── */}
        <div className="search-section card">
          <form className="search-form" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="🔍 Search grievances by title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-sm">Search</button>
            {searchTerm && (
              <button type="button" className="btn btn-outline btn-sm" onClick={clearSearch}>
                Clear
              </button>
            )}
          </form>
        </div>

        {/* ── Grievances List ── */}
        <div className="grievances-section">
          <h3 className="section-title">Your Grievances</h3>

          {fetchLoading ? (
            <div className="loading-state">
              <div className="spinner-large"></div>
              <p>Loading your grievances...</p>
            </div>
          ) : grievances.length === 0 ? (
            <div className="empty-state card">
              <div className="empty-icon">📭</div>
              <h4>No Grievances Found</h4>
              <p>You haven't submitted any grievances yet. Click the button above to get started.</p>
            </div>
          ) : (
            <div className="grievances-grid">
              {grievances.map((g) => (
                <div key={g._id} className="grievance-card card">
                  <div className="grievance-header">
                    <h4 className="grievance-title">{g.title}</h4>
                    <span className={`badge badge-${g.status === "Pending" ? "pending" : "resolved"}`}>
                      {g.status}
                    </span>
                  </div>

                  <p className="grievance-desc">{g.description}</p>

                  <div className="grievance-meta">
                    <span className={getCategoryClass(g.category)}>{g.category}</span>
                    <span className="grievance-date">
                      📅 {new Date(g.date).toLocaleDateString("en-IN", {
                        day: "numeric", month: "short", year: "numeric"
                      })}
                    </span>
                  </div>

                  <div className="grievance-actions">
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => handleEdit(g)}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(g._id)}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
