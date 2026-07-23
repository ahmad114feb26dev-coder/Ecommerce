
import { useNavigate } from "react-router-dom"; // NAYA: react-router-dom se import kiya
import "./buyerDashboard.css"; // Agar aapne alag se cart ki CSS banayi hai tou uska path dein

function CartDrawer({ 
    isOpen, 
    onClose, 
    cartItems, 
    totalItems, 
    totalPrice, 
    onUpdateQuantity, 
    onRemoveItem 
}) {
    const navigate = useNavigate(); // NAYA: Navigation hook initialize kiya

    // NAYA: Checkout par redirect karne ka function
    const goToCheckOut = () => {
        onClose(); // Pehle drawer band karein
        navigate("/checkout"); // Phir checkout page par bhej dein
    };

    return (
        <>
            {/* CART BACKDROP */}
            {isOpen && <div className="cart-backdrop" onClick={onClose}></div>}
            
            {/* CART DRAWER */}
            <div className={`cart-drawer ${isOpen ? "open" : ""}`}>
                <div className="cart-drawer-header">
                    <h2>Your Cart ({totalItems})</h2>
                    <button className="close-cart-btn" onClick={onClose}>✖</button>
                </div>

                <div className="cart-items-container">
                    {cartItems.length === 0 ? (
                        <p className="empty-cart-msg">Your cart is empty.</p>
                    ) : (
                        cartItems.map((item) => (
                            <div className="cart-item" key={item._id}>
                                <img 
                                    src={item.product?.image ? `http://localhost:8500/${item.product.image}` : "https://via.placeholder.com/80"} 
                                    alt={item.product?.title || "Product"} 
                                />
                                <div className="cart-item-details">
                                    <h4>{item.product?.title || "Unknown Item"}</h4>
                                    <p className="cart-item-price">${item.product?.price || 0}</p>
                                    
                                    <div className="cart-qty-controls">
                                        <button onClick={() => onUpdateQuantity(item._id, item.quantity - 1)}>-</button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => onUpdateQuantity(item._id, item.quantity + 1)}>+</button>
                                    </div>
                                </div>
                                <button className="remove-item-btn" onClick={() => onRemoveItem(item._id)}>✖</button>
                            </div>
                        ))
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="cart-drawer-footer">
                        <div className="cart-total">
                            <span>Total:</span>
                            <span>${totalPrice.toFixed(2)}</span>
                        </div>
                        {/* UPDATE: Yahan onClick attribute add kiya gaya hai */}
                        <button className="checkout-btn" onClick={goToCheckOut}>
                            Proceed to Checkout
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}

export default CartDrawer;