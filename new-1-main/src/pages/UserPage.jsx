import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/authApi";
import globalStyles from "../styles/globalStyles";

export default function UserPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleTabSwitch = (t) => {
    setTab(t);
    setError("");
    setSuccess("");
  };

  const handleSubmit = async () => {
    setError("");
    setSuccess("");
    if (!form.email || !form.password)
      return setError("Please fill all required fields.");
    if (tab === "register" && !form.firstName.trim())
      return setError("First name is required.");
    if (tab === "register" && form.password !== form.confirmPassword)
      return setError("Passwords do not match.");
    if (form.password.length < 6)
      return setError("Password must be at least 6 characters.");

    setLoading(true);
    try {
      if (tab === "register") {
        const res = await api.userRegister(form);
        setSuccess(res.message);
        setTab("login");
        setForm((f) => ({ ...f, password: "", confirmPassword: "" }));
      } else {
        const res = await api.userLogin(form);
        setSuccess(`${res.dashboard.greeting}`);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-root">
      <style>{globalStyles}</style>
      <div className="auth-grid-bg" />
      <div className="auth-card">
        <div className="auth-logo">⬡ NEXAUTH SYSTEM</div>
        <h1 className="auth-title">
          {tab === "login" ? "Sign In" : "Register"}
        </h1>
        <p className="auth-subtitle">Customer Portal</p>

        <div className="tab-row">
          <button
            className={`tab-btn ${tab === "login" ? "active" : ""}`}
            onClick={() => handleTabSwitch("login")}
          >
            Login
          </button>
          <button
            className={`tab-btn ${tab === "register" ? "active" : ""}`}
            onClick={() => handleTabSwitch("register")}
          >
            Register
          </button>
        </div>

        {error && <div className="error-msg">⚠️ {error}</div>}
        {success && <div className="success-msg">✅ {success}</div>}

        {tab === "register" && (
          <div className="field-row">
            <div className="field-group">
              <label className="field-label">First Name *</label>
              <input
                className="field-input"
                placeholder="Jane"
                value={form.firstName}
                onChange={update("firstName")}
              />
            </div>
            <div className="field-group">
              <label className="field-label">Last Name</label>
              <input
                className="field-input"
                placeholder="Doe"
                value={form.lastName}
                onChange={update("lastName")}
              />
            </div>
          </div>
        )}

        <div className="field-group">
          <label className="field-label">Email Address *</label>
          <input
            className="field-input"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={update("email")}
          />
        </div>

        {tab === "register" && (
          <div className="field-group">
            <label className="field-label">Phone Number</label>
            <input
              className="field-input"
              type="tel"
              placeholder="+1 234 567 8900"
              value={form.phone}
              onChange={update("phone")}
            />
          </div>
        )}

        <div className="field-group">
          <label className="field-label">Password *</label>
          <input
            className="field-input"
            type="password"
            placeholder="Min. 6 characters"
            value={form.password}
            onChange={update("password")}
          />
        </div>

        {tab === "register" && (
          <div className="field-group">
            <label className="field-label">Confirm Password *</label>
            <input
              className="field-input"
              type="password"
              placeholder="Repeat password"
              value={form.confirmPassword}
              onChange={update("confirmPassword")}
            />
          </div>
        )}

        <button
          className="submit-btn user-submit"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading
            ? "PROCESSING..."
            : tab === "login"
              ? "SIGN IN →"
              : "CREATE ACCOUNT →"}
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
