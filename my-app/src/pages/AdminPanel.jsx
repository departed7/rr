import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import './Pages.css';

const AdminPanel = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [editingProduct, setEditingProduct] = useState(null);
    const [newProduct, setNewProduct] = useState({
        name: '',
        description: '',
        price: '',
        weight: '',
        category_id: '',
        image_url: ''
    });
    const { user } = useAuth();

    useEffect(() => {
        if (user && user.role === 'admin') {
            fetchProducts();
            fetchCategories();
        }
    }, [user]);

    const fetchProducts = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/products');
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error('Ошибка при загрузке товаров:', error);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/categories');
            const data = await response.json();
            setCategories(data);
        } catch (error) {
            console.error('Ошибка при загрузке категорий:', error);
        }
    };

    const handleCreateProduct = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/api/products', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newProduct)
            });

            if (response.ok) {
                setNewProduct({
                    name: '',
                    description: '',
                    price: '',
                    weight: '',
                    category_id: '',
                    image_url: ''
                });
                fetchProducts();
                alert('Товар успешно создан');
            } else {
                alert('Ошибка при создании товара');
            }
        } catch (error) {
            console.error('Ошибка:', error);
            alert('Ошибка при создании товара');
        }
    };

    const handleUpdateProduct = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`http://localhost:5000/api/products/${editingProduct.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(editingProduct)
            });

            if (response.ok) {
                setEditingProduct(null);
                fetchProducts();
                alert('Товар успешно обновлен');
            } else {
                alert('Ошибка при обновлении товара');
            }
        } catch (error) {
            console.error('Ошибка:', error);
            alert('Ошибка при обновлении товара');
        }
    };

    const handleDeleteProduct = async (productId) => {
        if (window.confirm('Вы уверены, что хотите удалить этот товар?')) {
            try {
                const response = await fetch(`http://localhost:5000/api/products/${productId}`, {
                    method: 'DELETE'
                });

                if (response.ok) {
                    fetchProducts();
                    alert('Товар успешно удален');
                } else {
                    alert('Ошибка при удалении товара');
                }
            } catch (error) {
                console.error('Ошибка:', error);
                alert('Ошибка при удалении товара');
            }
        }
    };

    if (!user || user.role !== 'admin') {
        return (
            <div className="admin-page">
                <div className="container">
                    <h1>Доступ запрещен</h1>
                    <p>У вас нет прав для доступа к этой странице</p>
                </div>
            </div>
        );
    }

    return (
        <div className="admin-page">
            <div className="container">
                <h1>Панель администратора</h1>
                
                <div className="admin-sections">
                    <div className="admin-section">
                        <h2>Добавить новый товар</h2>
                        <form onSubmit={handleCreateProduct} className="product-form">
                            <input
                                type="text"
                                placeholder="Название"
                                value={newProduct.name}
                                onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                                required
                            />
                            <textarea
                                placeholder="Описание"
                                value={newProduct.description}
                                onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                                required
                            />
                            <input
                                type="number"
                                placeholder="Цена"
                                value={newProduct.price}
                                onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                                required
                            />
                            <input
                                type="number"
                                placeholder="Вес (г)"
                                value={newProduct.weight}
                                onChange={(e) => setNewProduct({...newProduct, weight: e.target.value})}
                                required
                            />
                            <select
                                value={newProduct.category_id}
                                onChange={(e) => setNewProduct({...newProduct, category_id: e.target.value})}
                                required
                            >
                                <option value="">Выберите категорию</option>
                                {categories.map(category => (
                                    <option key={category.id} value={category.id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                            <input
                                type="url"
                                placeholder="Ссылка на изображение"
                                value={newProduct.image_url}
                                onChange={(e) => setNewProduct({...newProduct, image_url: e.target.value})}
                                required
                            />
                            <button type="submit">Создать товар</button>
                        </form>
                    </div>

                    <div className="admin-section">
                        <h2>Список товаров</h2>
                        <div className="products-list">
                            {products.map(product => (
                                <div key={product.id} className="admin-product-item">
                                    <img src={product.image_url} alt={product.name} />
                                    <div className="product-info">
                                        <h4>{product.name}</h4>
                                        <p>{product.price} ₽ • {product.weight}г</p>
                                        <p>{product.category_name}</p>
                                    </div>
                                    <div className="product-actions">
                                        <button 
                                            onClick={() => setEditingProduct(product)}
                                            className="edit-btn"
                                        >
                                            Редактировать
                                        </button>
                                        <button 
                                            onClick={() => handleDeleteProduct(product.id)}
                                            className="delete-btn"
                                        >
                                            Удалить
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {editingProduct && (
                    <div className="modal-overlay">
                        <div className="modal">
                            <h2>Редактировать товар</h2>
                            <form onSubmit={handleUpdateProduct} className="product-form">
                                <input
                                    type="text"
                                    placeholder="Название"
                                    value={editingProduct.name}
                                    onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                                    required
                                />
                                <textarea
                                    placeholder="Описание"
                                    value={editingProduct.description}
                                    onChange={(e) => setEditingProduct({...editingProduct, description: e.target.value})}
                                    required
                                />
                                <input
                                    type="number"
                                    placeholder="Цена"
                                    value={editingProduct.price}
                                    onChange={(e) => setEditingProduct({...editingProduct, price: e.target.value})}
                                    required
                                />
                                <input
                                    type="number"
                                    placeholder="Вес (г)"
                                    value={editingProduct.weight}
                                    onChange={(e) => setEditingProduct({...editingProduct, weight: e.target.value})}
                                    required
                                />
                                <select
                                    value={editingProduct.category_id}
                                    onChange={(e) => setEditingProduct({...editingProduct, category_id: e.target.value})}
                                    required
                                >
                                    {categories.map(category => (
                                        <option key={category.id} value={category.id}>
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                                <input
                                    type="url"
                                    placeholder="Ссылка на изображение"
                                    value={editingProduct.image_url}
                                    onChange={(e) => setEditingProduct({...editingProduct, image_url: e.target.value})}
                                    required
                                />
                                <div className="modal-actions">
                                    <button type="submit">Сохранить</button>
                                    <button 
                                        type="button" 
                                        onClick={() => setEditingProduct(null)}
                                        className="cancel-btn"
                                    >
                                        Отмена
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminPanel;