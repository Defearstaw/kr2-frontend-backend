export async function apiRequest(url, method = 'GET', body = null) {
    let token = localStorage.getItem('accessToken');
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    let res = await fetch(`/api${url}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : null
    });

    if (res.status === 403) { // Логика Пр. 9: Refresh
        const refresh = localStorage.getItem('refreshToken');
        const refreshRes = await fetch('/api/auth/refresh', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ token: refresh })
        });
        const data = await refreshRes.json();
        if (data.accessToken) {
            localStorage.setItem('accessToken', data.accessToken);
            return apiRequest(url, method, body); // Повтор
        }
    }
    return res.json();
}