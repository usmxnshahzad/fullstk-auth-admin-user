import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import UserList from "../components/UserList";
import globalStyles from "../styles/globalStyles";

export default function UsersPage() {
  const navigate = useNavigate();
  const { adminUser, logoutAdmin } = useAuth();

  const handleLogout = () => {
    logoutAdmin();
    navigate("/");
  };

  return (
    <div className="users-page-root">
      <style>{globalStyles}</style>
      <div className="auth-grid-bg" />

      {/* Top bar */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 900, margin: "0 auto 36px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
            marginBottom: 4,
          }}
        >
          <div>
            <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 11, letterSpacing: "0.35em", color: "rgba(0,210,255,0.6)", marginBottom: 6 }}>
              ⬡ NEXAUTH SYSTEM
            </p>
            <h1
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 38,
                letterSpacing: "0.06em",
                background: "linear-gradient(135deg, #fff 60%, rgba(255,255,255,0.4))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              User Management
            </h1>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            {adminUser && (
              <span style={{ fontSize: 12, color: "rgba(255,80,120,0.8)" }}>
                🛡️ {adminUser.name}
              </span>
            )}
            <button
              onClick={handleLogout}
              style={{
                background: "rgba(255,80,120,0.12)",
                border: "1px solid rgba(255,80,120,0.25)",
                borderRadius: 8,
                color: "#ff5078",
                fontSize: 11,
                fontFamily: "'Bebas Neue', sans-serif",
                letterSpacing: "0.1em",
                padding: "6px 14px",
                cursor: "pointer",
              }}
            >
              LOGOUT
            </button>
          </div>
        </div>
        <span className="back-link" style={{ marginTop: 8 }} onClick={() => navigate("/about")}>
          ← Back to About
        </span>
      </div>

      <UserList />
    </div>
  );
}
