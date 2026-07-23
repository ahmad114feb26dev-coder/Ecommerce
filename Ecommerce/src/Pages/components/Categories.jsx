import { useNavigate } from "react-router-dom";
import "./hee.css";

function Categories() {
  const navigate = useNavigate(); // Navigation ke liye hook initialize kiya

  const categories = [
    { name: "Electronics", icon: "💻" },
    { name: "Fashion", icon: "👗" },
    { name: "Shoes", icon: "👟" },
    { name: "Furniture", icon: "🛋️" },
    { name: "Beauty", icon: "💄" },
    { name: "Groceries", icon: "🛒" },
  ];

  // Click handle karne ka function
  const handleCategoryClick = (categoryName) => {
    // Ye user ko /products/Electronics (ya jo bhi category ho) par bhej dega
    navigate(`/products/${categoryName}`);
  };

  return (
    <section className="categories" id="categories">
      <h2>Shop By Categories</h2>
      <div className="category-container">
        {categories.map((category, index) => (
          <div 
            className="category-card" 
            key={index} 
            onClick={() => handleCategoryClick(category.name)} // Click event lagaya
            style={{ cursor: "pointer" }} // Taa k user ko pata chale ye clickable hai
          >
            <div className="category-icon">
              {category.icon}
            </div>
            <h3>{category.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;