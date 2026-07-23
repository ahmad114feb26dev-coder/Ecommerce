import { useState, useEffect, useMemo } from "react";
import axios from "axios"; 
import { useNavigate } from "react-router-dom"; 

// CSS Imports
import "./buyerDashboard.css"; 

// Components Imports
import Navbar from "./Navbar"; 
import CartDrawer from "./CartDrawer"; 
import ProductDetailsModal from "./ProductDetailsModal";
import OrderDetailsModal from "./OrderDetailsModal"; 
import FavoritesModal from "./FavoritesModal";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Features from "./components/Features";
import LoginModal from "./Login"; 
import SignupModal from "./signup"; 
import ProfileDrawer from "./ProfileDrawer"; // Naya component import kiya

function BuyerDashboard() {
    
    // --- ROUTER HOOKS ---
    const navigate = useNavigate();

    // --- STATES ---
    const [isLoggedIn, setIsLoggedIn] = useState(() => {
        const token = localStorage.getItem("token");
        return !!token; 
    });

    // Modals states for Login/Signup
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false); 
    const [isSignupModalOpen, setIsSignupModalOpen] = useState(false);

    // Profile Drawer state
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    // --- FETCH EMAIL ---
    const userEmail = useMemo(() => {
        if (!isLoggedIn) return "";
        
        const userStr = localStorage.getItem("user");
        if (userStr) {
            try {
                const parsedUser = JSON.parse(userStr);
                return parsedUser.email || parsedUser.name || "User";
            } catch (e) {
                console.log(e);
                return userStr; 
            }
        }
        return "Logged in User";
    }, [isLoggedIn]);

    // Product & Pagination states
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    // Cart states
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [cartLoading, setCartLoading] = useState(false);
    
    // Modals states (Product, Orders)
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [myOrders, setMyOrders] = useState([]);
    const [isOrdersModalOpen, setIsOrdersModalOpen] = useState(false);

    // Favorites states
    const [favorites, setFavorites] = useState([]);
    const [isFavoritesModalOpen, setIsFavoritesModalOpen] = useState(false);

    // --- AUTH CHECK & BACK BUTTON BLOCKER ---
    useEffect(() => {
        if (isLoggedIn) {
            window.history.pushState(null, null, window.location.href);
            const handlePopState = () => {
                window.history.pushState(null, null, window.location.href);
            };
            
            window.addEventListener('popstate', handlePopState);
            return () => window.removeEventListener('popstate', handlePopState);
        }
    }, [isLoggedIn]);

    // --- FETCH ALL PRODUCTS ---
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const token = localStorage.getItem("token");
                
                const url = `http://localhost:8500/User/all-products?page=${currentPage}`;
                
                const response = await axios.get(url, {
                    headers: token ? { "Authorization": `Bearer ${token}` } : {}
                }); 

                if (response.data && response.data.products) {
                    setProducts(response.data.products);
                    setTotalPages(response.data.totalPages || 1);
                } else {
                    setProducts([]);
                }
                setLoading(false);
            } catch (error) {
                console.error("Error fetching products:", error);
                setProducts([]);
                setLoading(false);
            }
        };
        fetchProducts();
    }, [currentPage, isLoggedIn]); 

    // --- FETCH CART & FAVORITES ON INITIAL LOAD ---
    useEffect(() => {
        const fetchUserData = async () => {
            if (!isLoggedIn) return;

            try {
                const token = localStorage.getItem("token");
                
                const cartRes = await axios.get("http://localhost:8500/User/my-cart", {
                    headers: { "Authorization": `Bearer ${token}` }
                });
                if (cartRes.data && cartRes.data.cart) {
                    setCart(cartRes.data.cart);
                }

                const favRes = await axios.get("http://localhost:8500/User/favorites", {
                    headers: { "Authorization": `Bearer ${token}` }
                });
                if (favRes.data && favRes.data.favorites) {
                    setFavorites(favRes.data.favorites);
                }

            } catch (error) {
                console.error("Error fetching user data:", error);
            }
        };
        fetchUserData();
    }, [isLoggedIn]); 

    // --- FAVORITES TOGGLE API ACTION ---
    const handleToggleFavorite = async (productId) => {
        if (!isLoggedIn) {
             setIsLoginModalOpen(true); 
             return;
        }

        try {
            const token = localStorage.getItem("token");
            const response = await axios.post("http://localhost:8500/User/favorites/toggle", 
                { productId },
                { headers: { "Authorization": `Bearer ${token}` } }
            );
            setFavorites(response.data.favorites);
        } catch (error) {
            console.error("Error toggling favorite:", error);
            alert("Failed to update favorites");
        }
    };

    const isProductFavorited = (productId) => {
        return favorites.some(fav => fav._id === productId);
    };

    // --- FETCH MY ORDERS ---
    const fetchMyOrders = async () => {
        if (!isLoggedIn) {
           setIsLoginModalOpen(true); 
           return;
        }

        try {
            const token = localStorage.getItem("token");
            const response = await axios.get("http://localhost:8500/User/my-orders", {
                headers: { "Authorization": `Bearer ${token}` }
            });
            setMyOrders(response.data.orders);
            setIsOrdersModalOpen(true);
            setIsProfileOpen(false); 
        } catch (error) {
            console.error("Error fetching orders:", error);
            alert("Failed to fetch orders.");
        }
    };

    // --- CART ACTIONS ---
    const handleAddToCart = async (product, quantity = 1) => {
        if (!isLoggedIn) {
            setIsLoginModalOpen(true); 
            return;
        }

        const existingItem = cart.find(item => item.product._id === product._id);
        const currentQtyInCart = existingItem ? existingItem.quantity : 0;
        
        if (currentQtyInCart + quantity > product.qty) {
            alert(`Sorry, you can't add more. Only ${product.qty} units are available in stock!`);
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
        if (itemInCart && newQuantity > itemInCart.product.qty) {
            alert(`Maximum stock reached! Only ${itemInCart.product.qty} units available.`);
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

    // --- LOGOUT ---
    function Logout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setIsLoggedIn(false); 
        setCart([]); 
        setFavorites([]);
        setMyOrders([]);
        setIsProfileOpen(false); 
        alert("Logout Successfully");
    }

    // --- UTILS & HANDLERS ---
    const paginate = (pageNumber) => setCurrentPage(pageNumber);
    const totalCartItems = cart.length;
    const cartTotalPrice = cart.reduce((total, item) => total + (item.product?.price || 0) * item.quantity, 0);
    const totalFavorites = favorites.length;

    const handleOpenCart = () => {
        if (!isLoggedIn) {
            setIsLoginModalOpen(true); 
            return;
        }
        setIsCartOpen(true);
    };

    const handleOpenFavorites = () => {
        if (!isLoggedIn) { 
            setIsLoginModalOpen(true); 
            return;
        }
        setIsFavoritesModalOpen(true);
    };

    // --- CATEGORY CLICK HANDLER ---
    const handleCategoryClick = (e, categoryName) => {
        e.preventDefault();

        if (categoryName) {
            navigate(`/products/${categoryName}`); 
        } else {
            navigate('/buyerDashboard'); 
        }
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="buyer-dashboard-wrapper">
            
            {/* --- MODALS --- */}
            <ProductDetailsModal 
                product={selectedProduct} 
                onClose={() => setSelectedProduct(null)} 
                onAddToCart={handleAddToCart} 
            />
            
            <OrderDetailsModal 
                isOpen={isOrdersModalOpen} 
                onClose={() => setIsOrdersModalOpen(false)} 
                orders={myOrders} 
            />
            
            <FavoritesModal 
                isOpen={isFavoritesModalOpen} 
                onClose={() => setIsFavoritesModalOpen(false)} 
                favorites={favorites} 
                onRemove={handleToggleFavorite} 
                onAddToCart={handleAddToCart} 
            />

            {/* --- SEPARATED NAVBAR COMPONENT --- */}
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

            <CartDrawer 
                isOpen={isCartOpen} 
                onClose={() => setIsCartOpen(false)} 
                cartItems={cart} 
                totalItems={totalCartItems} 
                totalPrice={cartTotalPrice} 
                onUpdateQuantity={updateQuantity} 
                onRemoveItem={removeFromCart} 
            />

            <div id="home">
                <Hero/>
            </div>
            
            <div id="categories">
                <Categories/>
            </div>

            <div id="products" className="buyer-main-area">
                <div className="buyer-header-text">
                    <h1>Explore Products</h1>
                </div>

                {loading ? (
                    <p style={{ textAlign: "center", fontSize: "1.2rem", fontWeight: "bold" }}>Loading products...</p>
                ) : products.length === 0 ? (
                    <p style={{ textAlign: "center", fontSize: "1.2rem" }}>No products found.</p>
                ) : (
                    <>
                        <div className="buyer-product-grid">
                            {products.map((product) => {
                                const finalImageSrc = product.image ? `http://localhost:8500/${product.image}` : "https://via.placeholder.com/300x200";
                                const isFav = isProductFavorited(product._id);
                                const outOfStock = product.qty <= 0;

                                return (
                                    <div className="buyer-item-card" key={product._id}>
                                        
                                        <div className="buyer-card-img-wrap">
                                            <span className="product-category-badge">
                                                {product.category || "General"}
                                            </span>

                                            <img src={finalImageSrc} alt={product.title} />

                                            <div className="product-stock-badge">
                                                {outOfStock ? (
                                                    <span className="stock-sold-out">Sold Out</span>
                                                ) : (
                                                    <span className="stock-available">{product.qty} units</span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="buyer-card-info">
                                            <span className="product-brand">
                                                {product.companyName || "Brand Name"}
                                            </span>
                                            
                                            <h3 className="product-title" style={{
                                                display: '-webkit-box',
                                                WebkitLineClamp: 2,
                                                WebkitBoxOrient: 'vertical',
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                                lineHeight: '1.2em',    
                                                maxHeight: '2.4em',   
                                                marginBottom: '10px'
                                            }}>
                                                {product.title}
                                            </h3>
                                            
                                            <h2 className="product-price">Rs {product.price}</h2>
                                        </div>

                                        <div className="buyer-card-bottom-bar">
                                            <button 
                                                className="btn-fav" 
                                                onClick={() => handleToggleFavorite(product._id)}
                                            >
                                                {isFav ? (
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="#212121" viewBox="0 0 16 16">
                                                        <path fillRule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"/>
                                                    </svg>
                                                ) : (
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="transparent" stroke="#333" strokeWidth="1.2" viewBox="0 0 16 16">
                                                        <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01L8 2.748zM8 15C-7.333 4.868 3.279-3.04 8 1.066c4.722-4.106 15.333 3.802 8 13.934z"/>
                                                    </svg>
                                                )}
                                            </button>

                                            <button 
                                                className="btn-cart" 
                                                onClick={() => handleAddToCart(product, 1)} 
                                                disabled={cartLoading || outOfStock}
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="white" viewBox="0 0 16 16">
                                                    <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z"/>
                                                </svg>
                                            </button>

                                            <button 
                                                className="btn-buy" 
                                                onClick={() => isLoggedIn ? setSelectedProduct(product) : setIsLoginModalOpen(true)} 
                                                disabled={outOfStock}
                                            >
                                                {outOfStock ? "Sold Out" : "Buy Now"}
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* 👇 PAGINATION CONTROLS 👇 */}
                        {totalPages > 1 && (
                            <div className="pagination-container">
                                <div className="pagination-buttons">
                                    
                                    {/* Previous Button */}
                                    <button 
                                        className="page-btn"
                                        onClick={() => paginate(currentPage - 1)} 
                                        disabled={currentPage === 1}
                                    >
                                        ← Prev
                                    </button>

                                    {/* Dynamic Page Numbers (1, 2, 3...) */}
                                    {[...Array(totalPages)].map((_, index) => {
                                        const pageNumber = index + 1;
                                        return (
                                            <button 
                                                key={pageNumber} 
                                                onClick={() => paginate(pageNumber)} 
                                                className={`page-btn ${currentPage === pageNumber ? 'active' : ''}`}
                                            >
                                                {pageNumber}
                                            </button>
                                        );
                                    })}

                                    {/* Next Button */}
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
                )}
            </div>
            
            <div>
                <Features/>
            </div>
            
            <div id="contact">
                <Footer/>
            </div>

            {/* --- SLIDE-IN LOGIN MODAL --- */}
            <LoginModal
                isOpen={isLoginModalOpen} 
                onClose={() => setIsLoginModalOpen(false)} 
                onOpenSignup={() => {
                    setIsLoginModalOpen(false);  
                    setIsSignupModalOpen(true);  
                }} 
            />

            {/* --- SLIDE-IN SIGNUP MODAL --- */}
            <SignupModal 
                isOpen={isSignupModalOpen} 
                onClose={() => setIsSignupModalOpen(false)} 
                onOpenLogin={() => {
                    setIsSignupModalOpen(false); 
                    setIsLoginModalOpen(true);   
                }}
            />

            {/* ====== NEW SEPARATED PROFILE DRAWER COMPONENT ====== */}
            <ProfileDrawer 
                isOpen={isProfileOpen} 
                onClose={() => setIsProfileOpen(false)} 
                userEmail={userEmail} 
                onViewOrders={fetchMyOrders} 
                onLogout={Logout} 
            />

        </div>
    );
}

export default BuyerDashboard;