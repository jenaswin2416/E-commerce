import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../Navbar";
import "./wishlist.css";

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const userId = localStorage.getItem("userId");
        if (!userId) {
          alert("Please log in to view your wishlist.");
          setWishlist([]);
          setLoading(false);
          return;
        }
        const res = await axios.post("http://localhost:3000/wishlist/me", { userId });
        setWishlist(res.data.products || []);
      } catch (error) {
        console.error("Error fetching wishlist:", error);
        alert("Failed to fetch wishlist.");
      } finally {
        setLoading(false);
      }
    };
    fetchWishlist();
  }, []);

  const handleAddToCart = async (productId) => {
    try {
      const userId = localStorage.getItem("userId");
      if (!userId) {
        alert("Please log in to add items to cart.");
        return;
      }
      await axios.post("http://localhost:3000/add", { productId, quantity: 1, userId });
      alert("Added to cart!");
    } catch (err) {
      console.error("Error adding to cart:", err);
      alert("Failed to add to cart.");
    }
  };
  const handleRemoveFromWishlist = async (productId) => {
    try {
      const userId = localStorage.getItem("userId");
      if (!userId) {
        alert("Please log in to remove items from wishlist.");
        return;
      }
      await axios.post("http://localhost:3000/removewish", { productId, userId });
      setWishlist((prev) => prev.filter((item) => item._id !== productId));
      alert("Removed from wishlist");
    } catch (err) {
      console.error("Error removing from wishlist:", err);
      alert("Failed to remove from wishlist.");
    }
  };

  return (
    <>
      <Navbar />
      <main className="wishlist-main">
        <section className="wishlist-header">
          <h2>
            <span role="img" aria-label="heart">💖</span> My Wishlist
          </h2>
        </section>
        {loading ? (
          <div className="wishlist-loader">Loading your wishlist...</div>
        ) : wishlist.length === 0 ? (
          <div className="wishlist-empty">
            <span role="img" aria-label="empty">🗒️</span> Your wishlist is empty.
          </div>
        ) : (
          <div className="wishlist-grid">
            {wishlist.map((product) => (
              <div className="wishlist-card" key={product._id}>
                <div className="wishlist-imgbox">
                  <img
                    src={product.image?.filename ? `http://localhost:3000/${product.image.filename}` : ""}
                    alt={product.prod}
                    className="wishlist-image"
                  />
                </div>
                <div className="wishlist-info">
                  <h3 className="wishlist-title">{product.prod}</h3>
                  <p className="wishlist-cat">{product.prodcat}</p>
                  <p className="wishlist-desc">{product.desc}</p>
                  <p className="wishlist-price">${Number(product.price).toLocaleString()}</p>
                </div>
                <div className="wishlist-actions">
                  <button
                    className="wishlist-btn wishlist-addcart-btn"
                    onClick={() => handleAddToCart(product._id)}
                  >
                    Add to Cart
                  </button>
                  <button
                    className="wishlist-btn wishlist-remove-btn"
                    onClick={() => handleRemoveFromWishlist(product._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  );
};

export default Wishlist;
