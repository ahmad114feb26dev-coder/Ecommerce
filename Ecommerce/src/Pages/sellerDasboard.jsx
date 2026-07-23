import { useState, useEffect } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import axios from "axios";
import "./sellerDashboard.css";
import Product from "./Product";

function SellerDashboard() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [products, setProducts] = useState([]);
    const [refreshTrigger, setRefreshTrigger] = useState(0); 
    const [editingProduct, setEditingProduct] = useState(null);

    // --- Orders State ---
    const [orders, setOrders] = useState([]);
    const [isOrdersOpen, setIsOrdersOpen] = useState(false); 

    // Pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    // --- Fetch Seller Orders ---
    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const currentToken = localStorage.getItem("token");
                if (!currentToken) return;

                const response = await axios.get("http://localhost:8500/User/seller-orders", {
                    headers: { "Authorization": `Bearer ${currentToken}` }
                });
                
                if (response.data && response.data.success) {
                    setOrders(response.data.orders);
                }
            } catch (error) {
                console.error("Error fetching seller orders:", error);
            }
        };

        fetchOrders();
    }, [refreshTrigger]); 

    // --- Handle Status Change ---
    const handleStatusChange = async (orderId, newStatus) => {
        try {
            const currentToken = localStorage.getItem("token");
            
            await axios.put(`http://localhost:8500/User/order/status/${orderId}`, 
                { status: newStatus },
                { headers: { "Authorization": `Bearer ${currentToken}` } }
            );

            setOrders(orders.map(order => 
                order._id === orderId ? { ...order, orderStatus: newStatus } : order
            ));

            alert(`Order status updated to: ${newStatus}`);
        } catch (error) {
            console.error("Error updating status:", error);
            alert("Failed to update status. Please try again.");
        }
    };

    // --- FETCH PRODUCTS ---
    useEffect(() => {
        const loadDataForTable = async () => {
            try {
                const currentToken = localStorage.getItem("token");
                if (!currentToken) return;

                const response = await axios.get(`http://localhost:8500/User/cart?page=${currentPage}`, {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${currentToken}` 
                    }
                });
                
                if (response.data && response.data.success) {
                    setProducts(response.data.products); 
                    setTotalPages(response.data.totalPages); 
                } 
                else if (Array.isArray(response.data)) {
                    setProducts(response.data); 
                } else if (response.data && Array.isArray(response.data.products)) {
                    setProducts(response.data.products);
                } else {
                    setProducts([]);
                }
            } catch (error) {
                console.error("Error fetching data:", error.response?.data || error.message);
            }
        };

        loadDataForTable();
    }, [refreshTrigger, currentPage]);

    // PAGINATION LOGIC
    const handleNextPage = () => { if (currentPage < totalPages) setCurrentPage(currentPage + 1); };
    const handlePrevPage = () => { if (currentPage > 1) setCurrentPage(currentPage - 1); };

    // --- DELETE PRODUCT BY ID (Permanent Delete from Database) ---
    const handleDelete = async (productId) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this product?");
        if (!confirmDelete) return;

        try {
            const currentToken = localStorage.getItem("token");
            
            await axios.delete(`http://localhost:8500/User/cart/${productId}`, {
                headers: { "Authorization": `Bearer ${currentToken}` }
            });

            alert("Product deleted successfully from database!");
            setRefreshTrigger(prev => prev + 1); 
        } catch (error) {
            console.error("Error deleting product:", error);
            alert("Failed to delete product from database.");
        }
    };

    // EDIT PRODUCT
    const handleEdit = (product) => {
        setEditingProduct(product); 
        setIsFormOpen(true);      
    };

    if (!token) return <Navigate to="/" replace />;

    function Logout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        alert("Logout Successfully");
        navigate("/", { replace: true });
    }

    const toggleForm = () => {
        setIsFormOpen(!isFormOpen);
        if (isFormOpen) setEditingProduct(null);
    };

    const handleFormSuccess = () => {
        setRefreshTrigger(prev => prev + 1);
        setIsFormOpen(false);
        setEditingProduct(null);
        setCurrentPage(1);
    };

    const totalOrders = orders.length;

    return (
        <div className="dashboard dark-theme">
            
            {/* --- NAVBAR --- */}
            <div className="navbar">
                <div className="logo-section">
                    <h2 className="logo-text">ECOMM MERCHANT</h2>
                    <span className="badge-seller">Seller Mode</span>
                </div>
                
                <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                    <div className="orders-icon-wrapper" onClick={() => setIsOrdersOpen(true)} style={{ position: "relative", cursor: "pointer", color: "white" }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2zM8 1.918l-.797.161A4.002 4.002 0 0 0 4 6c0 .628-.134 2.197-.459 3.742-.16.767-.376 1.566-.663 2.258h10.244c-.287-.692-.502-1.49-.663-2.258C12.134 8.197 12 6.628 12 6a4.002 4.002 0 0 0-3.203-3.92L8 1.917zM14.22 12c.223.447.481.801.78 1H1c.299-.199.557-.553.78-1C2.68 10.2 3 6.88 3 6c0-2.42 1.72-4.44 4.005-4.901a1 1 0 1 1 1.99 0A5.002 5.002 0 0 1 13 6c0 .88.32 4.2 1.22 6z"/>
                        </svg>
                        {totalOrders > 0 && <span className="order-badge">{totalOrders}</span>}
                    </div>
                    <button className="logoutBtn" onClick={Logout}>Logout</button>
                </div>
            </div>

            {/* --- ORDERS SIDE DRAWER --- */}
            <div className={`orders-drawer ${isOrdersOpen ? "open" : ""}`}>
                <div className="orders-header">
                    <h2>Received Orders ({totalOrders})</h2>
                    <button className="close-btn" onClick={() => setIsOrdersOpen(false)}>✖</button>
                </div>
                
                <div className="orders-list">
                    {orders.length === 0 ? (
                        <p style={{ textAlign: "center", color: "#888", marginTop: "50px" }}>No orders yet.</p>
                    ) : (
                        orders.map(order => (
                            <div className="order-card" key={order._id}>
                                
                                <div className="order-card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span className="order-date">{new Date(order.date).toLocaleDateString()}</span>
                                    
                                    <select 
                                        className={`status-dropdown ${order.orderStatus?.toLowerCase() === 'delivered' ? 'status-delivered' : 'status-pending'}`}
                                        value={order.orderStatus || 'Pending'}
                                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="Processing">Processing</option>
                                        <option value="Shipped">Shipped</option>
                                        <option value="Delivered">Delivered</option>
                                        <option value="Cancelled">Cancelled</option>
                                    </select>
                                </div>

                                <div className="order-buyer-info">
                                    <p><strong>Buyer:</strong> {order.shippingDetails.fullName}</p>
                                    <p><strong>Address:</strong> {order.shippingDetails.address}, {order.shippingDetails.city}</p>
                                    <p><strong>Phone:</strong> {order.shippingDetails.phone}</p>
                                </div>
                                <div className="order-items">
                                    <h4>Products to Ship:</h4>
                                    {order.items.map(item => (
                                        <div className="order-item-row" key={item._id}>
                                            <img src={item.product?.image ? `http://localhost:8500/${item.product.image}` : "https://via.placeholder.com/40"} alt="" />
                                            <div className="oi-details">
                                                <p className="oi-title">{item.product?.title}</p>
                                                <p className="oi-qty">Qty: {item.quantity} | Price: ${item.price}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
            {isOrdersOpen && <div className="overlay" onClick={() => setIsOrdersOpen(false)}></div>}

            {/* --- MAIN CONTENT --- */}
            <div className="content">
                <div className="header-section">
                    <div>
                        <h1>Seller Dashboard</h1>
                        <p className="subtitle">Manage your catalog inventories, SKUs, and distribution analytics.</p>
                    </div>
                    <button className="addBtn" onClick={toggleForm}>+ Add New Product</button>
                </div>

                <div className="inventory-section">
                    <div className="inventory-header">
                        <h3>Active Inventory Catalog</h3>
                        <span className="total-items">Page {currentPage} of {totalPages || 1}</span>
                    </div>

                    <div className="table-container">
                        <table className="inventory-table">
                            <thead>
                                <tr>
                                    <th>PRODUCT DETAILS</th>
                                    <th>CATEGORY</th>
                                    <th>PRICE UNIT</th>
                                    <th>STOCK REMAINING</th>
                                    <th>ACTIONS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" style={{ textAlign: "center", padding: "20px", color: "#888" }}>No products found.</td>
                                    </tr>
                                ) : (
                                    products.map((product) => (
                                        <tr key={product._id}> 
                                            <td className="product-details">
                                                <img src={product.image ? `http://localhost:8500/${product.image}` : "https://via.placeholder.com/45"} alt="" className="product-img" />
                                                <span className="product-name">{product.title || "No Title"}</span>
                                            </td>
                                            <td><span className="badge category-badge">{product.category || "Uncategorized"}</span></td>
                                            <td className="price-text">${Number(product.price || 0).toFixed(2)}</td>
                                            
                                            <td>
                                                {product.qty <= 0 ? (
                                                    <span className="badge stock-badge" style={{ backgroundColor: '#ff4d4f', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '20px', fontWeight: 'bold' }}>
                                                        Sold Out
                                                    </span>
                                                ) : (
                                                    <span className={`badge stock-badge ${(product.qty || 0) > 20 ? 'stock-high' : 'stock-low'}`}>
                                                        {product.qty || 0} units
                                                    </span>
                                                )}
                                            </td>

                                            <td>
                                                <div className="action-buttons">
                                                    <button className="edit-btn" onClick={() => handleEdit(product)}>Edit</button>
                                                    <button className="delete-btn" onClick={() => handleDelete(product._id)}>Delete</button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination Controls */}
                    {totalPages > 1 && (
                        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginTop: "20px", gap: "15px" }}>
                            <button onClick={handlePrevPage} disabled={currentPage === 1} style={{ padding: "8px 16px", cursor: currentPage === 1 ? "not-allowed" : "pointer", backgroundColor: currentPage === 1 ? "#333" : "#f0b90b", color: currentPage === 1 ? "#777" : "#000", border: "none", borderRadius: "5px", fontWeight: "bold" }}>← Previous</button>
                            <span style={{ color: "#fff", fontWeight: "bold" }}>Page {currentPage} of {totalPages}</span>
                            <button onClick={handleNextPage} disabled={currentPage === totalPages} style={{ padding: "8px 16px", cursor: currentPage === totalPages ? "not-allowed" : "pointer", backgroundColor: currentPage === totalPages ? "#333" : "#f0b90b", color: currentPage === totalPages ? "#777" : "#000", border: "none", borderRadius: "5px", fontWeight: "bold" }}>Next →</button>
                        </div>
                    )}
                </div>
            </div>

            {/* --- ADD/EDIT PRODUCT FORM DRAWER --- */}
            <div className={`side-form ${isFormOpen ? "open" : ""}`}>
                <div className="form-header">
                    <h2>{editingProduct ? "Edit Product" : "Add New Product"}</h2>
                    <button className="close-btn" onClick={toggleForm}>X</button>
                </div>
                <div className="product-wrapper">
                    <Product refreshData={handleFormSuccess} editingProduct={editingProduct} />
                </div>
            </div>
            {isFormOpen && <div className="overlay" onClick={toggleForm}></div>}
        </div>
    );
}

export default SellerDashboard;