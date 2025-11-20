import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import './Pages.css';

const Reviews = () => {
    const [reviews, setReviews] = useState([]);
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState('');
    const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
    const { user } = useAuth();

    useEffect(() => {
        fetchProducts();
    }, []);

    useEffect(() => {
        if (selectedProduct) {
            fetchReviews(selectedProduct);
        }
    }, [selectedProduct]);

    const fetchProducts = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/products');
            const data = await response.json();
            setProducts(data);
            if (data.length > 0) {
                setSelectedProduct(data[0].id);
            }
        } catch (error) {
            console.error('Ошибка при загрузке товаров:', error);
        }
    };

    const fetchReviews = async (productId) => {
        try {
            const response = await fetch(`http://localhost:5000/api/reviews/product/${productId}`);
            const data = await response.json();
            setReviews(data);
        } catch (error) {
            console.error('Ошибка при загрузке отзывов:', error);
        }
    };

    const handleSubmitReview = async (e) => {
        e.preventDefault();
        if (!user) {
            alert('Для добавления отзыва необходимо авторизоваться');
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/reviews', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    user_id: user.id,
                    product_id: selectedProduct,
                    rating: newReview.rating,
                    comment: newReview.comment
                })
            });

            if (response.ok) {
                setNewReview({ rating: 5, comment: '' });
                fetchReviews(selectedProduct);
                alert('Отзыв успешно добавлен');
            } else {
                alert('Ошибка при добавлении отзыва');
            }
        } catch (error) {
            console.error('Ошибка:', error);
            alert('Ошибка при добавлении отзыва');
        }
    };

    const renderStars = (rating) => {
        return '★'.repeat(rating) + '☆'.repeat(5 - rating);
    };

    return (
        <div className="reviews-page">
            <div className="container">
                <h1>Отзывы о мармеладе</h1>
                
                <div className="reviews-container">
                    <div className="product-selector">
                        <label>Выберите мармелад:</label>
                        <select 
                            value={selectedProduct} 
                            onChange={(e) => setSelectedProduct(e.target.value)}
                        >
                            {products.map(product => (
                                <option key={product.id} value={product.id}>
                                    {product.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {user && (
                        <div className="add-review-section">
                            <h3>Добавить отзыв</h3>
                            <form onSubmit={handleSubmitReview} className="review-form">
                                <div className="rating-selector">
                                    <label>Оценка:</label>
                                    <select 
                                        value={newReview.rating}
                                        onChange={(e) => setNewReview({...newReview, rating: parseInt(e.target.value)})}
                                    >
                                        {[1, 2, 3, 4, 5].map(num => (
                                            <option key={num} value={num}>
                                                {num} звезд{num === 1 ? 'а' : num < 5 ? 'ы' : ''}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="comment-input">
                                    <label>Комментарий:</label>
                                    <textarea
                                        value={newReview.comment}
                                        onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                                        placeholder="Поделитесь вашим мнением о мармеладе..."
                                        rows="4"
                                        required
                                    />
                                </div>
                                <button type="submit" className="submit-review-btn">
                                    Оставить отзыв
                                </button>
                            </form>
                        </div>
                    )}

                    <div className="reviews-list">
                        <h3>Отзывы покупателей</h3>
                        {reviews.length === 0 ? (
                            <div className="no-reviews">
                                Пока нет отзывов для этого товара
                            </div>
                        ) : (
                            reviews.map(review => (
                                <div key={review.id} className="review-item">
                                    <div className="review-header">
                                        <span className="review-author">{review.full_name}</span>
                                        <span className="review-date">
                                            {new Date(review.created_at).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <div className="review-rating">
                                        {renderStars(review.rating)}
                                    </div>
                                    <div className="review-comment">
                                        {review.comment}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reviews;