import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, Heart, Share2 } from 'lucide-react';
import { useState } from 'react';
import { products } from '../data/mockData';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import './ProductDetail.css';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);

    const product = products.find(p => p.id === parseInt(id));
    const relatedProducts = products.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 4);

    if (!product) {
        return (
            <div className="container" style={{ paddingTop: '100px' }}>
                <div className="empty-state">
                    <div className="empty-state-icon">❌</div>
                    <h3>Product not found</h3>
                    <Link to="/products" className="btn btn-primary">
                        Back to Products
                    </Link>
                </div>
            </div>
        );
    }

    const handleAddToCart = () => {
        addToCart(product, quantity);
        navigate('/cart');
    };

    return (
        <div className="product-detail-page">
            <div className="container">
                <div className="product-detail-layout">
                    {/* Product Image */}
                    <div className="product-detail-image">
                        <span className="product-detail-emoji">{product.image}</span>
                        {product.customizable && (
                            <div className="customizable-badge">
                                ✨ Fully Customizable
                            </div>
                        )}
                    </div>

                    {/* Product Info */}
                    <div className="product-detail-info">
                        <div className="product-breadcrumb">
                            <Link to="/">Home</Link> / <Link to="/products">Products</Link> / {product.name}
                        </div>

                        <h1 className="product-detail-title">{product.name}</h1>

                        <div className="product-detail-rating">
                            <div className="rating-stars">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={20}
                                        fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                                    />
                                ))}
                            </div>
                            <span className="rating-text">{product.rating} ({product.reviews} reviews)</span>
                        </div>

                        <div className="product-detail-price">
                            <span className="current-price">₹{product.price}</span>
                            {product.originalPrice && (
                                <>
                                    <span className="original-price">₹{product.originalPrice}</span>
                                    <span className="discount-badge">
                                        Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                                    </span>
                                </>
                            )}
                        </div>

                        <p className="product-description">{product.description}</p>

                        <div className="product-features">
                            <div className="feature-item">
                                <span className="feature-icon">✓</span>
                                <span>High Quality Materials</span>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon">✓</span>
                                <span>Fast Delivery</span>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon">✓</span>
                                <span>100% Satisfaction Guarantee</span>
                            </div>
                        </div>

                        <div className="product-actions">
                            <div className="quantity-selector">
                                <label>Quantity:</label>
                                <div className="quantity-controls">
                                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                                    <input
                                        type="number"
                                        value={quantity}
                                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                        min="1"
                                    />
                                    <button onClick={() => setQuantity(quantity + 1)}>+</button>
                                </div>
                            </div>

                            <button className="btn btn-primary btn-lg add-to-cart-main" onClick={handleAddToCart}>
                                <ShoppingCart size={20} />
                                Add to Cart
                            </button>

                            <div className="secondary-actions">
                                <button className="icon-btn-large">
                                    <Heart size={20} />
                                </button>
                                <button className="icon-btn-large">
                                    <Share2 size={20} />
                                </button>
                            </div>
                        </div>

                        {product.inStock ? (
                            <div className="stock-status in-stock">
                                ✓ In Stock - Ships within 2-3 days
                            </div>
                        ) : (
                            <div className="stock-status out-of-stock">
                                ✗ Out of Stock
                            </div>
                        )}
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <section className="related-products">
                        <h2>Related Products</h2>
                        <div className="product-grid">
                            {relatedProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

export default ProductDetail;
