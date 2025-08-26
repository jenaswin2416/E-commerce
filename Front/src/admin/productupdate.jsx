import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./navbar"; 
import "./productUpdate.css";

const ProductUpdate = () => {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    prodcat: "",
    prod: "",
    price: "",
    desc: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await axios.post(`http://localhost:3000/findone/${productId}`);
        setProduct({
          prodcat: res.data.prodcat || "",
          prod: res.data.prod || "",
          price: res.data.price || "",
          desc: res.data.desc || "",
          image: res.data.image || null,
        });
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [productId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("prodcat", product.prodcat);
      formData.append("prod", product.prod);
      formData.append("price", product.price);
      formData.append("desc", product.desc);
      if (imageFile) {
        formData.append("file", imageFile);
      }

      await axios.post(`http://localhost:3000/update/${productId}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Product updated successfully!");
      navigate("/adprod");
    } catch (error) {
      console.error("Error updating product:", error);
      alert("Failed to update product.");
    }
  };

  if (loading) return <div className="loading">Loading product...</div>;

  return (
    <>
      <Navbar />
      <form onSubmit={handleSubmit} className="update-form">
        <h2>Update Product</h2>

        {product.image?.filename && (
          <div className="image-preview">
            <img
              src={`http://localhost:3000/${product.image.filename}`}
              alt="Current Product"
              className="current-product-image"
            />
          </div>
        )}

        <label>
          Name:
          <input
            name="prod"
            value={product.prod}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Category:
          <input
            name="prodcat"
            value={product.prodcat}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Price:
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Description:
          <textarea
            name="desc"
            value={product.desc}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Update Image:
          <input type="file" name="image" onChange={handleImageChange} />
        </label>

        <button type="submit" className="btn-submit">
          Update Product
        </button>
      </form>
    </>
  );
};

export default ProductUpdate;
