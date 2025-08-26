import React, { useEffect, useState } from "react";
import Navbar from "./navbar";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./product.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios.post("http://localhost:3000/find")
      .then((res) => {
        if (res.data && res.data.sample) {
          setProducts(res.data.sample);
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch products.");
        setLoading(false);
      });
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await axios.delete(`http://localhost:3000/addelete/${id}`);
      setProducts((prev) => prev.filter((prod) => prod._id !== id));
    } catch {
      alert("Failed to delete product.");
    }
  };

  const handleUpdate = (id) => {
    navigate(`/productupdate/${id}`);
  };

  if (loading) return <div className="loading-indicator">Loading...</div>;

  return (
    <>
      <Navbar />
      <main className="products-page-container">
        <h1 className="products-page-title">All Products</h1>
        {error && <p className="products-error">{error}</p>}
        {products.length === 0 ? (
          <p className="no-products">No products found.</p>
        ) : (
          <section className="products-grid">
            {products.map((product) => (
              <article key={product._id} className="products-card">
                {product.image?.filename ? (
                  <img
                    src={`http://localhost:3000/${product.image.filename}`}
                    alt={product.prod}
                    className="products-image"
                    loading="lazy"
                  />
                ) : (
                  <img
                    src="https://via.placeholder.com/220x160?text=No+Image"
                    alt="No product available"
                    className="products-image"
                    loading="lazy"
                  />
                )}
                <div className="products-info">
                  <h2 className="products-title">{product.prod}</h2>
                  <p className="products-category">{product.prodcat}</p>
                  <p className="products-price">₹{Number(product.price).toLocaleString()}</p>
                  <p className="products-desc">{product.desc}</p>
                </div>
                <div className="products-actions">
                  <button
                    className="products-btn update-btn"
                    onClick={() => handleUpdate(product._id)}
                  >
                    Update
                  </button>
                  <button
                    className="products-btn delete-btn"
                    onClick={() => handleDelete(product._id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>
    </>
  );
}

export default Products;
