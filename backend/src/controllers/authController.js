const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

let users = []; 
let refreshTokens = []; // Храним для Пр. 9

exports.register = async (req, res) => {
    try {
        const { email, password, first_name, last_name, role } = req.body;
        if (!email || !password) return res.status(400).json({ error: "Заполните все поля" });
        
        const hashedPassword = await bcrypt.hash(password, 10);
        users.push({ id: Date.now(), email, password: hashedPassword, first_name, last_name, role: role || 'user' });
        
        res.status(201).json({ message: "Регистрация успешна" });
    } catch (e) { res.status(500).json({ error: "Ошибка сервера" }); }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ error: "Неверный логин или пароль" });
    }

    const accessToken = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_ACCESS_SECRET, { expiresIn: '15m' });
    const refreshToken = jwt.sign({ id: user.id }, process.env.JWT_REFRESH_SECRET);
    
    refreshTokens.push(refreshToken);
    res.json({ accessToken, refreshToken, user: { email: user.email, role: user.role, name: user.first_name } });
};

exports.refresh = (req, res) => {
    const { token } = req.body;
    if (!token || !refreshTokens.includes(token)) return res.status(403).json({ error: "Refresh Token невалиден" });
    
    jwt.verify(token, process.env.JWT_REFRESH_SECRET, (err, user) => {
        if (err) return res.status(403).json({ error: "Ошибка верификации" });
        const accessToken = jwt.sign({ id: user.id, role: 'user' }, process.env.JWT_ACCESS_SECRET, { expiresIn: '15m' });
        res.json({ accessToken });
    });
};