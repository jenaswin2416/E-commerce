import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./addprod.css";

function AddProduct() {
  const [form, setForm] = useState({
    prodcat: "",
    prod: "",
    price: "",
    desc: "",
    image: null,
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("prodcat", form.prodcat);
    fd.append("prod", form.prod);
    fd.append("price", form.price);
    fd.append("desc", form.desc);
    fd.append("file", form.image); 

    try {
      const response = await axios.post("http://localhost:3000/save2", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage(response.data.message);
      setTimeout(() => navigate("/adhome"), 1000);
    } catch (err) {
      setMessage("Error adding product.");
    }
  };

  return (
    <div className="add-prod-bg">
      <form onSubmit={handleSubmit} className="add-prod-form">
        <h2>Add Product</h2>
        <input name="prodcat" placeholder="Category" value={form.prodcat} onChange={handleChange} required />
        <input name="prod" placeholder="Product Name" value={form.prod} onChange={handleChange} required />
        <input type="number" name="price" placeholder="Price" value={form.price} onChange={handleChange} required />
        <textarea name="desc" placeholder="Description" value={form.desc} onChange={handleChange} required />
        <input type="file" name="image" onChange={handleChange} required />
        <button type="submit">Add Product</button>
        {message && <p className="status">{message}</p>}
      </form>
    </div>
  );
}

export default AddProduct;
