import React, { useState, useEffect } from 'react';
import './CategoryFilter.css';

const CategoryFilter = ({ onCategoryChange }) => {
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('');

    useEffect(() => {
        const mockCategories = [
            { id: 1, name: 'Фруктовый' },
            { id: 2, name: 'Жевательный' },
            { id: 3, name: 'Витаминный' },
            { id: 4, name: 'Детский' },
            { id: 5, name: 'Премиум' }
        ];
        setCategories(mockCategories);
    }, []);

    const handleCategoryChange = (categoryId) => {
        setSelectedCategory(categoryId);
        onCategoryChange(categoryId);
    };

    return (
        <div className="category-filter">
            <h3>Категории</h3>
            <div className="category-buttons">
                <button
                    className={selectedCategory === '' ? 'active' : ''}
                    onClick={() => handleCategoryChange('')}
                >
                    Все товары
                </button>
                {categories.map(category => (
                    <button
                        key={category.id}
                        className={selectedCategory === category.id ? 'active' : ''}
                        onClick={() => handleCategoryChange(category.id)}
                    >
                        {category.name}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default CategoryFilter;