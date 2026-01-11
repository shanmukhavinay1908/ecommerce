import { Link } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Search } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { getCartCount } = useCart();
    const { isAuthenticated, user, logout } = useAuth();
    const cartCount = getCartCount();

    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-content">
                    <Link to="/" className="navbar-brand">
                        <span className="brand-icon">🎁</span>
                        <span className="brand-text">CustomGifts</span>
                    </Link>

                    <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
                        <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                            Home
                        </Link>
                        <Link to="/products" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                            Products
                        </Link>
                        <Link to="/products?category=mugs" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                            Categories
                        </Link>
                    </div>

                    <div className="navbar-actions">
                        <button className="icon-btn search-btn">
                            <Search size={20} />
                        </button>

                        <Link to="/cart" className="icon-btn cart-btn">
                            <ShoppingCart size={20} />
                            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                        </Link>

                        {isAuthenticated ? (
                            <div className="user-menu">
                                <Link to="/dashboard" className="icon-btn">
                                    <User size={20} />
                                </Link>
                                <div className="user-dropdown">
                                    <Link to="/dashboard">Dashboard</Link>
                                    <button onClick={logout}>Logout</button>
                                </div>
                            </div>
                        ) : (
                            <Link to="/login" className="btn btn-primary btn-sm">
                                Login
                            </Link>
                        )}

                        <button
                            className="mobile-menu-btn"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
