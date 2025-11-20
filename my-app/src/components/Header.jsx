import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Header.css';

const Header = () => {
    const { user, logout } = useAuth();
    const { cartItems } = useCart();

    const cartItemsCount = cartItems.reduce((total, item) => total + item.quantity, 0);

    return (
        <header className="header">
            <div className="header-container">
                <div className="logo">
                    <h1>Империя Мармелада</h1>
                </div>
                
                <nav className="nav">
                    <a href="/catalog">Каталог</a>
                    {user ? (
                        <>
                            <a href="/cart">
                                Корзина {cartItemsCount > 0 && `(${cartItemsCount})`}
                            </a>
                            <a href="/profile">Личный кабинет</a>
                            {user.role === 'admin' && <a href="/admin">Админ-панель</a>}
                            <button onClick={logout} className="logout-btn">Выйти</button>
                        </>
                    ) : (
                        <>
                            <a href="/login">Войти</a>
                            <a href="/register">Регистрация</a>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;