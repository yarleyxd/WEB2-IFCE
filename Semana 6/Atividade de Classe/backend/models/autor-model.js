const db = require('../db');

function listarTodos() {
    const autores = db.prepare('SELECT * FROM autores ORDER BY nome').all();
    return autores;
}

function buscarPorId(id) {
    const autor = db.prepare('SELECT * FROM autores WHERE id = ?').get(id);
    return autor;
}

module.exports = {
    listarTodos,
    buscarPorId
};
