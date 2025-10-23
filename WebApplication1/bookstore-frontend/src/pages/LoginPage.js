import React, { useState } from "react";
import axios from "axios";

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5092/api/auth/login", {
        username,
        password,
      });

      // Save token in localStorage
      localStorage.setItem("token", res.data.token);
      onLogin(); // notify parent (App.js for example) that login succeeded
    } catch (err) {
      setError("Invalid credentials. Try again.");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <button type="submit">Login</button>
      </form>
      {error && <p style={{ color: "red",
        marginRight:"20px",
       }}>{error}</p>}
    </div>
  );
}

export default LoginPage;
