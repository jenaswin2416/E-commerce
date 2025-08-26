import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../Navbar";
import { useNavigate } from "react-router-dom";
import "./productpage.css";

function ProductPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .post("http://localhost:3000/find")
      .then((res) => {
        if (res.data && res.data.sample) {
          setProducts(res.data.sample);
        }
      })
      .catch((err) => console.error("Error fetching products:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="product-loading">Loading...</div>;

  return (
    <>
    
      <Navbar /> 
      <main className="productpage-container">
        <h1 className="productpage-title">All Products</h1>
        <section className="product-grid">
          {products.length > 0 ? (
            products.map((product) => (
              <article
                key={product._id}
                className="product-card"
                role="button"
                tabIndex={0}
                onClick={() => navigate(`/productdetail/${product._id}`)}
                onKeyPress={(e) => {
                  if (e.key === "Enter") navigate(`/productdetail/${product._id}`);
                }}
                style={{ cursor: "pointer" }}
              >
                {product.image?.filename ? (
                  <img
                    src={`http://localhost:3000/${product.image.filename}`}
                    alt={product.prod}
                    className="product-image"
                    loading="lazy"
                  />
                ) : (
                  <img
                    src="https://via.placeholder.com/220x160?text=No+Image"
                    alt="No product available"
                    className="product-image"
                    loading="lazy"
                  />
                )}
                <h2 className="product-title">{product.prod}</h2>
                <p className="product-category">{product.prodcat}</p>
                <p className="product-price">${Number(product.price).toLocaleString()}</p>
              </article>
            ))
          ) : (
            <p className="no-results">No products found.</p>
          )}
        </section>
      </main>
    </>
  );
}

export default ProductPage;
