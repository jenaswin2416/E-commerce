import React from "react";
import { useNavigate } from "react-router-dom";
import "./landingpage.css";

function Landingpage() {
  const navigate = useNavigate();

  return (
    <div className="auth-bg">
      <div className="auth-card">
        <h1>Welcome</h1>
        <div className="auth-buttons">
          <button
            className="auth-btn"
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </button>
          <button
            className="auth-btn alt"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Landingpage;
