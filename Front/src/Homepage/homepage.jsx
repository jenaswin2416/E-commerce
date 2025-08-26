import React, { useState } from "react";
import Navbar from "../Navbar";
import "./homepage.css";

function HomePage() {
  const [search, setSearch] = useState("");

  const handleSearchChange = (event) => setSearch(event.target.value);

  return (
    <div className="home-bg">

      <div className="overlay" />
      <Navbar onSearchChange={handleSearchChange} searchValue={search} />
      <div className="home-content">
        <h1 className="hero-title">
          Discover <span className="accent">Amazing Products</span>
        </h1>
        <p className="hero-sub">
          Welcome to ShopPro! Find your favorite products with ease.
        </p>
        {search && (
          <div className="search-notice">
            Searching for: <b>{search}</b>
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;
