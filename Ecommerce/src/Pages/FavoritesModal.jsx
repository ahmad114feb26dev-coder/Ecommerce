

function FavoritesModal({ isOpen, onClose, favorites, onRemove, onAddToCart }) {
    if (!isOpen) return null;

    return (
        <div style={overlayStyle}>
            <div style={modalStyle}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', paddingBottom: '10px', marginBottom: '15px' }}>
                    <h2 style={{ margin: 0 }}>My Favorites</h2>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}>&times;</button>
                </div>

                {favorites.length === 0 ? (
                    <p>You have no favorite items yet.</p>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxHeight: '60vh', overflowY: 'auto' }}>
                        {favorites.map((product) => (
                            <div key={product._id} style={{ display: 'flex', gap: '15px', alignItems: 'center', border: '1px solid #eee', padding: '10px', borderRadius: '8px' }}>
                                <img 
                                    src={product.image ? `http://localhost:8500/${product.image}` : "https://via.placeholder.com/100"} 
                                    alt={product.title} 
                                    style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '5px' }} 
                                />
                                <div style={{ flex: 1 }}>
                                    <h4 style={{ margin: '0 0 5px 0' }}>{product.title}</h4>
                                    <p style={{ margin: 0, color: '#ff6b00', fontWeight: 'bold' }}>${product.price}</p>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                    <button 
                                        onClick={() => onAddToCart(product, 1)}
                                        disabled={product.qty <= 0}
                                        style={{ padding: '5px 10px', backgroundColor: '#f0b90b', border: 'none', borderRadius: '4px', cursor: product.qty <= 0 ? 'not-allowed' : 'pointer' }}
                                    >
                                        Add to Cart
                                    </button>
                                    <button 
                                        onClick={() => onRemove(product._id)}
                                        style={{ padding: '5px 10px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

const overlayStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex',
    justifyContent: 'center', alignItems: 'center', zIndex: 9999
};

const modalStyle = {
    backgroundColor: 'white', padding: '20px', borderRadius: '10px',
    width: '90%', maxWidth: '500px', boxShadow: '0 5px 15px rgba(0,0,0,0.3)'
};

export default FavoritesModal;