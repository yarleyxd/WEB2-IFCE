const express = require('express');
const router = express.Router();
const controller = require('../controllers/livros-controller');
const { exigirLogin, exigirPapel } = require('../middlewares/autenticacao');

router.get('/', controller.listarLivros);
router.get('/:id', controller.buscarLivro);
router.post('/', exigirLogin, controller.criarLivro);
router.put('/:id', exigirLogin, controller.atualizarLivro);
router.delete('/:id', exigirLogin, exigirPapel('admin'), controller.deletarLivro);

module.exports = router;
