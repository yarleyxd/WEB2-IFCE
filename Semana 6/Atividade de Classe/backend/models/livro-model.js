const db = require('../db');

const SELECT_COM_AUTOR = `
    SELECT l.id, l.titulo, l.ano, l.autor_id, a.nome AS autor
    FROM livros l
    INNER JOIN autores a ON a.id = l.autor_id
`;

function listar(filtros = {}) {
    let sql = SELECT_COM_AUTOR + ' WHERE 1 = 1';
    const parametros = [];

    if (filtros.autor) {
        sql += ' AND l.autor_id = ?';
        parametros.push(filtros.autor);
    }

    if (filtros.titulo) {
        sql += ' AND l.titulo LIKE ?';
        parametros.push('%' + filtros.titulo + '%');
    }

    sql += ' ORDER BY l.id';

    const livros = db.prepare(sql).all(...parametros);
    return livros;
}

function buscarPorId(id) {
    const livro = db.prepare(SELECT_COM_AUTOR + ' WHERE l.id = ?').get(id);
    return livro;
}

function criar(dados) {
    const resultado = db.prepare(
        'INSERT INTO livros (titulo, ano, autor_id) VALUES (?, ?, ?)'
    ).run(dados.titulo, dados.ano, dados.autor_id);

    const livro = buscarPorId(resultado.lastInsertRowid);
    return livro;
}

function atualizar(id, dados) {
    const resultado = db.prepare(
        'UPDATE livros SET titulo = ?, ano = ?, autor_id = ? WHERE id = ?'
    ).run(dados.titulo, dados.ano, dados.autor_id, id);

    if (resultado.changes > 0) {
        return buscarPorId(id);
    }

    return null;
}

function deletar(id) {
    const resultado = db.prepare('DELETE FROM livros WHERE id = ?').run(id);

    if (resultado.changes > 0) {
        return true;
    }

    return false;
}

module.exports = {
    listar,
    buscarPorId,
    criar,
    atualizar,
    deletar
};
