const express = require('express');
const router = express.Router();
const controller = require('../controllers/autores-controller');

router.get('/', controller.listarAutores);

module.exports = router;
