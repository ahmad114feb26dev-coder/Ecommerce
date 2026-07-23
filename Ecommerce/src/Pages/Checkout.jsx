import  { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./checkout.css";

function Checkout() {
    const navigate = useNavigate();
    
    // States
    const [cartItems, setCartItems] = useState([]);
    const [totalPrice, setTotalPrice] = useState(0);
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false); // Button disable karne k liye jab order place ho raha ho

    // Form data state
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        zipCode: "",
        paymentMethod: "Cash on Delivery"
    });

    // 1. Page load hoty hi cart items mangwayein
    useEffect(() => {
        const fetchCartData = async () => {
            try {
                const token = localStorage.getItem("token");
                if (!token) {
                    navigate("/", { replace: true });
                    return;
                }

                const response = await axios.get("http://localhost:8500/User/my-cart", {
                    headers: { "Authorization": `Bearer ${token}` }
                });
                
                if (response.data && response.data.cart) {
                    const items = response.data.cart;
                    setCartItems(items);
                    
                    // Total calculate karein
                    const total = items.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0);
                    setTotalPrice(total);
                }
                setLoading(false);
            } catch (error) {
                console.error("Error fetching cart for checkout:", error);
                setLoading(false);
            }
        };

        fetchCartData();
    }, [navigate]);

    // 2. Input fields handle karne ka function
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // 3. Place Order Submit function
    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        
        if (cartItems.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        try {
            setIsSubmitting(true);

            // Data ko Naye Order Schema ke mutabiq set karein
            const orderPayload = {
                shippingDetails: formData,
                paymentMethod: formData.paymentMethod,
                totalAmount: totalPrice,
                
                // Items me product id, sellerId, quantity aur price bhejein
                items: cartItems.map(item => ({
                    product: item.product._id,
                    // Aapke product model mein jo owner/seller ki ID hai (userId, sellerId ya createdBy)
                    sellerId: item.product.userId || item.product.sellerId || item.product.createdBy, 
                    quantity: item.quantity,
                    price: item.product.price
                }))
            };

            const token = localStorage.getItem("token");

            // Backend API (jo abhi humne controller mein banayi hai) par data bhejein
            const response = await axios.post("http://localhost:8500/User/order", orderPayload, {
                headers: { "Authorization": `Bearer ${token}` }
            });

            if(response.data.success) {
                alert("Order Placed Successfully! Your cart is now empty.");
                // Order place honay k baad wapis dashboard par bhej dein
                navigate("/buyerDashboard", { replace: true });
            }

        } catch (error) {
            console.error("Checkout Error:", error);
            alert("Failed to place order. Please try again.");
            setIsSubmitting(false);
        }
    };

    if (loading) {
        return <div className="checkout-loading"><h2>Loading Checkout...</h2></div>;
    }

    return (
        <div className="checkout-page-container">
            <div className="checkout-header">
                <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
                <h2>Secure Checkout</h2>
            </div>

            {/* --- TOP: ORDER SUMMARY --- */}
            <div className="checkout-summary-section">
                <h3>Order Summary ({cartItems.length} items)</h3>
                
                {cartItems.length === 0 ? (
                    <p>No items in cart.</p>
                ) : (
                    <div className="checkout-items-list">
                        {cartItems.map((item) => (
                            <div className="checkout-item" key={item._id}>
                                <img 
                                    src={item.product?.image ? `http://localhost:8500/${item.product.image}` : "https://via.placeholder.com/80"} 
                                    alt={item.product?.title || "Item"} 
                                />
                                <div className="checkout-item-info">
                                    <h4>{item.product?.title || "Unknown Item"}</h4>
                                    <p>Qty: {item.quantity}</p>
                                </div>
                                <div className="checkout-item-price">
                                    ${((item.product?.price || 0) * item.quantity).toFixed(2)}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                
                <div className="checkout-total-box">
                    <span>Grand Total:</span>
                    <span className="total-amount">${totalPrice.toFixed(2)}</span>
                </div>
            </div>

            {/* --- BOTTOM: SHIPPING FORM --- */}
            <div className="checkout-form-section">
                <h3>Shipping Details</h3>
                <form onSubmit={handlePlaceOrder} className="shipping-form">
                    
                    <div className="form-row">
                        <div className="input-group">
                            <label>Full Name *</label>
                            <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required placeholder="John Doe" />
                        </div>
                        <div className="input-group">
                            <label>Email Address *</label>
                            <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="john@example.com" />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="input-group">
                            <label>Phone Number *</label>
                            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required placeholder="+1 234 567 890" />
                        </div>
                    </div>

                    <div className="input-group full-width">
                        <label>Complete Address *</label>
                        <input type="text" name="address" value={formData.address} onChange={handleChange} required placeholder="House No, Street, Landmark" />
                    </div>

                    <div className="form-row">
                        <div className="input-group">
                            <label>City *</label>
                            <input type="text" name="city" value={formData.city} onChange={handleChange} required placeholder="Lahore" />
                        </div>
                        <div className="input-group">
                            <label>Zip Code *</label>
                            <input type="text" name="zipCode" value={formData.zipCode} onChange={handleChange} required placeholder="54000" />
                        </div>
                    </div>

                    <div className="input-group full-width payment-group">
                        <label>Payment Method</label>
                        <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange}>
                            <option value="Cash on Delivery">Cash on Delivery (COD)</option>
                            <option value="Credit/Debit Card" disabled>Credit/Debit Card (Coming Soon)</option>
                        </select>
                    </div>

                    <button type="submit" className="place-order-btn" disabled={isSubmitting}>
                        {isSubmitting ? "Placing Order..." : `Place Order ($${totalPrice.toFixed(2)})`}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Checkout;