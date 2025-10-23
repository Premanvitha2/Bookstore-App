
import React, { useState } from "react";
import { Route, Routes, useNavigate, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import BookList from "./components/BookList";
import LoginPage from "./pages/LoginPage";
import CartPage from "./components/CartPage";
import OrdersPage from "./pages/OrdersPage";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const navigate = useNavigate(); // ✅ Now this works

  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <>
      <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />

      <div style={{ padding: "20px" }}>
        <Routes>
          <Route
            path="/"
            element={
              isLoggedIn ? <BookList /> : <Navigate to="/login" replace />
            }
          />
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route
            path="/cart"
            element={
              isLoggedIn ? <CartPage /> : <p>Please login to view your cart.</p>
            }
          />
          <Route
            path="/orders"
            element={
              isLoggedIn ? (
                <OrdersPage />
              ) : (
                <p>Please login to view your orders.</p>
              )
            }
          />
          <Route
            path="/admin"
            element={
              isLoggedIn ? (
                <AdminDashboard />
              ) : (
                <p>Only admin users can access this page.</p>
              )
            }
          />
        </Routes>
      </div>
    </>
  );
}

export default App;
