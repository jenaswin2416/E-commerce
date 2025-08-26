import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../Navbar";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const id = localStorage.getItem("userId");
    if (!id) {
      setErr("No user ID found. Please log in.");
      setLoading(false);
      return;
    }
    axios
      .get(`http://localhost:3000/findbyid/${id}`)
      .then((res) => {
        setProfile(res.data.fdres);
        setLoading(false);
      })
      .catch(() => {
        setErr("Failed to fetch profile.");
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="profile-loading">Loading...</div>;
  if (err) return <div className="profile-error">{err}</div>;

  return (
    <>
      <Navbar />
      <div className="profile-container">
        <div className="profile-title">My Profile</div>
        <div className="profile-row">
          <span className="profile-label">Name:</span> {profile.Name}
        </div>
        <div className="profile-row">
          <span className="profile-label">Username:</span> {profile.Username}
        </div>
        <div className="profile-row">
          <span className="profile-label">Email:</span> {profile.email}
        </div>
        <div className="profile-row">
          <span className="profile-label">Phone Number:</span> {profile.phno}
        </div>
        <div className="profile-row">
          <span className="profile-label">Address:</span> {profile.address}
        </div>
        <div className="profile-actions">
          <button
            className="profile-orders-btn"
            onClick={() => navigate("/orders")}
            type="button"
          >
            View Order History
          </button>
        </div>
      </div>
    </>
  );
};

export default Profile;
