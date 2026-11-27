const express = require('express');
const router = express.Router();
const controller = require('../controllers/livros-controller');

router.get('/', controller.listarLivros);
router.get('/:id', controller.buscarLivro);
router.post('/', controller.criarLivro);
router.put('/:id', controller.atualizarLivro);
router.delete('/:id', controller.deletarLivro);

module.exports = router;
