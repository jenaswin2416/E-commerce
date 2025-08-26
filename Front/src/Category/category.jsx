import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar";
import "./category.css";

const categories = [
  {
    name: "Electronics",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80",
    desc: "Phones, laptops, accessories & more",
    path: "/electronics",
  },
  {
    name: "Fashion",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80",
    desc: "Latest trends for men, women, kids",
    path: "/fashion",
  },
  {
    name: "Home & Living",
    image:
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=400&q=80",
    desc: "Furniture, decor, appliances & more",
    path: "/homeliving",
  },
  {
    name: "Books",
    image:
      "https://images.pexels.com/photos/590493/pexels-photo-590493.jpeg?auto=compress&w=400&q=80",
    desc: "Explore bestsellers and classics",
    path: "/books",
  },
  {
    name: "Beauty",
    image:
      "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80",
    desc: "Skincare, haircare, makeup",
    path: "/beauty",
  },
  {
    name: "Sports",
    image:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=400&q=80",
    desc: "Apparel, shoes, fitness gear",
    path: "/sports",
  },
];

function Category() {
  const navigate = useNavigate();

  const handleCategoryClick = (path) => {
    navigate(path);
  };

  return (
    <div className="category-bg">
      <div className="category-overlay" />
      <Navbar />
      <div className="category-content">
        <h1 className="category-title">
          Browse <span className="accent">Categories</span>
        </h1>
        <div className="categories-grid">
          {categories.map((cat) => (
            <div
              className="category-tile"
              key={cat.name}
              onClick={() => handleCategoryClick(cat.path)}
              style={{ cursor: "pointer" }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleCategoryClick(cat.path);
                }
              }}
            >
              <img src={cat.image} alt={cat.name} />
              <div className="tile-info">
                <h2>{cat.name}</h2>
                <p>{cat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Category;
