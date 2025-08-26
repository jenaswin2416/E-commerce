import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../Navbar";
import { useNavigate } from "react-router-dom";
import './cart.css';

const Cart = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [buyStatus, setBuyStatus] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const userId = localStorage.getItem("userId");
      if (!userId) {
        alert("Please log in to view cart.");
        setLoading(false);
        return;
      }
      const res = await axios.get("http://localhost:3000/cart", {
        params: { userId },
      });
      setCart(res.data.cart);
    } catch (error) {
      console.error("Error fetching cart:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, quantity) => {
    try {
      const userId = localStorage.getItem("userId");
      if (quantity < 1) return;
      const res = await axios.put("http://localhost:3000/update", {
        productId,
        quantity,
        userId,
      });
      setCart(res.data.cart);
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const userId = localStorage.getItem("userId");
      const res = await axios.delete(
        `http://localhost:3000/remove/${productId}`,
        { params: { userId } }
      );
      setCart(res.data.cart);
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  const handleBuyNowClick = () => {
    navigate("/checkout");
  };

  if (loading) return <div className="loading">Loading cart...</div>;

  if (!cart || cart.items.length === 0)
    return (
      <>
        <Navbar />
        <div className="empty-cart">
          <div className="empty-icon">🛒</div>
          <h3>Your Cart is Empty</h3>
          <p>Explore products and add them to your cart!</p>
        </div>
      </>
    );

  return (
    <>
      <Navbar />
      <div className="cart-container">
        <h2>Your Shopping Cart</h2>
        {cart.items.map((item) => (
          <div key={item.productId._id} className="cart-item">
            {item.productId.image?.filename && (
              <img
                src={`http://localhost:3000/${item.productId.image.filename}`}
                alt={item.productId.prod}
                className="cart-item-image"
              />
            )}
            <div className="cart-item-details">
              <h3 className="product-name">{item.productId.prod}</h3>
              <p className="product-price">${item.productId.price}</p>
              <div className="quantity-controls">
                <button
                  disabled={item.quantity <= 1}
                  onClick={() => updateQuantity(item.productId._id, item.quantity - 1)}
                  className="quantity-btn"
                >
                  −
                </button>
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  readOnly
                  className="quantity-input"
                />
                <button
                  onClick={() => updateQuantity(item.productId._id, item.quantity + 1)}
                  className="quantity-btn"
                >
                  +
                </button>
              </div>
              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.productId._id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        <div className="cart-summary">
          <h3>Total: ${cart.totalPrice}</h3>
          <button
            className="buy-now-btn"
            disabled={!cart.items.length}
            onClick={handleBuyNowClick}
          >
            Buy Now
          </button>
          {buyStatus && (
            <div
              className={`buy-status ${
                buyStatus.startsWith("Purchase") ? "success" : "error"
              }`}
            >
              {buyStatus}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Cart;
