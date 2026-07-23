
import './OrderDetailsModal.css'; // Nayi CSS file import kar rahe hain

function OrderDetailsModal({ isOpen, onClose, orders }) {
    if (!isOpen) return null;

    return (
        <div className="daraz-modal-overlay">
            <div className="daraz-modal-content">
                
                {/* Modal Header */}
                <div className="daraz-modal-header">
                    <h2>My Orders</h2>
                    <button className="daraz-close-btn" onClick={onClose}>✖</button>
                </div>
                
                {/* Modal Body */}
                <div className="daraz-modal-body">
                    {orders.length === 0 ? (
                        <div className="daraz-empty-orders">
                            <p>You haven't placed any orders yet.</p>
                        </div>
                    ) : (
                        orders.map(order => (
                            <div className="daraz-order-card" key={order._id}>
                                
                                {/* 1. Order Header (ID & Status) */}
                                <div className="daraz-order-header">
                                    <div className="daraz-order-id">
                                        Package / Order #{order._id.slice(-6).toUpperCase()}
                                    </div>
                                    <span className={`daraz-status badge-${order.orderStatus?.toLowerCase() || 'pending'}`}>
                                        {order.orderStatus || 'Pending'}
                                    </span>
                                </div>

                                {/* 2. Product Items List with Images */}
                                <div className="daraz-order-items">
                                    {order.items.map(item => (
                                        <div className="daraz-item-row" key={item._id}>
                                            <img 
                                                src={item.product?.image ? `http://localhost:8500/${item.product.image}` : "https://via.placeholder.com/80"} 
                                                alt={item.product?.title || "Product"} 
                                                className="daraz-item-img" 
                                            />
                                            <div className="daraz-item-details">
                                                <h4 className="daraz-item-title">{item.product?.title || "Product Unavailable"}</h4>
                                                <p className="daraz-item-seller">Seller: ECOMM Merchant</p>
                                                <div className="daraz-item-price-qty">
                                                    <span className="daraz-item-price">${item.price}</span>
                                                    <span className="daraz-item-qty">Qty: {item.quantity}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* 3. Shipping Information Box */}
                                {order.shippingDetails && (
                                    <div className="daraz-shipping-box">
                                        <h4>📍 Shipping Information</h4>
                                        <div className="shipping-text">
                                            <p><strong>{order.shippingDetails.fullName}</strong> <span className="ship-phone">({order.shippingDetails.phone})</span></p>
                                            <p>{order.shippingDetails.address}, {order.shippingDetails.city}</p>
                                            <p className="ship-method">Payment: {order.paymentMethod || "Cash on Delivery"}</p>
                                        </div>
                                    </div>
                                )}

                                {/* 4. Order Footer (Total Amount) */}
                                <div className="daraz-order-footer">
                                    <span className="total-text">Total Amount:</span>
                                    <span className="total-price">${order.totalAmount}</span>
                                </div>

                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

export default OrderDetailsModal;