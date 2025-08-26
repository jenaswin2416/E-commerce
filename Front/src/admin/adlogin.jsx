import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./adlogin.css";

function AdminLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:3000/login", form);
      const { token, admin } = response.data;
      localStorage.setItem("admin_token", token);
      localStorage.setItem("admin", JSON.stringify(admin));
      alert("Admin login successful!");
      navigate("/adhome"); 
    } catch (error) {
      console.error(error);
      alert(
        error.response?.data?.message ||
        "Login failed. Please check your credentials and try again."
      );
    }
  };

  return (
    <div className="login-bg">
      <div className="login-card">
        <h2>Admin Sign In</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="admin-email">Email</label>
            <input
              id="admin-email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              autoComplete="username"
            />
          </div>
          <div className="input-group">
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
            />
          </div>
          <button className="login-btn" type="submit">
            Log In
          </button>
          <div className="login-extra">
            <a href="#">Forgot password?</a>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
