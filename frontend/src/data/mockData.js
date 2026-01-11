export const categories = [
    { id: 1, name: 'Personalized Mugs', slug: 'mugs', image: '🎨', count: 24 },
    { id: 2, name: 'Custom T-Shirts', slug: 'tshirts', image: '👕', count: 36 },
    { id: 3, name: 'Photo Frames', slug: 'frames', image: '🖼️', count: 18 },
    { id: 4, name: 'Gift Hampers', slug: 'hampers', image: '🎁', count: 15 },
    { id: 5, name: 'Keychains', slug: 'keychains', image: '🔑', count: 42 },
    { id: 6, name: 'Cushions', slug: 'cushions', image: '🛋️', count: 21 }
];

export const products = [
    {
        id: 1,
        name: 'Personalized Photo Mug',
        category: 'mugs',
        price: 299,
        originalPrice: 499,
        image: '☕',
        rating: 4.5,
        reviews: 128,
        description: 'High-quality ceramic mug with your favorite photo printed on it. Perfect for gifts!',
        customizable: true,
        inStock: true,
        featured: true
    },
    {
        id: 2,
        name: 'Custom Name T-Shirt',
        category: 'tshirts',
        price: 499,
        originalPrice: 799,
        image: '👕',
        rating: 4.8,
        reviews: 256,
        description: 'Premium cotton t-shirt with custom name printing. Available in multiple colors.',
        customizable: true,
        inStock: true,
        featured: true
    },
    {
        id: 3,
        name: 'Wooden Photo Frame',
        category: 'frames',
        price: 599,
        originalPrice: 899,
        image: '🖼️',
        rating: 4.6,
        reviews: 89,
        description: 'Elegant wooden frame with personalized engraving option.',
        customizable: true,
        inStock: true,
        featured: true
    },
    {
        id: 4,
        name: 'Birthday Gift Hamper',
        category: 'hampers',
        price: 1299,
        originalPrice: 1799,
        image: '🎁',
        rating: 4.9,
        reviews: 167,
        description: 'Curated gift hamper with chocolates, greeting card, and personalized items.',
        customizable: true,
        inStock: true,
        featured: true
    },
    {
        id: 5,
        name: 'Photo Keychain',
        category: 'keychains',
        price: 149,
        originalPrice: 249,
        image: '🔑',
        rating: 4.3,
        reviews: 342,
        description: 'Durable metal keychain with photo printing on both sides.',
        customizable: true,
        inStock: true,
        featured: false
    },
    {
        id: 6,
        name: 'Printed Cushion Cover',
        category: 'cushions',
        price: 399,
        originalPrice: 599,
        image: '🛋️',
        rating: 4.7,
        reviews: 198,
        description: 'Soft cushion cover with high-quality photo printing.',
        customizable: true,
        inStock: true,
        featured: false
    },
    {
        id: 7,
        name: 'Magic Mug',
        category: 'mugs',
        price: 399,
        originalPrice: 599,
        image: '☕',
        rating: 4.8,
        reviews: 445,
        description: 'Color-changing magic mug that reveals your photo when hot liquid is poured.',
        customizable: true,
        inStock: true,
        featured: true
    },
    {
        id: 8,
        name: 'Couple T-Shirt Set',
        category: 'tshirts',
        price: 899,
        originalPrice: 1299,
        image: '👕',
        rating: 4.9,
        reviews: 312,
        description: 'Matching couple t-shirts with custom designs and names.',
        customizable: true,
        inStock: true,
        featured: true
    }
];

export const testimonials = [
    {
        id: 1,
        name: 'Priya Sharma',
        rating: 5,
        comment: 'Amazing quality! The personalized mug I ordered was perfect for my husband\'s birthday.',
        date: '2026-01-05'
    },
    {
        id: 2,
        name: 'Rahul Verma',
        rating: 5,
        comment: 'Fast delivery and excellent customer service. Highly recommended for bulk orders!',
        date: '2026-01-03'
    },
    {
        id: 3,
        name: 'Anjali Patel',
        rating: 4,
        comment: 'Great products at reasonable prices. The customization options are fantastic.',
        date: '2025-12-28'
    }
];

export const featuredProducts = products.filter(p => p.featured);
