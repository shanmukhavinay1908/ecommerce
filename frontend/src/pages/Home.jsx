import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { featuredProducts, categories, testimonials } from '../data/mockData';
import './Home.css';

const Home = () => {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-content fade-in">
                        <h1>Personalized Gifts for Every Occasion</h1>
                        <p>
                            Create unique, customized gifts that make every moment special.
                            From mugs to t-shirts, we bring your ideas to life!
                        </p>
                        <div className="hero-actions">
                            <Link to="/products" className="btn btn-primary btn-lg">
                                Shop Now
                                <ArrowRight size={20} />
                            </Link>
                            <Link to="/products?category=mugs" className="btn btn-secondary btn-lg">
                                Browse Categories
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="section">
                <div className="container">
                    <div className="section-title">
                        <h2>Shop by Category</h2>
                        <p>Explore our wide range of customizable products</p>
                    </div>
                    <div className="category-grid">
                        {categories.map(category => (
                            <Link
                                key={category.id}
                                to={`/products?category=${category.slug}`}
                                className="category-card"
                            >
                                <span className="category-icon">{category.image}</span>
                                <h3>{category.name}</h3>
                                <p>{category.count} products</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="section" style={{ background: 'var(--bg-secondary)' }}>
                <div className="container">
                    <div className="section-title">
                        <h2>Featured Products</h2>
                        <p>Our most popular customizable items</p>
                    </div>
                    <div className="product-grid">
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                    <div style={{ textAlign: 'center', marginTop: 'var(--spacing-2xl)' }}>
                        <Link to="/products" className="btn btn-primary btn-lg">
                            View All Products
                            <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section">
                <div className="container">
                    <div className="section-title">
                        <h2>What Our Customers Say</h2>
                        <p>Real reviews from happy customers</p>
                    </div>
                    <div className="testimonials-grid">
                        {testimonials.map(testimonial => (
                            <div key={testimonial.id} className="testimonial-card">
                                <div className="testimonial-rating">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} size={16} fill="currentColor" />
                                    ))}
                                </div>
                                <p className="testimonial-comment">"{testimonial.comment}"</p>
                                <div className="testimonial-author">
                                    <strong>{testimonial.name}</strong>
                                    <span>{new Date(testimonial.date).toLocaleDateString()}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Create Something Special?</h2>
                        <p>Start customizing your perfect gift today!</p>
                        <Link to="/products" className="btn btn-primary btn-lg">
                            Get Started
                            <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
