import { useNavigate } from "react-router-dom";

function ProductGrid() {
  const navigate = useNavigate();

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 4500,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 6500,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    },
    {
      id: 3,
      name: "Running Shoes",
      price: 5500,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    },
    {
      id: 4,
      name: "Laptop",
      price: 85000,
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
    },
  ];

  // View Product
  const handleViewProduct = (product) => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/Login");
      return;
    }

    navigate("/view-product", {
      state: { product },
    });
  };

  return (
    <section className="products" id="products">

      <div className="products-title">
        <h2>Featured Products</h2>
        <p>Discover our latest and best-selling products.</p>
      </div>

      <div className="product-grid">

        {products.map((product) => (

          <div className="product-card" key={product.id}>

            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>

            <div className="product-info">

              <h3 className="product-name">
                {product.name}
              </h3>

              <div className="product-rating">
                ⭐⭐⭐⭐⭐
              </div>

              <div className="product-price">
                <span className="current-price">
                  Rs. {product.price}
                </span>
              </div>

              <div className="product-buttons">

                <button
                  className="view-btn"
                  onClick={() => handleViewProduct(product)}
                >
                  View Product
                </button>

                <button
                  className="cart-btn"
                  onClick={() => handleViewProduct(product)}
                >
                  Add Cart
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default ProductGrid;