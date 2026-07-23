import { useState } from "react";
import "./ProductDetailsModal.css";

function ProductDetailsModal({ product, onClose, onAddToCart }) {
    const [quantity, setQuantity] = useState(1);

    if (!product) return null;

    const finalImageSrc = product.image ? `http://localhost:8500/${product.image}` : "https://via.placeholder.com/400x400";

    const handleIncrement = () => {
        // Agar product.qty mojood hai toh use karein, warna stock
        const maxStock = product.qty || product.stock || 10;
        if (quantity < maxStock) {
            setQuantity(quantity + 1);
        }
    };

    const handleDecrement = () => {
        if (quantity > 1) setQuantity(quantity - 1);
    };

    const handleAddClick = () => {
        onAddToCart(product, quantity);
        onClose(); 
    };

    return (
        <div className="pd-modal-overlay">
            <div className="pd-modal-content">
                <button className="pd-close-btn" onClick={onClose}>✖</button>
                
                <div className="pd-grid">
                    {/* LEFT: Image */}
                    <div className="pd-image-section">
                        <img src={finalImageSrc} alt={product.title} />
                    </div>

                    {/* CENTER: Product Info */}
                    <div className="pd-info-section">
                        <h2 className="pd-title">{product.title}</h2>
                        
                        {/* --- NAYA: Description yahan add ki gayi hai --- */}
                        {product.description && (
                            <p className="pd-description">{product.description}</p>
                        )}
                        
                        <div className="pd-rating">
                            ⭐⭐⭐⭐⭐ <span className="pd-reviews">4.9 | 1689 Reviews | 10,000+ sold</span>
                        </div>

                        <div className="pd-price-box">
                            <div className="pd-bundle-header">
                                <strong>Bundle deals</strong>
                                🛒
                            </div>
                            <div className="pd-price-body">
                                <span className="pd-currency">PKR</span>
                                <span className="pd-amount">{product.price}</span>
                                <span className="pd-badge">New shopper only</span>
                            </div>
                            <p className="pd-tax-info">Tax excluded, add at checkout if applicable</p>
                        </div>

                        <div className="pd-bundle-selection">
                            <p><strong>Bundle:</strong> Default</p>
                            <div className="pd-bundle-img-box active">
                                <img src={finalImageSrc} alt="bundle" />
                            </div>
                        </div>
                    </div>

                    {/* RIGHT: Action & Shipping Box */}
                    <div className="pd-action-section">
                        <div className="pd-trust-badge">
                            <span className="pd-choice">Choice</span> 
                            <span className="pd-commit">Marketplace commitment</span>
                        </div>

                        <ul className="pd-perks">
                            <li>
                                <strong>🚚 Free shipping</strong>
                                <p>Delivery: 3 - 5 Business Days</p>
                            </li>
                            <li>
                                <strong>🔄 Return & refund policy</strong>
                            </li>
                            <li>
                                <strong>🛡️ Security & Privacy</strong>
                                <p>Safe payments. We protect your privacy.</p>
                            </li>
                        </ul>

                        <div className="pd-quantity-area">
                            <p><strong>Quantity</strong></p>
                            <div className="pd-qty-selector">
                                <button onClick={handleDecrement}>-</button>
                                <span>{quantity}</span>
                                <button onClick={handleIncrement}>+</button>
                            </div>
                            <p className="pd-max-qty">Max. {product.qty || product.stock || 10} pcs/shopper</p>
                        </div>

                        <button 
                            className="pd-add-btn" 
                            onClick={handleAddClick}
                            disabled={(product.qty || product.stock) <= 0}
                            style={{ opacity: (product.qty || product.stock) <= 0 ? 0.5 : 1 }}
                        >
                            {(product.qty || product.stock) <= 0 ? "Out of Stock" : "Add to my picks"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductDetailsModal;