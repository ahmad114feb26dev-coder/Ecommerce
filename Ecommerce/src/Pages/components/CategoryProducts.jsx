import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "./CategoryProducts.css"; 

// --- Components Imports ---
import Navbar from "../Navbar"; 
import CartDrawer from "../CartDrawer"; 
import FavoritesModal from "../FavoritesModal";
import LoginModal from "../Login"; 
import SignupModal from "../signup"; 
import ProductDetailsModal from "../ProductDetailsModal";
import Footer from "../components/Footer";
import ProfileDrawer from "../ProfileDrawer"; // <-- Naya ProfileDrawer import kar liya

// --- CATEGORY BANNER IMAGES MAP ---
const categoryBanners = {
  electronics: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1400&auto=format&fit=crop", 
  fashion: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1400&auto=format&fit=crop", 
  furniture: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1400&auto=format&fit=crop", 
  shoes: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=1400&auto=format&fit=crop", 
  beauty: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1400&auto=format&fit=crop", 
  groceries: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=1400&auto=format&fit=crop", 
  default: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1400&auto=format&fit=crop" 
};

function CategoryProducts() {
  const { categoryName } = useParams(); 
  const navigate = useNavigate();

  // --- DATA FETCHING STATES ---
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // --- PAGINATION STATES ---
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // --- AUTHENTICATION STATES ---
  const [isLoggedIn] = useState(() => {
    const token = localStorage.getItem("token");
    return !!token; 
  });

  // --- PROFILE STATES (Error-Free Initialization) ---
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [userEmail] = useState(() => localStorage.getItem("userEmail") || "");

  const Logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    setIsProfileOpen(false);
    navigate("/login"); 
  };

  const fetchMyOrders = () => {
    setIsProfileOpen(false);
    navigate("/my-orders"); 
  };

  // --- MODALS & DRAWERS ---
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false); 
  const [isSignupModalOpen, setIsSignupModalOpen] = useState(false);
  const [isFavoritesModalOpen, setIsFavoritesModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // --- CART & FAVORITES STATES ---
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartLoading, setCartLoading] = useState(false);
  const [favorites, setFavorites] = useState([]);

  // ==========================================
  // FETCH CATEGORY PRODUCTS
  // ==========================================
  useEffect(() => {
    const fetchCategoryProducts = async () => {
      setLoading(true);
      setError(""); 

      try {
        const response = await axios.get(`http://localhost:8500/User/category-products?category=${categoryName}&page=${currentPage}&limit=12`);
        
        if (response.data.success) {
          setProducts(response.data.products); 
          if (response.data.pagination) {
            setTotalPages(response.data.pagination.totalPages);
          }
        } else {
          setProducts(response.data);
        }
      } catch (err) {
        console.error("Error fetching products:", err);
        setError(err.response?.data?.message || "Products load karne mein masla aaya!");
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryProducts();
  }, [categoryName, currentPage]); 

  // ==========================================
  // FETCH USER DATA (CART & FAVORITES)
  // ==========================================
  useEffect(() => {
    const fetchUserData = async () => {
      if (!isLoggedIn) return;
      try {
        const token = localStorage.getItem("token");
        
        const cartRes = await axios.get("http://localhost:8500/User/my-cart", {
          headers: { "Authorization": `Bearer ${token}` }
        });
        if (cartRes.data && cartRes.data.cart) setCart(cartRes.data.cart);

        const favRes = await axios.get("http://localhost:8500/User/favorites", {
          headers: { "Authorization": `Bearer ${token}` }
        });
        if (favRes.data && favRes.data.favorites) setFavorites(favRes.data.favorites);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };
    fetchUserData();
  }, [isLoggedIn]);

  // ==========================================
  // CART & FAVORITES HANDLERS
  // ==========================================
  const handleAddToCart = async (product, quantity = 1) => {
    if (!isLoggedIn) return setIsLoginModalOpen(true); 

    const productStock = Number(product.qty ?? product.stock ?? product.units ?? 0);
    const existingItem = cart.find(item => item.product._id === product._id);
    const currentQtyInCart = existingItem ? existingItem.quantity : 0;
    
    if (currentQtyInCart + quantity > productStock) {
      alert(`Sorry, you can't add more. Only ${productStock} units are available!`);
      return;
    }

    try {
      const token = localStorage.getItem("token");
      setCartLoading(true);
      const response = await axios.post("http://localhost:8500/User/cart/add", 
        { productId: product._id, quantity: quantity }, 
        { headers: { "Authorization": `Bearer ${token}` } }
      );
      setCart(response.data.cart);
      setCartLoading(false);
      setIsCartOpen(true); 
    } catch (error) {
      console.error("Error adding to cart:", error);
      setCartLoading(false);
    }
  };

  const updateQuantity = async (cartItemId, newQuantity) => {
    if (!isLoggedIn) return;
    if (newQuantity < 1) return;
    
    const itemInCart = cart.find(item => item._id === cartItemId);
    const stockAvailable = Number(itemInCart?.product?.qty ?? itemInCart?.product?.stock ?? itemInCart?.product?.units ?? 0);
    
    if (itemInCart && newQuantity > stockAvailable) {
      alert(`Maximum stock reached! Only ${stockAvailable} units available.`);
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(`http://localhost:8500/User/cart/update/${cartItemId}`, 
        { quantity: newQuantity }, 
        { headers: { "Authorization": `Bearer ${token}` } }
      );
      setCart(response.data.cart);
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };

  const removeFromCart = async (cartItemId) => {
    if (!isLoggedIn) return;
    try {
      const token = localStorage.getItem("token");
      const response = await axios.delete(`http://localhost:8500/User/cart/remove/${cartItemId}`, {
        headers: { "Authorization": `Bearer ${token}` }
      });
      setCart(response.data.cart);
    } catch (error) {
      console.error("Error removing from cart:", error);
    }
  };

  const handleToggleFavorite = async (productId) => {
    if (!isLoggedIn) return setIsLoginModalOpen(true); 
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post("http://localhost:8500/User/favorites/toggle", 
        { productId },
        { headers: { "Authorization": `Bearer ${token}` } }
      );
      setFavorites(response.data.favorites);
    } catch (error) {
      console.error("Error toggling favorite:", error);
    }
  };

  const isProductFavorited = (productId) => favorites.some(fav => fav._id === productId);

  // ==========================================
  // NAVBAR & HELPERS
  // ==========================================
  const totalCartItems = cart.length;
  const cartTotalPrice = cart.reduce((total, item) => total + (item.product?.price || 0) * item.quantity, 0);
  const totalFavorites = favorites.length;

  const handleOpenCart = () => {
    if (!isLoggedIn) return setIsLoginModalOpen(true);
    setIsCartOpen(true);
  };

  const handleOpenFavorites = () => {
    if (!isLoggedIn) return setIsLoginModalOpen(true);
    setIsFavoritesModalOpen(true);
  };

  const handleCategoryClick = (e, targetCategory) => {
    e.preventDefault();
    if (targetCategory) {
      setCurrentPage(1); 
      navigate(`/products/${targetCategory}`); 
    } else {
      navigate('/buyerDashboard'); 
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentCategoryKey = categoryName ? categoryName.toLowerCase().trim() : "";
  const bannerImage = categoryBanners[currentCategoryKey] || categoryBanners.default;

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 400, behavior: 'smooth' }); 
  };

  if (loading) return <div className="status-message loading">Loading {categoryName} Products...</div>;
  if (error) return <div className="status-message error">{error}</div>;

  return (
    <div className="category-products-wrapper">
      
      {/* ====== SEPARATED PROFILE DRAWER COMPONENT ====== */}
      <ProfileDrawer 
        isOpen={isProfileOpen} 
        onClose={() => setIsProfileOpen(false)} 
        userEmail={userEmail} 
        onViewOrders={fetchMyOrders} 
        onLogout={Logout} 
      />

      <ProductDetailsModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
        onAddToCart={handleAddToCart} 
      />

      <Navbar 
        isLoggedIn={isLoggedIn}
        totalCartItems={totalCartItems}
        totalFavorites={totalFavorites}
        handleCategoryClick={handleCategoryClick}
        handleOpenCart={handleOpenCart}
        handleOpenFavorites={handleOpenFavorites}
        setIsLoginModalOpen={setIsLoginModalOpen}
        setIsSignupModalOpen={setIsSignupModalOpen}
        setIsProfileOpen={setIsProfileOpen}
      />

      <div 
        className="category-banner" 
        style={{ backgroundImage: `url(${bannerImage})` }}
      >
        <div className="banner-overlay"></div>
        <div className="banner-content">
          <h1>{categoryName ? categoryName.toUpperCase() : "PRODUCTS"}</h1>
          <p>Explore the best collection of {categoryName} items handpicked just for you.</p>
        </div>
      </div>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cart} 
        totalItems={totalCartItems} 
        totalPrice={cartTotalPrice} 
        onUpdateQuantity={updateQuantity} 
        onRemoveItem={removeFromCart} 
      />

      <FavoritesModal 
        isOpen={isFavoritesModalOpen} 
        onClose={() => setIsFavoritesModalOpen(false)} 
        favorites={favorites} 
        onRemove={handleToggleFavorite} 
        onAddToCart={handleAddToCart} 
      />

      <LoginModal
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
        onOpenSignup={() => {
          setIsLoginModalOpen(false);  
          setIsSignupModalOpen(true);  
        }} 
      />

      <SignupModal 
        isOpen={isSignupModalOpen} 
        onClose={() => setIsSignupModalOpen(false)} 
        onOpenLogin={() => {
          setIsSignupModalOpen(false); 
          setIsLoginModalOpen(true);   
        }}
      />

      {/* PRODUCT GRID CONTAINER */}
      <div className="category-products-container">
        {products && products.length > 0 ? (
          <>
            <div className="products-grid">
              {products.map((product) => {
                const productStock = Number(product.qty ?? product.stock ?? product.units ?? 0);
                const isFav = isProductFavorited(product._id);
                const outOfStock = productStock <= 0;

                return (
                  <div className="product-card" key={product._id}>
                    <div className="product-image-wrapper">
                      <div className="badge-category">{categoryName.toUpperCase()}</div>
                      <img 
                        src={
                          product.image 
                            ? `http://localhost:8500/${product.image.replace(/\\/g, "/")}` 
                            : "https://via.placeholder.com/200"
                        } 
                        alt={product.title} 
                      />
                      
                      <div className="badge-stock product-stock-badge">
                        {outOfStock ? (
                          <span className="stock-sold-out" style={{ color: '#d9534f', fontWeight: 'bold' }}>Sold Out</span>
                        ) : (
                          <span className="stock-available">{productStock} units</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="product-details">
                      <div className="store-name">
                        {product.companyName || product.storeName || product.store || "STORE"}
                      </div>
                      <h3 className="product-title">{product.title}</h3>
                      <div className="divider"></div>
                      <div className="product-price">Rs {product.price}</div>
                    </div>

                    <div className="product-actions">
                      <button className="action-btn wishlist-btn" onClick={() => handleToggleFavorite(product._id)}>
                        {isFav ? (
                          <svg width="26" height="26" viewBox="0 0 24 24" fill="#333" stroke="#333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                          </svg>
                        ) : (
                          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                          </svg>
                        )}
                      </button>

                      <button 
                        className="action-btn cart-btn" 
                        key={`cart-btn-${product._id}`}
                        onClick={() => handleAddToCart(product, 1)}
                        disabled={cartLoading || outOfStock}
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                          <line x1="3" y1="6" x2="21" y2="6"></line>
                          <path d="M16 10a4 4 0 0 1-8 0"></path>
                        </svg>
                      </button>

                      <button 
                        className="action-btn buy-btn" 
                        key={`buy-btn-${product._id}`}
                        onClick={() => isLoggedIn ? setSelectedProduct(product) : setIsLoginModalOpen(true)}
                        disabled={outOfStock}
                      >
                        {outOfStock ? "SOLD OUT" : "BUY NOW"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 👇 PAGINATION CONTROLS 👇 */}
            {totalPages > 1 && (
              <div className="pagination-container">
                <div className="pagination-buttons" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <button 
                    className="page-btn"
                    onClick={() => paginate(currentPage - 1)} 
                    disabled={currentPage === 1}
                  >
                    ← Previous
                  </button>
                  
                  <div className="pagination-info">
                     Page <span>{currentPage}</span> of {totalPages}
                  </div>

                  <button 
                    className="page-btn"
                    onClick={() => paginate(currentPage + 1)} 
                    disabled={currentPage === totalPages}
                  >
                    Next →
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="status-message">Is category mein abhi koi product majood nahi hai.</div>
        )}
      </div>
      
      <Footer/>
    </div>
  );
}

export default CategoryProducts;