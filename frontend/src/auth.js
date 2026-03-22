import { request } from './api.js';

export const auth = {
    async register(userData) {
        return await request('/auth/register', 'POST', userData);
    },
    async login(credentials) {
        const data = await request('/auth/login', 'POST', credentials);
        if (data.accessToken) {
            localStorage.setItem('accessToken', data.accessToken);
            localStorage.setItem('refreshToken', data.refreshToken);
            localStorage.setItem('userRole', data.user.role);
        }
        return data;
    },
    logout() {
        localStorage.clear();
        location.reload();
    }
};