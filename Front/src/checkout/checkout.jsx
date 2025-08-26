import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../Navbar";
import { useNavigate, useLocation } from "react-router-dom";
import "./Checkout.css";

const paymentOptions = [
  { value: "card", label: "Credit/Debit Card" },
  { value: "upi", label: "UPI" },
  { value: "cod", label: "Cash on Delivery" },
];

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const singleProduct = location.state?.product || null;
  const singleQuantity = location.state?.quantity || 1;

  const [cart, setCart] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [loading, setLoading] = useState(true);
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      setError("Please log in to proceed with checkout.");
      setLoading(false);
      return;
    }
    if (singleProduct) {
      // Single product checkout
      setCart({
        items: [{ productId: singleProduct, quantity: singleQuantity }],
        totalPrice: singleProduct.price * singleQuantity,
      });
      setLoading(false);
    } else {
      axios
        .get("http://localhost:3000/cart", { params: { userId } })
        .then((res) => setCart(res.data.cart))
        .catch(() => setError("Could not load cart."))
        .finally(() => setLoading(false));
    }
  }, [singleProduct, singleQuantity]);

  const handleConfirmPurchase = async () => {
    setConfirming(true);
    setError("");
    setSuccessMsg("");
    try {
      const userId = localStorage.getItem("userId");
      if (!cart || !cart.items || cart.items.length === 0) {
        setError("No items to purchase.");
        setConfirming(false);
        return;
      }
      const orderItems = cart.items.map((item) => ({
        productId: item.productId._id,
        quantity: item.quantity,
      }));
      const res = await axios.post("http://localhost:3000/buynow", {
        userId,
        items: orderItems,
        totalPrice: cart.totalPrice,
        paymentMethod,
      });
      setSuccessMsg(res.data.message || "Order placed successfully!");
      setTimeout(() => navigate("/orders"), 2000);
    } catch (err) {
      setError("Purchase not completed. Please try again.");
    } finally {
      setConfirming(false);
    }
  };

  if (loading) return <div className="checkout-loading">Loading Checkout...</div>;
  if (error) return <div className="checkout-error">{error}</div>;
  if (!cart || !cart.items || cart.items.length === 0)
    return <div>Your cart is empty.</div>;

  return (
    <>
      <Navbar />
      <div className="checkout-container">
        <h2>Order Summary</h2>
        <div className="checkout-products">
          {cart.items.map((item) => (
            <div className="checkout-product" key={item.productId._id}>
              <div>
                <strong>{item.productId.prod}</strong>
                <span> x {item.quantity}</span>
              </div>
              <div>${(item.productId.price * item.quantity).toLocaleString()}</div>
            </div>
          ))}
        </div>
        <div className="checkout-total">
          <span>Total:</span>
          <span>${cart.totalPrice.toLocaleString()}</span>
        </div>
        <div className="checkout-payment">
          <label>
            <strong>Choose Payment Method:</strong>
          </label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="payment-select"
          >
            {paymentOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <button
          className="checkout-confirm-btn"
          disabled={confirming}
          onClick={handleConfirmPurchase}
        >
          {confirming ? "Placing order..." : "Confirm Purchase"}
        </button>
        {successMsg && <div className="checkout-success">{successMsg}</div>}
        {error && <div className="checkout-error">{error}</div>}
      </div>
    </>
  );
};

export default Checkout;
