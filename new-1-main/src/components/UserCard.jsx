export function UserCard({ user }) {
  return (
    <div className="user-card">
      <p className="card-name">
        {user.firstName} {user.lastName}
      </p>
      <p className="card-line">✉️ {user.email}</p>
      <p className="card-line">📞 {user.phone || "—"}</p>
      <p
        style={{
          color: "rgba(0,210,255,0.5)",
          marginTop: 8,
          fontSize: 11,
          fontFamily: "'Bebas Neue', sans-serif",
          letterSpacing: "0.1em",
        }}
      >
        ● CUSTOMER
      </p>
    </div>
  );
}

export function AdminCard({ admin }) {
  return (
    <div className="admin-card">
      <p className="card-name">{admin.adminName}</p>
      <p className="card-line">✉️ {admin.email}</p>
      <p className="card-badge">🔑 {admin.adminId}</p>
      <p
        style={{
          color: "rgba(255,80,120,0.5)",
          marginTop: 8,
          fontSize: 11,
          fontFamily: "'Bebas Neue', sans-serif",
          letterSpacing: "0.1em",
        }}
      >
        ● ADMINISTRATOR
      </p>
    </div>
  );
}
