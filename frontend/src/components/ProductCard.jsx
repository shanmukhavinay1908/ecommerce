import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const discount = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    const handleAddToCart = (e) => {
        e.preventDefault();
        addToCart(product);
    };

    return (
        <Link to={`/product/${product.id}`} className="product-card">
            <div className="product-image">
                <span className="product-emoji">{product.image}</span>
                {discount > 0 && (
                    <span className="discount-badge">-{discount}%</span>
                )}
                {product.customizable && (
                    <span className="custom-badge">Customizable</span>
                )}
            </div>

            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>

                <div className="product-rating">
                    <Star size={14} fill="currentColor" />
                    <span>{product.rating}</span>
                    <span className="reviews-count">({product.reviews})</span>
                </div>

                <div className="product-price">
                    <span className="current-price">₹{product.price}</span>
                    {product.originalPrice && (
                        <span className="original-price">₹{product.originalPrice}</span>
                    )}
                </div>

                <button
                    className="add-to-cart-btn"
                    onClick={handleAddToCart}
                >
                    <ShoppingCart size={18} />
                    Add to Cart
                </button>
            </div>
        </Link>
    );
};

export default ProductCard;
