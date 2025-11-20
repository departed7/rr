const express = require('express');

module.exports = (pool) => {
    const router = express.Router();

    router.get('/', async (req, res) => {
        try {
            const result = await pool.query(`
                SELECT p.*, c.name as category_name 
                FROM products p 
                LEFT JOIN categories c ON p.category_id = c.id 
                WHERE p.is_available = true
            `);
            res.json(result.rows);
        } catch (error) {
            res.status(500).json({ error: 'Ошибка при загрузке товаров' });
        }
    });

    router.get('/:id', async (req, res) => {
        try {
            const result = await pool.query(`
                SELECT p.*, c.name as category_name 
                FROM products p 
                LEFT JOIN categories c ON p.category_id = c.id 
                WHERE p.id = $1
            `, [req.params.id]);
            res.json(result.rows[0]);
        } catch (error) {
            res.status(500).json({ error: 'Ошибка при загрузке товара' });
        }
    });

    router.post('/', async (req, res) => {
        try {
            const { name, description, price, weight, category_id, image_url } = req.body;
            const result = await pool.query(
                'INSERT INTO products (name, description, price, weight, category_id, image_url) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
                [name, description, price, weight, category_id, image_url]
            );
            res.json(result.rows[0]);
        } catch (error) {
            res.status(500).json({ error: 'Ошибка при создании товара' });
        }
    });

    router.put('/:id', async (req, res) => {
        try {
            const { name, description, price, weight, category_id, image_url, is_available } = req.body;
            const result = await pool.query(
                'UPDATE products SET name=$1, description=$2, price=$3, weight=$4, category_id=$5, image_url=$6, is_available=$7 WHERE id=$8 RETURNING *',
                [name, description, price, weight, category_id, image_url, is_available, req.params.id]
            );
            res.json(result.rows[0]);
        } catch (error) {
            res.status(500).json({ error: 'Ошибка при обновлении товара' });
        }
    });

    router.delete('/:id', async (req, res) => {
        try {
            await pool.query('DELETE FROM products WHERE id = $1', [req.params.id]);
            res.json({ message: 'Товар удален' });
        } catch (error) {
            res.status(500).json({ error: 'Ошибка при удалении товара' });
        }
    });

    return router;
};