const express = require('express');
const router = express.Router();
const { verifyToken, checkRole } = require('../middleware/auth');

// Пр. 7, 10 - Получить все (доступно всем авторизованным)
router.get('/', verifyToken, (req, res) => { /* логика */ });

// Пр. 11 - Создать (только Продавец/Админ)
router.post('/', verifyToken, checkRole(['seller', 'admin']), (req, res) => { /* логика */ });

// Пр. 11 - Удалить (только Админ)
router.delete('/:id', verifyToken, checkRole(['admin']), (req, res) => { /* логика */ });

module.exports = router;