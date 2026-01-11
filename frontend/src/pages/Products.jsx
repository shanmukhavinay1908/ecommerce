import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/mockData';
import { Filter } from 'lucide-react';
import './Products.css';

const Products = () => {
    const [searchParams] = useSearchParams();
    const [filteredProducts, setFilteredProducts] = useState(products);
    const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
    const [sortBy, setSortBy] = useState('featured');

    useEffect(() => {
        let result = [...products];

        // Filter by category
        if (selectedCategory !== 'all') {
            result = result.filter(p => p.category === selectedCategory);
        }

        // Sort
        switch (sortBy) {
            case 'price-low':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                result.sort((a, b) => b.rating - a.rating);
                break;
            default:
                break;
        }

        setFilteredProducts(result);
    }, [selectedCategory, sortBy]);

    return (
        <div className="products-page">
            <div className="page-header">
                <div className="container">
                    <h1>Our Products</h1>
                    <p>Discover our amazing collection of customizable gifts</p>
                </div>
            </div>

            <div className="container">
                <div className="products-layout">
                    {/* Sidebar */}
                    <aside className="products-sidebar">
                        <div className="filter-section">
                            <h3>
                                <Filter size={20} />
                                Categories
                            </h3>
                            <div className="filter-options">
                                <label className="filter-option">
                                    <input
                                        type="radio"
                                        name="category"
                                        value="all"
                                        checked={selectedCategory === 'all'}
                                        onChange={(e) => setSelectedCategory(e.target.value)}
                                    />
                                    <span>All Products</span>
                                </label>
                                {categories.map(category => (
                                    <label key={category.id} className="filter-option">
                                        <input
                                            type="radio"
                                            name="category"
                                            value={category.slug}
                                            checked={selectedCategory === category.slug}
                                            onChange={(e) => setSelectedCategory(e.target.value)}
                                        />
                                        <span>{category.name} ({category.count})</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <div className="products-main">
                        <div className="products-toolbar">
                            <p className="products-count">
                                Showing {filteredProducts.length} products
                            </p>
                            <select
                                className="sort-select"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <option value="featured">Featured</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="rating">Highest Rated</option>
                            </select>
                        </div>

                        <div className="product-grid">
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>

                        {filteredProducts.length === 0 && (
                            <div className="empty-state">
                                <div className="empty-state-icon">📦</div>
                                <h3>No products found</h3>
                                <p>Try adjusting your filters</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Products;
