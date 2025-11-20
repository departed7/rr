import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart }) => {
    return (
        <div className="product-card">
            <div className="product-image">
                <img src={product.image_url} alt={product.name} />
            </div>
            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-details">
                    <span className="product-weight">Вес: {product.weight}г</span>
                    <span className="product-category">{product.category_name}</span>
                </div>
                <div className="product-footer">
                    <span className="product-price">{product.price} ₽</span>
                    <button 
                        className="add-to-cart-btn"
                        onClick={() => onAddToCart(product)}
                    >
                        В корзину
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;