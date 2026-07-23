import  { useState } from "react";
import "./nav.css"; // Path apne project structure ke hisab se theek kar lein

function Navbar({ 
    isLoggedIn, 
    totalCartItems, 
    totalFavorites, 
    handleCategoryClick, 
    handleOpenCart, 
    handleOpenFavorites, 
    setIsLoginModalOpen, 
    setIsSignupModalOpen, 
    setIsProfileOpen 
}) {
    // Dropdown state ab yahan Navbar ke andar hai
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    // Jab koi category select ho, to dropdown band karein aur parent function call karein
    const onCategorySelect = (e, categoryName) => {
        setIsDropdownOpen(false);
        handleCategoryClick(e, categoryName);
    };

    return (
        <div className="buyer-top-nav navbar">
            <div className="buyer-logo-box logo">
                <span className="buyer-logo-icon">S</span>
                <h2>Shop Ease</h2>
            </div>

            <div className="navLinks">
                <a href="#home" onClick={(e) => onCategorySelect(e, "")}>Home</a>

                {/* Categories Dropdown Wrapper */}
                <div className="category-dropdown-wrapper">
                    <a 
                        href="#categories" 
                        className="dropdown-trigger"
                        onClick={(e) => {
                            e.preventDefault(); 
                            setIsDropdownOpen(!isDropdownOpen); 
                        }}
                    >
                        Categories 
                        <svg style={{ marginLeft: '4px', transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: '0.3s' }} xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 16 16">
                            <path fillRule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"/>
                        </svg>
                    </a>

                    {/* Dropdown Menu Items */}
                    {isDropdownOpen && (
                        <div className="category-dropdown-menu">
                            <a href="#all" onClick={(e) => onCategorySelect(e, "")}>All Products</a>
                            <a href="#electronics" onClick={(e) => onCategorySelect(e, "electronics")}>Electronics</a>
                            <a href="#fashion" onClick={(e) => onCategorySelect(e, "fashion")}>Fashion</a>
                            <a href="#furniture" onClick={(e) => onCategorySelect(e, "furniture")}>Furniture</a>
                            <a href="#shoes" onClick={(e) => onCategorySelect(e, "shoes")}>Shoes</a>
                            <a href="#beauty" onClick={(e) => onCategorySelect(e, "beauty")}>Beauty</a>
                            <a href="#groceries" onClick={(e) => onCategorySelect(e, "groceries")}>Groceries</a>
                        </div>
                    )}
                </div>

                <a href="#products">Products</a>
                <a href="#contact">Contact</a>
            </div>
            
            <div className="buyer-nav-actions buttons">
                
                {/* Favorites Icon */}
                <div className="cart-icon-wrapper" onClick={handleOpenFavorites}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="white" viewBox="0 0 16 16">
                        <path fillRule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"/>
                    </svg>
                    {totalFavorites > 0 && isLoggedIn && <span className="cart-badge" style={{ backgroundColor: '#e74c3c' }}>{totalFavorites}</span>}
                </div>

                {/* Cart Icon */}
                <div className="cart-icon-wrapper" onClick={handleOpenCart}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="white" viewBox="0 0 16 16">
                      <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5zM3.102 4l1.313 7h8.17l1.313-7H3.102zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
                    </svg>
                    {totalCartItems > 0 && isLoggedIn && <span className="cart-badge" style={{ backgroundColor: '#ff6b00' }}>{totalCartItems}</span>}
                </div>
                
                {/* Conditional Rendering for Auth Buttons OR Profile Icon */}
                {isLoggedIn ? (
                    <div className="cart-icon-wrapper profile-icon-wrapper" onClick={() => setIsProfileOpen(true)}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="#ffc042" viewBox="0 0 16 16">
                          <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/>
                          <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"/>
                        </svg>
                    </div>
                ) : (
                    <div className="auth-buttons-wrapper">
                        <button className="buyer-login-btn" onClick={() => setIsLoginModalOpen(true)}>Login</button>
                        <button className="buyer-signup-btn" onClick={() => setIsSignupModalOpen(true)}>Sign Up</button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Navbar;