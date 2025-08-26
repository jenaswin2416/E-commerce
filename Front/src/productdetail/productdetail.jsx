import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom"; 
import axios from "axios";
import Navbar from "../Navbar";
import "./productdetail.css";

function ProductDetail() {
  const { id } = useParams(); 
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .post(`http://localhost:3000/findone/${id}`)
      .then((res) => {
        if (res.data) setProduct(res.data);
      })
      .catch((err) => console.error("Error fetching product:", err));
  }, [id]);

  if (!product) return <div className="product-loading">Loading...</div>;

  const userId = localStorage.getItem("userId");

  const handleBuyNow = () => {
    if (!userId) {
      alert("Please log in to buy this product.");
      return;
    }
    navigate("/checkout", { state: { product, quantity: 1 } });
  };

  const handleAddToCart = async () => {
    if (!userId) {
      alert("Please log in to add items to cart.");
      return;
    }
    try {
      await axios.post("http://localhost:3000/add", {
        productId: id,
        quantity: 1,
        userId,
      });
      alert("Added to cart");
    } catch (err) {
      console.error("Error adding to cart:", err);
      alert("Failed to add to cart.");
    }
  };

  const handleAddToWishlist = async () => {
    if (!userId) {
      alert("Please log in to add items to wishlist.");
      return;
    }
    try {
      await axios.post("http://localhost:3000/addwish", { productId: id, userId });
      alert("Added to wishlist");
    } catch (err) {
      console.error("Error adding to wishlist:", err);
      alert("Failed to add to wishlist.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="product-detail-container">
        {product.image && product.image.filename && (
          <img
            src={`http://localhost:3000/${product.image.filename}`}
            alt={product.prod}
            className="product-detail-image"
          />
        )}
        <div className="product-detail-info">
          <h1>{product.prod}</h1>
          <p className="detail-category">Category: {product.prodcat}</p>
          <p className="detail-price">${Number(product.price).toLocaleString()}</p>
          <p className="detail-desc">{product.desc}</p>

          <div className="detail-buttons">
            <button className="buy-now-btn" onClick={handleBuyNow}>
              Buy Now
            </button>
            <button className="add-to-cart-btn" onClick={handleAddToCart}>
              Add to Cart
            </button>
            <button className="add-to-wishlist-btn" onClick={handleAddToWishlist}>
              Add to Wishlist
            </button>
          </div>

          <button className="back-btn" onClick={() => navigate("/products")}>
            ← Back to Products
          </button>
        </div>
      </div>
    </>
  );
}

export default ProductDetail;
