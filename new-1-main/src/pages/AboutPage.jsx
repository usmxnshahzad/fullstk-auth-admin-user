import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FEATURES, STATS } from "../data/dummyData";
import globalStyles from "../styles/globalStyles";

export default function AboutPage() {
  const navigate = useNavigate();
  const { adminUser, logoutAdmin } = useAuth();

  const handleLogout = () => {
    logoutAdmin();
    navigate("/");
  };

  return (
    <div className="auth-root">
      <style>{globalStyles}</style>
      <div className="auth-grid-bg" />
      <div className="auth-card" style={{ maxWidth: 780, padding: "52px 48px" }}>
        <p className="auth-logo">⬡ NEXAUTH · IDENTITY INFRASTRUCTURE</p>
        <h1 className="auth-title">About NexAuth</h1>
        <p className="auth-subtitle">
          Next-generation authentication engineered for scale, speed, and security.
        </p>

        {/* Admin session banner */}
        {adminUser && (
          <div
            style={{
              background: "rgba(255,80,120,0.07)",
              border: "1px solid rgba(255,80,120,0.2)",
              borderRadius: 12,
              padding: "12px 18px",
              marginBottom: 24,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 10,
            }}
          >
            <span style={{ fontSize: 12, color: "rgba(255,80,120,0.9)" }}>
              🛡️ Viewing as <strong>{adminUser.name}</strong> ({adminUser.adminId})
              {adminUser.stats && (
                <span style={{ marginLeft: 12, opacity: 0.7 }}>
                  · {adminUser.stats.totalUsers} total users · {adminUser.stats.activeAdmins} admins online
                </span>
              )}
            </span>
            <button
              onClick={handleLogout}
              style={{
                background: "rgba(255,80,120,0.15)",
                border: "1px solid rgba(255,80,120,0.3)",
                borderRadius: 8,
                color: "#ff5078",
                fontSize: 11,
                fontFamily: "'Bebas Neue', sans-serif",
                letterSpacing: "0.1em",
                padding: "5px 12px",
                cursor: "pointer",
              }}
            >
              LOGOUT
            </button>
          </div>
        )}

        {/* Mission */}
        <div
          style={{
            background: "rgba(0,210,255,0.04)",
            border: "1px solid rgba(0,210,255,0.1)",
            borderRadius: 14,
            padding: "24px 28px",
            marginBottom: 28,
          }}
        >
          <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 11, letterSpacing: "0.3em", color: "#00d2ff", marginBottom: 10 }}>
            OUR MISSION
          </p>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.75, fontWeight: 300 }}>
            NexAuth was built on one belief — authentication should never be an afterthought. We provide
            a battle-tested identity layer that empowers teams to ship secure products without wrestling
            with infrastructure.
          </p>
        </div>

        {/* Stats */}
        <p className="section-label">SYSTEM METRICS</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 28 }}>
          {STATS.map((s) => (
            <div
              key={s.label}
              style={{
                textAlign: "center",
                padding: "18px 12px",
                borderRadius: 12,
                border: "1px solid rgba(255,255,255,0.06)",
                background: "rgba(255,255,255,0.02)",
              }}
            >
              <div
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 32,
                  background: "linear-gradient(135deg, #00d2ff, #ff5078)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {s.value}
              </div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 4, fontWeight: 300 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        <hr className="divider" />

        {/* Features */}
        <p className="section-label">CORE CAPABILITIES</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 28 }}>
          {FEATURES.map((f) => (
            <div key={f.title} className="role-btn" style={{ padding: "18px 20px" }}>
              <span style={{ fontSize: 24, display: "block", marginBottom: 8 }}>{f.icon}</span>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, letterSpacing: "0.08em", color: "#fff", display: "block", marginBottom: 5 }}>
                {f.title}
              </span>
              <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", fontWeight: 300, lineHeight: 1.6, display: "block" }}>
                {f.desc}
              </span>
            </div>
          ))}
        </div>

        <hr className="divider" />

        {/* User Management */}
        <p className="section-label">USER MANAGEMENT</p>
        <div
          style={{
            background: "rgba(0,210,255,0.03)",
            border: "1px solid rgba(0,210,255,0.1)",
            borderRadius: 14,
            padding: "20px 24px",
            marginBottom: 28,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div>
            <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, letterSpacing: "0.08em", color: "#fff", marginBottom: 4 }}>
              View All Users & Admins
            </p>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", fontWeight: 300 }}>
              Browse registered customers and admin accounts in the system.
            </p>
          </div>
          <span className="nav-to-users-btn" onClick={() => navigate("/users")}>
            👥 &nbsp;OPEN USER LIST →
          </span>
        </div>

        <span className="back-link" onClick={() => navigate("/")}>
          ← Back to Home
        </span>
      </div>
    </div>
  );
}
