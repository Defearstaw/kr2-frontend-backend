const express = require('express');
const cors = require('cors');
const path = require('path');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// Раздача фронтенда (Практика 10)
app.use(express.static(path.join(__dirname, '../../frontend/public')));

// Маршруты API
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

module.exports = app;