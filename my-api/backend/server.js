const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

pool.on('connect', () => {
    console.log('Connected to MarmaladeStore database');
});

pool.on('error', (err) => {
    console.error('Database connection error:', err);
});

app.use('/api/auth', require('./api/auth')(pool));
app.use('/api/products', require('./api/products')(pool));
app.use('/api/categories', require('./api/categories')(pool));
app.use('/api/orders', require('./api/orders')(pool));
app.use('/api/reviews', require('./api/reviews')(pool));
app.use('/api/users', require('./api/users')(pool));

app.get('/api/cart/user/:userId', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT c.*, p.name, p.price, p.image_url 
            FROM cart c 
            JOIN products p ON c.product_id = p.id 
            WHERE c.user_id = $1
        `, [req.params.userId]);
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: 'Ошибка при загрузке корзины' });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});