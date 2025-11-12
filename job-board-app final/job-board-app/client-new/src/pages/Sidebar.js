import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Sidebar({ role }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div style={styles.sidebar}>
      <h2 style={styles.logo}>JobPortal</h2>
      <div style={styles.menu}>
        <Link to="/" style={styles.link}>🏠 Home</Link>

        {role === "employer" && (
          <Link to="/employer-dashboard" style={styles.link}>📋 My Jobs</Link>
        )}

        {role === "seeker" && (
          <Link to="/seeker-dashboard" style={styles.link}>💼 Jobs</Link>
        )}

        <button onClick={handleLogout} style={styles.logoutBtn}>🚪 Logout</button>
      </div>
    </div>
  );
}

const styles = {
  sidebar: {
    position: "fixed",
    left: 0,
    top: 0,
    width: "220px",
    height: "100%",
    background: "#2c3e50",
    color: "white",
    padding: "20px 15px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  logo: {
    textAlign: "center",
    marginBottom: "30px",
    fontSize: "22px",
  },
  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
    padding: "8px",
    borderRadius: "6px",
    transition: "background 0.2s",
  },
  logoutBtn: {
    marginTop: "auto",
    padding: "8px",
    border: "none",
    borderRadius: "6px",
    background: "#e74c3c",
    color: "white",
    cursor: "pointer",
  },
};
