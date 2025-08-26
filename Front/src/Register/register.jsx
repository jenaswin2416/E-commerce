import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./register.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    Name: "",
    Username: "",
    email: "",
    password: "",
    phno: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const dataToSend = { ...form, phno: Number(form.phno) };

      await axios.post("http://localhost:3000/save", dataToSend);

      setModalVisible(true);
      setForm({
        Name: "",
        Username: "",
        email: "",
        password: "",
        phno: "",
        address: "",
      });
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "An error occurred. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoToLogin = () => {
    setModalVisible(false);
    navigate("/login");
  };

  return (
    <div className="signup-bg">
      <div className="signup-card">
        <h2 className="signup-title">Create Account</h2>
        <form
          onSubmit={handleSubmit}
          className="signup-form"
          autoComplete="off"
          noValidate
        >
          <div className="input-group">
            <label htmlFor="Name">Name</label>
            <input
              id="Name"
              type="text"
              name="Name"
              value={form.Name}
              onChange={handleChange}
              required
              autoComplete="name"
              placeholder="John Doe"
            />
          </div>

          <div className="input-group">
            <label htmlFor="Username">Username</label>
            <input
              id="Username"
              type="text"
              name="Username"
              value={form.Username}
              onChange={handleChange}
              required
              autoComplete="username"
              placeholder="johndoe123"
            />
          </div>

          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              autoComplete="email"
              placeholder="email@example.com"
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              autoComplete="new-password"
              minLength={6}
              placeholder="Enter your password"
            />
          </div>

          <div className="input-group">
            <label htmlFor="phno">Phone Number</label>
            <input
              id="phno"
              type="tel"
              name="phno"
              value={form.phno}
              onChange={handleChange}
              required
              autoComplete="tel"
              pattern="[0-9]{10,15}"
              placeholder="1234567890"
            />
          </div>

          <div className="input-group">
            <label htmlFor="address">Address</label>
            <textarea
              id="address"
              name="address"
              value={form.address}
              onChange={handleChange}
              required
              rows={3}
              placeholder="Your address"
            />
          </div>

          <button className="signup-btn" type="submit" disabled={loading}>
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>

        {error && (
          <p className="error-msg" role="alert" aria-live="assertive">
            {error}
          </p>
        )}

        <div className="signin-link">
          <span>Already have an account? </span>
          <Link to="/login">Sign In</Link>
        </div>
      </div>
      {modalVisible && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modalTitle" tabIndex={-1}>
          <div className="modal-content">
            <h3 id="modalTitle">Account created successfully!</h3>
            <button
              onClick={handleGoToLogin}
              className="modal-login-btn"
              autoFocus
            >
              Go to Login
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Register;
