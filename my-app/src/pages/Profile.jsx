import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import './Pages.css';

const Profile = () => {
    const { user } = useAuth();
    const [profileData, setProfileData] = useState({
        full_name: '',
        email: '',
        phone: '',
        default_address: ''
    });
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) {
            setProfileData({
                full_name: user.full_name || '',
                email: user.email || '',
                phone: user.phone || '',
                default_address: user.default_address || ''
            });
            fetchOrders();
        }
    }, [user]);

    const fetchOrders = async () => {
        try {
            const response = await fetch(`http://localhost:5000/api/orders/user/${user.id}`);
            if (response.ok) {
                const ordersData = await response.json();
                setOrders(ordersData);
            }
        } catch (error) {
            console.error('Ошибка загрузки заказов:', error);
        }
    };

    const handleSaveProfile = async () => {
        setLoading(true);
        try {
            const response = await fetch(`http://localhost:5000/api/users/${user.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(profileData)
            });

            if (response.ok) {
                alert('Данные успешно сохранены');
            } else {
                alert('Ошибка при сохранении данных');
            }
        } catch (error) {
            console.error('Ошибка:', error);
            alert('Ошибка при сохранении данных');
        }
        setLoading(false);
    };

    const handleChange = (e) => {
        setProfileData({
            ...profileData,
            [e.target.name]: e.target.value
        });
    };

    const getStatusText = (status) => {
        const statusMap = {
            'pending': 'В обработке',
            'completed': 'Выполнен',
            'cancelled': 'Отменен'
        };
        return statusMap[status] || status;
    };

    const getStatusClass = (status) => {
        const classMap = {
            'pending': 'status-pending',
            'completed': 'status-completed',
            'cancelled': 'status-cancelled'
        };
        return classMap[status] || '';
    };

    return (
        <div className="profile-page">
            <div className="container">
                <div className="profile-container">
                    <div className="profile-section">
                        <h2>Личная информация</h2>
                        <div className="profile-info">
                            <div>
                                <label>ФИО</label>
                                <input
                                    type="text"
                                    name="full_name"
                                    value={profileData.full_name}
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <label>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={profileData.email}
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <label>Телефон</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={profileData.phone}
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <label>Адрес по умолчанию</label>
                                <input
                                    type="text"
                                    name="default_address"
                                    value={profileData.default_address}
                                    onChange={handleChange}
                                    placeholder="Укажите адрес для доставки"
                                />
                            </div>
                            <button 
                                className="save-btn"
                                onClick={handleSaveProfile}
                                disabled={loading}
                            >
                                {loading ? 'Сохранение...' : 'Сохранить изменения'}
                            </button>
                        </div>
                    </div>

                    <div className="profile-section">
                        <h2>Мои заказы</h2>
                        <div className="orders-list">
                            {orders.map(order => (
                                <div key={order.id} className="order-item">
                                    <div className="order-header">
                                        <span className="order-id">Заказ #{order.id}</span>
                                        <span className={`order-status ${getStatusClass(order.status)}`}>
                                            {getStatusText(order.status)}
                                        </span>
                                    </div>
                                    <div className="order-details">
                                        <div>Сумма: {order.total_amount} ₽</div>
                                        <div>Адрес: {order.delivery_address}</div>
                                        <div>Дата доставки: {new Date(order.delivery_date).toLocaleDateString()}</div>
                                        <div>Дата заказа: {new Date(order.created_at).toLocaleDateString()}</div>
                                    </div>
                                </div>
                            ))}
                            {orders.length === 0 && (
                                <div className="no-orders">
                                    У вас еще нет заказов
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;