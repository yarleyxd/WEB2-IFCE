const AutorModel = require('../models/autor-model');

function listarAutores(req, res) {
    const autores = AutorModel.listarTodos();
    res.json(autores);
}

module.exports = {
    listarAutores
};
