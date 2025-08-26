import React, { useState } from "react";
import { useNavigate } from "react-router-dom";  
import AdminNavbar from "./navbar";
import "./adhomepage.css";

function AdminHomePage() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate(); 

  const handleAddProduct = () => {
    navigate("/admin/add-product"); 
  };

  const handleSearchChange = (event) => setSearch(event.target.value);

  return (
    <div className="admin-home-bg">
      <div className="overlay" />
      <AdminNavbar
        onSearchChange={handleSearchChange}
        searchValue={search}
      />
      <div className="admin-home-content">
        <h1 className="hero-title">
          Admin <span className="accent">Dashboard</span>
        </h1>
        <p className="hero-sub">
          Manage products and site settings from this panel.
        </p>
        <div className="admin-buttons">
          <button className="action-btn" onClick={handleAddProduct}>
            Add Product
          </button>
        </div>
        {search && (
          <div className="search-notice">
            Searching for: <b>{search}</b>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminHomePage;
