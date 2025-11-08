import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { getAllProducts } from '../services/productService';
import { addToCart } from '../services/cartService';
import '../App.css';

const Home = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        const data = await getAllProducts();
        setProducts(data);
    };

    const handleAddToCart = async (productId) => {
        await addToCart(productId, 1);
        alert('Added to cart!');
    };

    return (
        <div className="home-grid">
            {products.map(product => (
                <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
            ))}
        </div>
    );
};

export default Home;
