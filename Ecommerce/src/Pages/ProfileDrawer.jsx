

function ProfileDrawer({ isOpen, onClose, userEmail, onViewOrders, onLogout }) {
    return (
        <>
            {/* Drawer Overlay */}
            {isOpen && (
                <div 
                    className="profile-drawer-overlay"
                    onClick={onClose}
                ></div>
            )}

            {/* The Side Drawer */}
            <div className={`profile-drawer-container ${isOpen ? 'open' : 'closed'}`}>
                <div className="profile-drawer-header">
                    <h3 className="profile-drawer-title">My Profile</h3>
                    <button className="profile-drawer-close" onClick={onClose}>&times;</button>
                </div>

                <div className="profile-user-info">
                    <div className="profile-avatar">
                        {userEmail ? userEmail.charAt(0).toUpperCase() : 'U'}
                    </div>
                    <p className="profile-email">{userEmail}</p>
                </div>

                <div className="profile-actions">
                    <button onClick={onViewOrders} className="profile-action-btn view-orders-btn">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M10.854 8.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 0 1 .708-.708L7.5 10.793l2.646-2.647a.5.5 0 0 1 .708 0z"/>
                            <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5z"/>
                        </svg>
                        View Orders
                    </button>
                    <button onClick={onLogout} className="profile-action-btn logout-btn">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                            <path fillRule="evenodd" d="M10 12.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 1 0v-2A1.5 1.5 0 0 0 9.5 2h-8A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-2a.5.5 0 0 0-1 0v2z"/>
                            <path fillRule="evenodd" d="M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 7.5H5.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708l3-3z"/>
                        </svg>
                        Logout
                    </button>
                </div>
            </div>
        </>
    );
}

export default ProfileDrawer;