export const ui = {
    renderUser(user) {
        const info = document.getElementById('user-info');
        if (info) info.innerText = `${user.name} (${user.role})`;
    },
    showApp(show) {
        document.getElementById('auth-block').classList.toggle('hidden', show);
        document.getElementById('app-block').classList.toggle('hidden', !show);
    }
};