import { useState, createContext, useContext } from "react";
import { Navigate } from "react-router-dom";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [adminAuthed, setAdminAuthed] = useState(false);
  const [adminUser, setAdminUser] = useState(null);

  const loginAdmin = (data) => {
    setAdminAuthed(true);
    setAdminUser(data);
  };

  const logoutAdmin = () => {
    setAdminAuthed(false);
    setAdminUser(null);
  };

  return (
    <AuthContext.Provider value={{ adminAuthed, adminUser, loginAdmin, logoutAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function ProtectedRoute({ children }) {
  const { adminAuthed } = useAuth();
  return adminAuthed ? children : <Navigate to="/admin" replace />;
}
