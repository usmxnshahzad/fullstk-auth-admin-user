export const DUMMY_USERS = [
  {
    email: "jane.doe@gmail.com",
    password: "user123",
    firstName: "Jane",
    lastName: "Doe",
    phone: "+1 234 567 8900",
  },
  {
    email: "mark.smith@gmail.com",
    password: "pass456",
    firstName: "Mark",
    lastName: "Smith",
    phone: "+1 987 654 3210",
  },
  {
    email: "sara.jones@gmail.com",
    password: "hello789",
    firstName: "Sara",
    lastName: "Jones",
    phone: "+44 7911 123456",
  },
];

export const DUMMY_ADMINS = [
  {
    adminId: "ADMIN001",
    adminName: "Alice Reeves",
    email: "alice@nexauth.com",
    password: "admin123",
  },
  {
    adminId: "ADMIN002",
    adminName: "Bob Carter",
    email: "bob@nexauth.com",
    password: "admin456",
  },
];

export const registeredUsers = [];

export const FEATURES = [
  {
    icon: "🔐",
    title: "Dual-Role Access",
    desc: "Separate authentication flows for standard users and privileged administrators.",
  },
  {
    icon: "⚡",
    title: "JWT Sessions",
    desc: "Stateless, lightning-fast token-based sessions with configurable expiry.",
  },
  {
    icon: "🛡️",
    title: "Role-Based Guards",
    desc: "Granular route protection based on user roles and permission scopes.",
  },
  {
    icon: "🔄",
    title: "Token Refresh",
    desc: "Silent refresh cycles keep sessions alive without interrupting the user.",
  },
  {
    icon: "🌐",
    title: "OAuth Ready",
    desc: "Plug-in third-party OAuth providers with minimal configuration overhead.",
  },
  {
    icon: "📋",
    title: "Audit Logs",
    desc: "Every login attempt and access event is timestamped and traceable.",
  },
];

export const STATS = [
  { value: "99.9%", label: "Uptime SLA" },
  { value: "< 80ms", label: "Auth Latency" },
  { value: "2FA", label: "MFA Support" },
];
