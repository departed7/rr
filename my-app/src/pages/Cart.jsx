import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Pages.css';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, getTotalPrice } = useCart();
    const { user } = useAuth();
    const [deliveryAddress, setDeliveryAddress] = useState('');
    const [deliveryDate, setDeliveryDate] = useState('');

    const handleOrder = async () => {
        if (!user) {
            alert('Для оформления заказа необходимо авторизоваться');
            return;
        }

        if (!deliveryAddress || !deliveryDate) {
            alert('Заполните все поля для доставки');
            return;
        }

        const today = new Date().toISOString().split('T')[0];
        if (deliveryDate < today) {
            alert('Дата доставки не может быть меньше текущей даты');
            return;
        }

        try {
            const orderData = {
                user_id: user.id,
                total_amount: getTotalPrice(),
                delivery_address: deliveryAddress,
                delivery_date: deliveryDate
            };

            const response = await fetch('http://localhost:5000/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    },
                body: JSON.stringify(orderData)
            });

            if (response.ok) {
                alert('Заказ успешно оформлен!');
            } else {
                alert('Ошибка при оформлении заказа');
            }
        } catch (error) {
            console.error('Ошибка:', error);
            alert('Ошибка при оформлении заказа');
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="cart-page">
                <div className="container">
                    <h1>Корзина</h1>
                    <div className="empty-cart">
                        Корзина пуста
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <div className="container">
                <h1>Корзина</h1>
                
                <div className="cart-items">
                    {cartItems.map(item => (
                        <div key={item.product_id} className="cart-item">
                            <img src={item.image_url} alt={item.name} />
                            <div className="item-info">
                                <h3>{item.name}</h3>
                                <p>{item.price} ₽</p>
                            </div>
                            <div className="quantity-controls">
                                <button onClick={() => updateQuantity(item.product_id, item.quantity - 1)}>
                                    -
                                </button>
                                <span>{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.product_id, item.quantity + 1)}>
                                    +
                                </button>
                            </div>
                            <div className="item-total">
                                {item.price * item.quantity} ₽
                            </div>
                            <button 
                                className="remove-btn"
                                onClick={() => removeFromCart(item.product_id)}
                            >
                                Удалить
                            </button>
                        </div>
                    ))}
                </div>

                <div className="cart-total">
                    Итого: {getTotalPrice()} ₽
                </div>

                <div className="delivery-form">
                    <h3>Данные для доставки</h3>
                    <input
                        type="text"
                        placeholder="Адрес доставки"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                    />
                    <input
                        type="date"
                        value={deliveryDate}
                        onChange={(e) => setDeliveryDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                    />
                </div>

                <button className="order-btn" onClick={handleOrder}>
                    Оформить заказ
                </button>
            </div>
        </div>
    );
};

export default Cart;