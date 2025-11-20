import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import './Pages.css';

const OtherProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        const mockOtherProducts = [
            {
                id: 201,
                name: "Haribo Goldbears",
                description: "Знаменитые мишки Haribo из Германии",
                price: 480,
                weight: 200,
                category_name: "Импортный",
                image_url: "https://via.placeholder.com/300x200/3498db/white?text=Haribo+Goldbears"
            },
            {
                id: 202, 
                name: "Trolli Червячки",
                description: "Кислые мармеладные червячки Trolli",
                price: 520,
                weight: 180,
                category_name: "Импортный",
                image_url: "https://via.placeholder.com/300x200/9b59b6/white?text=Trolli+Червячки"
            }
        ];
        
        setProducts(mockOtherProducts);
        setLoading(false);
    }, []);

    const handleAddToCart = (product) => {
        addToCart(product);
    };

    if (loading) {
        return <div className="loading">Загрузка товаров...</div>;
    }

    return (
        <div className="catalog-page">
            <div className="container">
                <h1>Продукция других производителей</h1>
                
                <div className="products-grid">
                    {products.map(product => (
                        <ProductCard 
                            key={product.id} 
                            product={product} 
                            onAddToCart={handleAddToCart}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default OtherProducts;