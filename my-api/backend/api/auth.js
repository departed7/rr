const express = require('express');

module.exports = (pool) => {
    const router = express.Router();

    router.post('/register', async (req, res) => {
        try {
            const { full_name, email, password, phone } = req.body;
            const result = await pool.query(
                'INSERT INTO users (full_name, email, password, phone) VALUES ($1, $2, $3, $4) RETURNING id, full_name, email, phone, role',
                [full_name, email, password, phone]
            );
            res.json(result.rows[0]);
        } catch (error) {
            res.status(500).json({ error: 'Ошибка при регистрации' });
        }
    });

    router.post('/login', async (req, res) => {
        try {
            const { email, password } = req.body;
            const result = await pool.query(
                'SELECT id, full_name, email, phone, role FROM users WHERE email = $1 AND password = $2',
                [email, password]
            );
            if (result.rows.length > 0) {
                res.json(result.rows[0]);
            } else {
                res.status(401).json({ error: 'Неверный email или пароль' });
            }
        } catch (error) {
            res.status(500).json({ error: 'Ошибка при авторизации' });
        }
    });

    return router;
};