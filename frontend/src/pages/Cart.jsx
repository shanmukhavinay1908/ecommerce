import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
    const navigate = useNavigate();

    if (cartItems.length === 0) {
        return (
            <div className="cart-page">
                <div className="container">
                    <div className="empty-state">
                        <div className="empty-state-icon">
                            <ShoppingBag size={80} />
                        </div>
                        <h2>Your cart is empty</h2>
                        <p>Add some amazing products to get started!</p>
                        <Link to="/products" className="btn btn-primary btn-lg">
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <div className="container">
                <h1 className="cart-title">Shopping Cart</h1>

                <div className="cart-layout">
                    <div className="cart-items">
                        {cartItems.map(item => (
                            <div key={item.id} className="cart-item">
                                <div className="cart-item-image">
                                    <span>{item.image}</span>
                                </div>

                                <div className="cart-item-details">
                                    <Link to={`/product/${item.id}`} className="cart-item-name">
                                        {item.name}
                                    </Link>
                                    <p className="cart-item-price">₹{item.price}</p>
                                </div>

                                <div className="cart-item-quantity">
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        className="quantity-btn"
                                    >
                                        <Minus size={16} />
                                    </button>
                                    <span className="quantity-value">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        className="quantity-btn"
                                    >
                                        <Plus size={16} />
                                    </button>
                                </div>

                                <div className="cart-item-total">
                                    ₹{item.price * item.quantity}
                                </div>

                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="cart-item-remove"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h2>Order Summary</h2>

                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>₹{getCartTotal()}</span>
                        </div>

                        <div className="summary-row">
                            <span>Shipping</span>
                            <span className="free-shipping">FREE</span>
                        </div>

                        <div className="summary-row">
                            <span>Tax (18%)</span>
                            <span>₹{Math.round(getCartTotal() * 0.18)}</span>
                        </div>

                        <div className="summary-divider"></div>

                        <div className="summary-row summary-total">
                            <span>Total</span>
                            <span>₹{Math.round(getCartTotal() * 1.18)}</span>
                        </div>

                        <button
                            className="btn btn-primary btn-lg checkout-btn"
                            onClick={() => navigate('/checkout')}
                        >
                            Proceed to Checkout
                        </button>

                        <Link to="/products" className="continue-shopping">
                            Continue Shopping
                        </Link>

                        <button
                            className="clear-cart-btn"
                            onClick={clearCart}
                        >
                            Clear Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
