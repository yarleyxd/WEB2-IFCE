const express = require('express');
const cors = require('cors');
const livrosRoutes = require('./routes/livros-routes');
const autoresRoutes = require('./routes/autores-routes');
const authRoutes = require('./routes/auth-routes');
const session = require('express-session');

const app = express();
const PORT = 3000;

app.use(cors({
    origin: 'http://localhost:5500',
    credentials: true
}));
app.use(express.json());
app.use(session({
    secret: process.env.SESSION_SECRET || 'segredo-de-desenvolvimento',
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'lax',
        maxAge: 1000 * 60 * 60 * 2
    }
}));

app.use('/livros', livrosRoutes);
app.use('/autores', autoresRoutes);
app.use('/auth', authRoutes);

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
