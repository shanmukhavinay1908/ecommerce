import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Package, User, MapPin, LogOut } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const mockOrders = [
        {
            id: 'ORD-001',
            date: '2026-01-10',
            total: 1180,
            status: 'Processing',
            items: 2
        },
        {
            id: 'ORD-002',
            date: '2026-01-05',
            total: 590,
            status: 'Delivered',
            items: 1
        }
    ];

    return (
        <div className="dashboard-page">
            <div className="container">
                <div className="dashboard-header">
                    <div>
                        <h1>Welcome back, {user?.name || 'User'}!</h1>
                        <p>Manage your orders and account settings</p>
                    </div>
                    <button onClick={handleLogout} className="btn btn-secondary">
                        <LogOut size={20} />
                        Logout
                    </button>
                </div>

                <div className="dashboard-grid">
                    {/* Stats Cards */}
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)' }}>
                            <Package size={24} />
                        </div>
                        <div className="stat-content">
                            <h3>Total Orders</h3>
                            <p className="stat-value">{mockOrders.length}</p>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)' }}>
                            <Package size={24} />
                        </div>
                        <div className="stat-content">
                            <h3>Completed</h3>
                            <p className="stat-value">{mockOrders.filter(o => o.status === 'Delivered').length}</p>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: 'rgba(245, 158, 11, 0.1)', color: 'var(--accent)' }}>
                            <Package size={24} />
                        </div>
                        <div className="stat-content">
                            <h3>Processing</h3>
                            <p className="stat-value">{mockOrders.filter(o => o.status === 'Processing').length}</p>
                        </div>
                    </div>
                </div>

                <div className="dashboard-content">
                    {/* Profile Section */}
                    <div className="dashboard-section">
                        <div className="section-header">
                            <h2>
                                <User size={24} />
                                Profile Information
                            </h2>
                        </div>
                        <div className="profile-info">
                            <div className="info-row">
                                <span className="info-label">Name:</span>
                                <span className="info-value">{user?.name || 'N/A'}</span>
                            </div>
                            <div className="info-row">
                                <span className="info-label">Email:</span>
                                <span className="info-value">{user?.email || 'N/A'}</span>
                            </div>
                            <div className="info-row">
                                <span className="info-label">Member Since:</span>
                                <span className="info-value">January 2026</span>
                            </div>
                        </div>
                    </div>

                    {/* Orders Section */}
                    <div className="dashboard-section">
                        <div className="section-header">
                            <h2>
                                <Package size={24} />
                                Recent Orders
                            </h2>
                        </div>
                        <div className="orders-list">
                            {mockOrders.map(order => (
                                <div key={order.id} className="order-card">
                                    <div className="order-header">
                                        <div>
                                            <h3>{order.id}</h3>
                                            <p className="order-date">{new Date(order.date).toLocaleDateString()}</p>
                                        </div>
                                        <span className={`order-status ${order.status.toLowerCase()}`}>
                                            {order.status}
                                        </span>
                                    </div>
                                    <div className="order-details">
                                        <span>{order.items} items</span>
                                        <span className="order-total">₹{order.total}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Addresses Section */}
                    <div className="dashboard-section">
                        <div className="section-header">
                            <h2>
                                <MapPin size={24} />
                                Saved Addresses
                            </h2>
                        </div>
                        <div className="addresses-list">
                            <div className="address-card">
                                <h4>Home</h4>
                                <p>123 Main Street, Apartment 4B</p>
                                <p>Mumbai, Maharashtra 400001</p>
                                <p>India</p>
                            </div>
                            <button className="btn btn-secondary add-address-btn">
                                + Add New Address
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
