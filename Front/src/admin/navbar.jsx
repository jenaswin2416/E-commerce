import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

function AdminNavbar({ 
  onSearchChange, 
  searchValue
}) {
  const navigate = useNavigate();

  const handleHomeClick = () => navigate("/adhome");
  const handleProductsClick = () => navigate("/adprod");
  const handleOrdersClick = () => navigate("/adorder"); 
  const handleLogoutClick = () => navigate("/login");

  return (
    <nav className="admin-navbar">
      <div className="brand">ShopPro Admin</div>
      <ul className="nav-links">
        <li>
          <button className="nav-btn" onClick={handleHomeClick}>
            Home
          </button>
        </li>
        <li>
          <button className="nav-btn" onClick={handleProductsClick}>
            Products
          </button>
        </li>
        <li>
          <button className="nav-btn" onClick={handleOrdersClick}>
            Orders
          </button>
        </li>
        <li>
          <button className="nav-btn logout" onClick={handleLogoutClick}>
            Log Out
          </button>
        </li>
       
      </ul>
    </nav>
  );
}

export default AdminNavbar;
