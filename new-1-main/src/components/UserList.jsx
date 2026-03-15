import { useState } from "react";
import { DUMMY_USERS, DUMMY_ADMINS } from "../data/dummyData";
import { UserCard, AdminCard } from "./UserCard";

export default function UserList() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");

  const allEntries = [
    ...DUMMY_USERS.map((u) => ({
      ...u,
      role: "User",
      name: `${u.firstName} ${u.lastName}`,
    })),
    ...[...DUMMY_ADMINS].map((a) => ({
      ...a,
      role: "Admin",
      name: a.adminName,
    })),
  ];

  const filtered = allEntries
    .filter(
      (entry) =>
        entry.name.toLowerCase().includes(search.toLowerCase()) ||
        entry.email.toLowerCase().includes(search.toLowerCase()),
    )
    .filter((entry) =>
      roleFilter === "All" ? true : entry.role === roleFilter,
    );

  const users = filtered.filter((e) => e.role === "User");
  const admins = filtered.filter((e) => e.role === "Admin");

  return (
    <div style={{ position: "relative", zIndex: 1, maxWidth: 900, margin: "0 auto" }}>
      {/* Search + Filter bar */}
      <div className="search-bar-row">
        <input
          className="search-input"
          type="text"
          placeholder="🔍  Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="role-select"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option value="All">All Roles</option>
          <option value="User">Users Only</option>
          <option value="Admin">Admins Only</option>
        </select>
      </div>

      {/* No results */}
      {filtered.length === 0 && (
        <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 13, marginBottom: 24 }}>
          No results found for "{search}".
        </p>
      )}

      {/* Users section */}
      {users.length > 0 && (
        <>
          <p className="section-label" style={{ textAlign: "left", marginBottom: 14 }}>
            👤 REGISTERED USERS &nbsp;
            <span style={{ color: "rgba(0,210,255,0.5)", fontSize: 11 }}>
              ({users.length} shown)
            </span>
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 36 }}>
            {users.map((user) => (
              <UserCard key={user.email} user={user} />
            ))}
          </div>
        </>
      )}

      {/* Divider only when both sections visible */}
      {users.length > 0 && admins.length > 0 && <hr className="divider" />}

      {/* Admins section */}
      {admins.length > 0 && (
        <>
          <p className="section-label" style={{ textAlign: "left", marginBottom: 14 }}>
            🔑 ADMIN ACCOUNTS &nbsp;
            <span style={{ color: "rgba(255,80,120,0.5)", fontSize: 11 }}>
              ({admins.length} shown)
            </span>
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            {admins.map((admin) => (
              <AdminCard key={admin.adminId} admin={admin} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
