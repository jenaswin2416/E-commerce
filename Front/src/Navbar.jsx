import React from "react";
import { useNavigate } from "react-router-dom";
import { FaShoppingCart, FaUserCircle } from "react-icons/fa";
import "./Navbar.css";

function Navbar({ onSearchChange, searchValue }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div
        className="navbar-logo"
        onClick={() => navigate("/")}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && navigate("/")}
        aria-label="ShopPro Home"
      >
        ShopPro
      </div>
      <ul className="navbar-links">
        <li>
          <button
            type="button"
            onClick={() => navigate("/home")}
            className="nav-btn"
          >
            Home
          </button>
        </li>
        <li>
          <button
            type="button"
            onClick={() => navigate("/category")}
            className="nav-btn"
          >
            Categories
          </button>
        </li>
        <li>
          <button
            type="button"
            onClick={() => navigate("/products")}
            className="nav-btn"
          >
            Products
          </button>
        </li>
        <li>
          <button
            type="button"
            onClick={() => navigate("/wishlist")}
            className="nav-btn"
          >
            Wishlist
          </button>
        </li>
        <li>
          <button
            type="button"
            onClick={() => navigate("/cart")}
            className="nav-btn nav-btn-icon"
            aria-label="Cart"
          >
            <FaShoppingCart size={22} />
          </button>
        </li>
        <li>
          <button
            type="button"
            onClick={() => navigate("/profile")}
            className="nav-btn nav-btn-icon"
            aria-label="Profile"
            title="Profile"
          >
            <FaUserCircle size={22} />
          </button>
        </li>
      </ul>

      {/* Search input and Log Out button container */}
      <div className="navbar-search-logout">
        <form
          className="navbar-search"
          onSubmit={(e) => e.preventDefault()}
          autoComplete="off"
          role="search"
          aria-label="Site search"
        >
          <input
            type="text"
            placeholder="Search products..."
            value={searchValue}
            onChange={onSearchChange}
            aria-label="Search products"
          />
          <button type="submit" aria-label="Search">
            <span role="img" aria-label="search">
              🔍
            </span>
          </button>
        </form>

        <button
          type="button"
          className="nav-btn nav-logout-btn"
          onClick={handleLogout}
          aria-label="Log Out"
          title="Log Out"
        >
          Log Out
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
