import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api } from "../api/authApi";
import globalStyles from "../styles/globalStyles";

export default function AdminPage() {
  const navigate = useNavigate();
  const { loginAdmin, adminAuthed } = useAuth();
  const [form, setForm] = useState({ adminId: "", adminName: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (adminAuthed) return <Navigate to="/about" replace />;

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    setError("");
    if (!form.adminId || !form.adminName || !form.email || !form.password)
      return setError("All fields are required.");
    setLoading(true);
    try {
      const res = await api.adminLogin(form);
      loginAdmin(res.dashboard);
      navigate("/about");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-root admin-mode">
      <style>{globalStyles}</style>
      <div className="auth-grid-bg" />
      <div className="auth-card">
        <div className="auth-logo">⬡ NEXAUTH SYSTEM</div>
        <h1 className="auth-title">ADMIN ACCESS</h1>
        <div className="badge">🔒 Restricted Portal</div>

        {error && <div className="error-msg">⚠️ {error}</div>}

        <div className="field-group">
          <label className="field-label">Admin ID *</label>
          <input className="field-input" placeholder="e.g. ADMIN001" value={form.adminId} onChange={update("adminId")} />
        </div>
        <div className="field-group">
          <label className="field-label">Full Name *</label>
          <input className="field-input" placeholder="Your full name" value={form.adminName} onChange={update("adminName")} />
        </div>
        <div className="field-group">
          <label className="field-label">Email Address *</label>
          <input className="field-input" type="email" placeholder="admin@nexauth.com" value={form.email} onChange={update("email")} />
        </div>
        <div className="field-group">
          <label className="field-label">Password *</label>
          <input className="field-input" type="password" placeholder="Admin password" value={form.password} onChange={update("password")} />
        </div>

        <button className="submit-btn admin-submit" onClick={handleSubmit} disabled={loading}>
          {loading ? "VERIFYING..." : "ENTER DASHBOARD →"}
        </button>

        <div>
          <span className="back-link" onClick={() => navigate("/")}>
            ← Change access level
          </span>
        </div>
      </div>
    </div>
  );
}
