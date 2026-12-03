import { useEffect, useState } from "react";
import { clearToken, getToken } from "../services/api";
import AdminLogin from "./AdminLogin";
import AdminDashboard from "./AdminDashboard";

// This screen check is for convenience. The server does the real security.
export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(() => Boolean(getToken()));

  useEffect(() => {
    const logout = () => setLoggedIn(false);
    window.addEventListener("admin-logout", logout);
    return () => window.removeEventListener("admin-logout", logout);
  }, []);

  if (!loggedIn) return <AdminLogin onLogin={() => setLoggedIn(true)} />;

  return (
    <AdminDashboard
      onLogout={() => {
        clearToken();
        setLoggedIn(false);
      }}
    />
  );
}
