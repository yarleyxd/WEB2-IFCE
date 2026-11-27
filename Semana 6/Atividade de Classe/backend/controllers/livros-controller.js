const LivroModel = require('../models/livro-model');
const AutorModel = require('../models/autor-model');

function validar(dados) {
    if (typeof dados.titulo !== 'string' || dados.titulo.trim() === '') {
        return 'Título é obrigatório';
    }

    if (!Number.isInteger(dados.ano) || dados.ano < 1000 || dados.ano > new Date().getFullYear()) {
        return 'Ano deve ser um número inteiro válido';
    }

    if (!Number.isInteger(dados.autor_id)) {
        return 'autor_id é obrigatório';
    }

    const autor = AutorModel.buscarPorId(dados.autor_id);

    if (!autor) {
        return 'Autor inexistente';
    }

    return null;
}

function lerId(req) {
    const id = Number(req.params.id);

    if (Number.isInteger(id)) {
        return id;
    }

    return null;
}

function listarLivros(req, res) {
    const livros = LivroModel.listar(req.query);
    res.json(livros);
}

function buscarLivro(req, res) {
    const id = lerId(req);

    if (id === null) {
        return res.status(400).json({ erro: 'ID inválido' });
    }

    const livro = LivroModel.buscarPorId(id);

    if (!livro) {
        return res.status(404).json({ erro: 'Livro não encontrado' });
    }

    res.json(livro);
}

function criarLivro(req, res) {
    const dados = req.body || {};
    const erro = validar(dados);

    if (erro) {
        return res.status(400).json({ erro: erro });
    }

    try {
        const livro = LivroModel.criar(dados);
        res.status(201).location('/livros/' + livro.id).json(livro);
    } catch (err) {
        if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
            return res.status(409).json({ erro: 'Já existe um livro com esse título' });
        }

        throw err;
    }
}

function atualizarLivro(req, res) {
    const id = lerId(req);

    if (id === null) {
        return res.status(400).json({ erro: 'ID inválido' });
    }

    const livroExistente = LivroModel.buscarPorId(id);

    if (!livroExistente) {
        return res.status(404).json({ erro: 'Livro não encontrado' });
    }

    const dados = req.body || {};
    const erro = validar(dados);

    if (erro) {
        return res.status(400).json({ erro: erro });
    }

    try {
        const livro = LivroModel.atualizar(id, dados);
        res.status(200).json(livro);
    } catch (err) {
        if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
            return res.status(409).json({ erro: 'Já existe um livro com esse título' });
        }

        throw err;
    }
}

function deletarLivro(req, res) {
    const id = lerId(req);

    if (id === null) {
        return res.status(400).json({ erro: 'ID inválido' });
    }

    const deletado = LivroModel.deletar(id);

    if (!deletado) {
        return res.status(404).json({ erro: 'Livro não encontrado' });
    }

    res.status(204).send();
}

module.exports = {
    listarLivros,
    buscarLivro,
    criarLivro,
    atualizarLivro,
    deletarLivro
};
