require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const authController = require('./src/controllers/authController');

const app = express();
app.use(cors());
app.use(express.json());

// База данных товаров в памяти
let products = [
    { id: 1, name: "MacBook Air M2", price: 115000, desc: "Мощный чип M2 в ультратонком корпусе." },
    { id: 2, name: "iPhone 15 Pro", price: 95000, desc: "Титановый корпус и камера нового поколения." },
    { id: 3, name: "Sony WH-1000XM5", price: 35000, desc: "Лучшее шумоподавление в классе." }
];

const frontendPath = path.join(__dirname, '../frontend');
app.use(express.static(frontendPath));
app.use(express.static(path.join(frontendPath, 'public')));

// --- API Роуты Авторизации ---
app.post('/api/auth/register', authController.register);
app.post('/api/auth/login', authController.login);
app.post('/api/auth/refresh', authController.refresh);

// --- API Роуты Товаров ---

// Получить все товары
app.get('/api/products', (req, res) => {
    res.json(products);
});

// Добавить товар (только для админа)
app.post('/api/products', (req, res) => {
    const { name, price, desc, role } = req.body;
    if (role !== 'admin') return res.status(403).json({ error: "Нет прав" });
    
    const newProd = { id: Date.now(), name, price: Number(price), desc };
    products.push(newProd);
    res.status(201).json(newProd);
});

// Удалить товар (только для админа)
app.delete('/api/products/:id', (req, res) => {
    const { role } = req.body; // Передаем роль в теле для упрощения Пр. 11
    if (role !== 'admin') return res.status(403).json({ error: "Нет прав" });

    const id = req.params.id;
    products = products.filter(p => p.id != id);
    res.json({ message: "Удалено" });
});

app.get('/', (req, res) => {
    res.sendFile(path.join(frontendPath, 'public/index.html'));
});

const PORT = 3000;
app.listen(PORT, () => console.log(`>>> Сервер: http://localhost:${PORT}`));