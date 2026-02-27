const db = require('../database/db');

const createUser = (nome, email) => {
    return new Promise((resolve, reject) => {
        const sql = 'INSERT INTO usuarios (nome, email) VALUES (?, ?)';
        db.run(sql, [nome, email], function(err) {
            if (err) reject(err);
            else resolve({ id: this.lastID, nome, email, status: 'ativo' });
        });
    });
};

const getAllUsers = () => {
    return new Promise((resolve, reject) => {
        db.all('SELECT * FROM usuarios', [], (err, rows) => {
            if (err) reject(err);
            else resolve(rows);
        });
    });
};

const updateUser = (id, nome, email) => {
    return new Promise((resolve, reject) => {
        const sql = 'UPDATE usuarios SET nome = ?, email = ? WHERE id = ?';
        db.run(sql, [nome, email, id], function (err) {
            if (err) reject(err);
            else resolve(this.changes);
        });
    });
};

const deactivateUser = (id) => {
    return new Promise((resolve, reject) => {
        const sql = "UPDATE usuarios SET status = 'inativo' WHERE id = ?";
        db.run(sql, [id], function(err) {
            if (err) reject(err);
            else resolve(this.changes);
        });
    });
};

module.exports = {
    createUser,
    getAllUsers,
    updateUser,
    deactivateUser
};