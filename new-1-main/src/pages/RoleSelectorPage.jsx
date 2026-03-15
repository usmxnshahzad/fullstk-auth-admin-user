import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import globalStyles from "../styles/globalStyles";

export default function RoleSelectorPage() {
  const navigate = useNavigate();
  const { adminAuthed } = useAuth();

  return (
    <div className="auth-root">
      <style>{globalStyles}</style>
      <div className="auth-grid-bg" />
      <div className="auth-card" style={{ maxWidth: 600 }}>
        <div className="auth-logo">⬡ NEXAUTH SYSTEM</div>
        <h1 className="auth-title">Welcome Back</h1>
        <p className="auth-subtitle">Select your access level to continue</p>
        <div className="role-grid">
          <button className="role-btn user-btn" onClick={() => navigate("/user")}>
            <span className="role-icon">👤</span>
            <span className="role-label">User</span>
            <span className="role-desc">Standard access & personal dashboard</span>
          </button>
          <button className="role-btn admin-btn" onClick={() => navigate("/admin")}>
            <span className="role-icon">🛡️</span>
            <span className="role-label">Admin</span>
            <span className="role-desc">Elevated access & system controls</span>
          </button>
        </div>
        <div style={{ textAlign: "center" }}>
          {adminAuthed ? (
            <Link to="/about" className="back-link" style={{ marginTop: 28, display: "inline-block" }}>
              ℹ️ &nbsp;Learn more about NexAuth →
            </Link>
          ) : (
            <span
              className="back-link"
              style={{ marginTop: 28, display: "inline-block" }}
              onClick={() => navigate("/admin")}
            >
              🔒 &nbsp;About NexAuth (Admin login required) →
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
