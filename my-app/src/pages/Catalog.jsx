import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import './Pages.css';

const Catalog = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('bulk');
    const { addToCart } = useCart();

    useEffect(() => {
        const mockProducts = {
            bulk: [
                {
                    id: 1,
                    name: "Мармеладные мишки",
                    description: "Классические жевательные мишки с фруктовыми вкусами",
                    price: 350,
                    weight: 200,
                    category_name: "Жевательный",
                    image_url: "https://via.placeholder.com/300x200/27ae60/white?text=Мармеладные+мишки"
                },
                {
                    id: 2,
                    name: "Фруктовые дольки", 
                    description: "Натуральный мармелад в виде цитрусовых долек",
                    price: 420,
                    weight: 250,
                    category_name: "Фруктовый",
                    image_url: "https://via.placeholder.com/300x200/2ecc71/white?text=Фруктовые+дольки"
                },
                {
                    id: 3,
                    name: "Витаминные звезды",
                    description: "Обогащенный витаминами C и D мармелад",
                    price: 380,
                    weight: 180,
                    category_name: "Витаминный",
                    image_url: "https://via.placeholder.com/300x200/3498db/white?text=Витаминные+звезды"
                }
            ],
            sets: [
                {
                    id: 101,
                    name: "Праздничный набор",
                    description: "Набор из лучших сортов мармелада для праздника",
                    price: 890,
                    weight: 500,
                    category_name: "Набор",
                    image_url: "https://via.placeholder.com/300x200/27ae60/white?text=Праздничный+набор"
                },
                {
                    id: 102,
                    name: "Детский сюрприз",
                    description: "Веселый набор мармелада для детей",
                    price: 650,
                    weight: 400,
                    category_name: "Набор", 
                    image_url: "https://via.placeholder.com/300x200/2ecc71/white?text=Детский+сюрприз"
                }
            ],
            other: [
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
            ]
        };
        
        setProducts(mockProducts);
        setFilteredProducts(mockProducts.bulk);
        setLoading(false);
    }, []);

    const handleTabChange = (tab) => {
        setActiveTab(tab);
        setFilteredProducts(products[tab] || []);
    };

    const handleAddToCart = (product) => {
        addToCart(product);
    };

    if (loading) {
        return <div className="loading">Загрузка товаров...</div>;
    }

    return (
        <div className="catalog-page">
            <div className="container">
                <h1>Каталог мармелада</h1>
                
                <div className="tabs">
                    <button 
                        className={activeTab === 'bulk' ? 'tab active' : 'tab'}
                        onClick={() => handleTabChange('bulk')}
                    >
                        На развес
                    </button>
                    <button 
                        className={activeTab === 'sets' ? 'tab active' : 'tab'}
                        onClick={() => handleTabChange('sets')}
                    >
                        Наборы
                    </button>
                    <button 
                        className={activeTab === 'other' ? 'tab active' : 'tab'}
                        onClick={() => handleTabChange('other')}
                    >
                        Другие производители
                    </button>
                </div>
                
                <div className="products-grid">
                    {Array.isArray(filteredProducts) && filteredProducts.map(product => (
                        <ProductCard 
                            key={product.id} 
                            product={product} 
                            onAddToCart={handleAddToCart}
                        />
                    ))}
                </div>
                
                {filteredProducts.length === 0 && (
                    <div className="no-products">
                        Товары не найдены
                    </div>
                )}
            </div>
        </div>
    );
};

export default Catalog;