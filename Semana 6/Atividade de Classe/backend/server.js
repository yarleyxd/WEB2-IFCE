const express = require('express');
const cors = require('cors');
const livrosRoutes = require('./routes/livros-routes');
const autoresRoutes = require('./routes/autores-routes');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use('/livros', livrosRoutes);
app.use('/autores', autoresRoutes);

app.use((req, res) => {
    res.status(404).json({ erro: 'Rota não encontrada' });
});

app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ erro: 'JSON inválido no corpo da requisição' });
    }

    console.log(err);
    res.status(500).json({ erro: 'Erro interno do servidor' });
});

app.listen(PORT, () => {
    console.log('API rodando em http://localhost:' + PORT);
});
