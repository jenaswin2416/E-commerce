import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../Navbar";
import "./OrderHistory.css";

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelStatus, setCancelStatus] = useState({}); 

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("Please log in to view orders.");
      setLoading(false);
      return;
    }
    try {
      const res = await axios.get("http://localhost:3000/orders", { params: { userId } });
      setOrders(res.data.orders);
    } catch (err) {
      console.error("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelOrder = async (orderId) => {
    setCancelStatus((prev) => ({ ...prev, [orderId]: "Cancelling..." }));
    try {
      const res = await axios.delete(`http://localhost:3000/order/${orderId}`);
      setCancelStatus((prev) => ({ ...prev, [orderId]: res.data.message || "Order cancelled!" }));

      setOrders((prevOrders) => prevOrders.filter((order) => order._id !== orderId));
    } catch (err) {
      setCancelStatus((prev) => ({ ...prev, [orderId]: "Failed to cancel. Try again." }));
    }
  };

  if (loading) return <div className="order-loading">Loading orders...</div>;

  if (!orders.length) {
    return (
      <>
        <Navbar />
        <div className="empty-order-history">
          <div className="empty-icon">🛒</div>
          <h3>No Orders Found</h3>
          <p>You haven’t placed any orders yet. Start shopping now!</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="order-history-container">
        <h2>Your Orders</h2>
        {orders.map((order) => (
          <div key={order._id} className="order-card">
            <div className="order-header">
              <span className="order-date">
                Order Date: {new Date(order.orderDate).toLocaleString()}
              </span>
              <span className={`order-status status-${order.status.toLowerCase()}`}>
                {order.status}
              </span>
            </div>
            <div className="order-total">Total: ${order.totalPrice}</div>
            <div className="order-products">
              <strong>Products:</strong>
              <ul>
                {order.items.map((item) => (
                  <li key={item.productId._id}>
                    {item.productId.prod} x {item.quantity}
                  </li>
                ))}
              </ul>
            </div>
            <button
              className="cancel-btn"
              onClick={() => handleCancelOrder(order._id)}
              disabled={!!cancelStatus[order._id] && cancelStatus[order._id] !== "Order cancelled!"}
              style={{ marginTop: "12px" }}
            >
              Cancel Order
            </button>
            {cancelStatus[order._id] && (
              <div
                className={`cancel-status ${
                  cancelStatus[order._id] === "Order cancelled!" ? "success" : "error"
                }`}
                style={{ marginTop: "8px", fontWeight: 500, fontSize: "1rem" }}
              >
                {cancelStatus[order._id]}
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default OrderHistory;
