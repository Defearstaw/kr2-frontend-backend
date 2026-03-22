// Модель пользователя (Практика 7, 11)
class User {
    constructor(id, email, passwordHash, firstName, lastName, role = 'user') {
        this.id = id;
        this.email = email;
        this.passwordHash = passwordHash;
        this.first_name = firstName;
        this.last_name = lastName;
        this.role = role; // 'user', 'seller', 'admin'
    }
}

let users = []; // Имитация таблицы в БД
module.exports = { User, users };