import React from "react";
import { Link } from "react-router-dom";

function Navbar({ isLoggedIn, onLogout }) {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "#333",
        color: "white",
      }}
    >
      {/* ✅ Left side (Logo or App name) */}
      <h2 style={{ margin: 0 }}>📚 BookStore</h2>

      {/* ✅ Right side (Links) */}
      <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        {!isLoggedIn ? (
          // 👇 If NOT logged in → show Login button only
          <Link to="/login" style={linkStyle}>
            Login
          </Link>
        ) : (
          // 👇 If logged in → show other navigation links
          <>
            <Link to="/" style={linkStyle}>
              Books
            </Link>
            <Link to="/cart" style={linkStyle}>
              Cart
            </Link>
            <Link to="/orders" style={linkStyle}>
              Orders
            </Link>

            {/* ✅ Logout button */}
            <button onClick={onLogout} style={logoutButtonStyle}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

// ✅ Common styles
const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "bold",
};

const logoutButtonStyle = {
  backgroundColor: "#ff4d4d",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "5px",
  cursor: "pointer",
};

export default Navbar;
