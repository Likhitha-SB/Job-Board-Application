import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user"); 
    navigate("/login");
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>Job Board</div>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>

        {!user && (
          <>
            <Link to="/register" style={styles.link}>Register</Link>
            <Link to="/login" style={styles.link}>Login</Link>
          </>
        )}

        {user?.role === "employer" && (
          <>
            <Link to="/employer-dashboard" style={styles.link}>Employer</Link>
            <Link to="/post-job" style={styles.link}>Post Job</Link> {/* ✅ new */}
          </>
        )}

        {user?.role === "seeker" && (
          <Link to="/seeker-dashboard" style={styles.link}>Seeker</Link>
        )}

        {user && (
          <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
        )}
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 20px",
    backgroundColor: "#2c3e50",
    color: "#fff",
  },
  logo: {
    fontWeight: "bold",
    fontSize: "20px",
  },
  links: {
    display: "flex",
    alignItems: "center",
  },
  link: {
    marginLeft: "20px",
    textDecoration: "none",
    color: "#ecf0f1",
    fontWeight: "500",
  },
  logoutBtn: {
    marginLeft: "20px",
    padding: "6px 12px",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "#e74c3c",
    color: "#fff",
    cursor: "pointer",
  },
};
