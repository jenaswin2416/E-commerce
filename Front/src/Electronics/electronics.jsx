import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../Navbar";
import { useNavigate } from "react-router-dom";
import "./electronics.css";

function Electronics() {
  const [electronicsProducts, setElectronicsProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    axios
      .post("http://localhost:3000/electronics")
      .then((res) => {
        setElectronicsProducts(res.data?.sample || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load products.");
        setLoading(false);
      });
  }, []);

  const onHandle = (e) => setSearch(e.target.value);

  const filteredProducts = electronicsProducts.filter((product) =>
    product.prod?.toLowerCase().includes(search.toLowerCase())
  );

  const handleProductClick = (id) => {
    navigate(`/productdetail/${id}`);
  };

  if (loading) return <p className="loading-text">Loading...</p>;
  if (error) return <p className="error-message">{error}</p>;

  return (
    <>
      <Navbar onSearchChange={onHandle} searchValue={search} />
      <main className="electronics-bg">
        <div className="electronics-content">
          <h1 className="electronics-title">Electronics</h1>
          {search && (
            <p className="search-info">
              Showing results for: <strong>{search}</strong>
            </p>
          )}
          <div className="electronics-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <article
                  className="product-card"
                  key={product._id}
                  onClick={() => handleProductClick(product._id)}
                  role="button"
                  tabIndex={0}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") handleProductClick(product._id);
                  }}
                >
                  {product.image && product.image.filename ? (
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
                  <h2>{product.prod}</h2>
                  <p className="price">${Number(product.price).toLocaleString()}</p>
                </article>
              ))
            ) : (
              <p className="no-results">No products found.</p>
            )}
          </div>
        </div>
      </main>
    </>
  );
}

export default Electronics;
