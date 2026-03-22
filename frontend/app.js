import { apiRequest } from './src/api.js';

let isLogin = true;
const authBtn = document.getElementById('auth-btn');
const toggleAuth = document.getElementById('toggle-auth');

// Переключение Вход/Регистрация
toggleAuth.onclick = () => {
    isLogin = !isLogin;
    document.getElementById('auth-title').innerText = isLogin ? 'Вход' : 'Регистрация';
    document.getElementById('reg-fields').classList.toggle('hidden', isLogin);
    authBtn.innerText = isLogin ? 'Войти' : 'Создать';
};

// Кнопка авторизации
authBtn.onclick = async () => {
    const email = document.getElementById('email').value;
    const password = document.getElementById('pass').value;
    const body = { email, password };

    if (!isLogin) {
        body.first_name = document.getElementById('fname').value;
        body.last_name = document.getElementById('lname').value;
        body.role = document.getElementById('role').value;
    }

    const data = await apiRequest(isLogin ? '/auth/login' : '/auth/register', 'POST', body);
    
    if (data.accessToken) {
        localStorage.setItem('accessToken', data.accessToken);
        localStorage.setItem('user', JSON.stringify(data.user));
        location.reload();
    } else if (data.message) {
        alert("Успех! Войдите."); toggleAuth.click();
    } else { alert(data.error || "Ошибка"); }
};

// Загрузка товаров
async function loadProducts(user) {
    const prods = await apiRequest('/products');
    const grid = document.getElementById('products-grid');
    
    grid.innerHTML = prods.map(p => `
        <div class="product-card">
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
            <span class="product-price">${p.price.toLocaleString()} ₽</span>
            ${user.role === 'admin' ? `<button class="del-btn" onclick="deleteProd(${p.id})">Удалить</button>` : `<button>Купить</button>`}
        </div>
    `).join('');
}

// Глобальная функция удаления (чтобы работала из строки map)
window.deleteProd = async (id) => {
    const user = JSON.parse(localStorage.getItem('user'));
    await apiRequest(`/products/${id}`, 'DELETE', { role: user.role });
    location.reload();
};

document.addEventListener('DOMContentLoaded', async () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
        document.getElementById('auth-block').classList.add('hidden');
        document.getElementById('app-block').classList.remove('hidden');
        document.getElementById('user-info').innerText = `${user.name} [${user.role}]`;
        
        if (user.role === 'admin') document.getElementById('admin-panel').classList.remove('hidden');

        // Добавление товара админом
        document.getElementById('add-prod-btn').onclick = async () => {
            const body = {
                name: document.getElementById('p-name').value,
                price: document.getElementById('p-price').value,
                desc: document.getElementById('p-desc').value,
                role: user.role
            };
            await apiRequest('/products', 'POST', body);
            location.reload();
        };

        loadProducts(user);
    }
    
    document.getElementById('logoutBtn').onclick = () => { localStorage.clear(); location.reload(); };
});