import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./navbar";
import "./orderlist.css";

const OrdersList = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:3000/adorder");
        setOrders(Array.isArray(res.data.orders) ? res.data.orders : []);
      } catch (err) {
        console.error("Error fetching orders:", err);
        alert("Failed to fetch orders.");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <div className="orders-loader">Loading orders...</div>;
  if (!orders.length) return <div className="orders-empty">No orders found.</div>;

  return (
    <>
      <Navbar />
      <div className="orders-container" style={{ marginTop: "1rem" }}>
        <h2 className="orders-title">Orders Overview</h2>
        <div className="orders-grid">
          {orders.map((order) => (
            <div className="order-card" key={order._id}>
              <div className="order-user">
                <span className="order-user-label">Ordered by:</span>
                <span className="order-username">
                  {order.userId?.Name || order.userId?.email || "Unknown User"}
                </span>
              </div>
              <div className="order-info-row">
                <span>Status: <strong>{order.status || "N/A"}</strong></span>
                <span>Date: {order.orderDate ? new Date(order.orderDate).toLocaleString() : "N/A"}</span>
                <span>Total: <strong>${Number(order.totalPrice || 0).toLocaleString()}</strong></span>
              </div>
              <div className="order-products">
                <span className="order-products-label">Products:</span>
                <div className="order-products-list">
                  {order.items.length ? order.items.map((item, idx) => (
                    <div className="order-product-card" key={`${item.productId?._id || idx}-${idx}`}>
                      <img
                        src={item.productId?.image?.filename
                          ? `http://localhost:3000/${item.productId.image.filename}`
                          : "https://via.placeholder.com/220x160?text=No+Image"}
                        alt={item.productId?.prod || "Product image"}
                        className="order-product-image"
                      />
                      <div className="order-product-info">
                        <span className="order-product-name">{item.productId?.prod}</span>
                        <span className="order-product-category">{item.productId?.prodcat}</span>
                        <span className="order-product-price">${Number(item.productId?.price || 0).toLocaleString()}</span>
                        <span className="order-product-qty">Qty: {item.quantity || 0}</span>
                      </div>
                    </div>
                  )) : <div>No products found.</div>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default OrdersList;
