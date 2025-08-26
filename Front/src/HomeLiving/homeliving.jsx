import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../Navbar";
import "./homeliving.css";

function HomeLiving() {
  const [homeLivingProducts, setHomeLivingProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .post("http://localhost:3000/homeliving")
      .then((res) => {
        setHomeLivingProducts(res.data?.sample || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load products.");
        setLoading(false);
      });
  }, []);

  const onHandle = (e) => setSearch(e.target.value);

  const filteredProducts = homeLivingProducts.filter((product) =>
    product.prod?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error-message">{error}</p>;

  return (
    <>
      <Navbar onSearchChange={onHandle} searchValue={search} />
      <main className="electronics-bg" role="main" aria-label="Home & Living section">
        <div className="electronics-content">
          <h1 className="electronics-title">Home & Living</h1>
          {search && (
            <p className="search-info" aria-live="polite">
              Showing results for: <strong>{search}</strong>
            </p>
          )}
          <div className="electronics-grid" role="list">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <article className="product-card" key={product._id}>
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
                  <p className="price">
                    ${Number(product.price).toLocaleString()}
                  </p>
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

export default HomeLiving;
