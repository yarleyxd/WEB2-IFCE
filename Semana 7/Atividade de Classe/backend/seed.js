const db = require('./db');
const bcrypt = require('bcrypt');

const livros = [
    ['Dom Casmurro', 1899, 'Machado de Assis'],
    ['Memórias Póstumas de Brás Cubas', 1881, 'Machado de Assis'],
    ['Quincas Borba', 1891, 'Machado de Assis'],
    ['A Hora da Estrela', 1977, 'Clarice Lispector'],
    ['Perto do Coração Selvagem', 1943, 'Clarice Lispector'],
    ['Laços de Família', 1960, 'Clarice Lispector'],
    ['Vidas Secas', 1938, 'Graciliano Ramos'],
    ['São Bernardo', 1934, 'Graciliano Ramos'],
    ['Capitães da Areia', 1937, 'Jorge Amado'],
    ['Gabriela, Cravo e Canela', 1958, 'Jorge Amado'],
    ['O Quinze', 1930, 'Rachel de Queiroz'],
    ['As Três Marias', 1939, 'Rachel de Queiroz']
];

const buscarAutor = db.prepare('SELECT id FROM autores WHERE nome = ?');
const inserirLivro = db.prepare(
    'INSERT OR IGNORE INTO livros (titulo, ano, autor_id) VALUES (?, ?, ?)'
);

let inseridos = 0;

for (const livro of livros) {
    const titulo = livro[0];
    const ano = livro[1];
    const nomeAutor = livro[2];

    const autor = buscarAutor.get(nomeAutor);
    const resultado = inserirLivro.run(titulo, ano, autor.id);

    inseridos += resultado.changes;
}

console.log(`${inseridos} livros inseridos (${livros.length - inseridos} já existiam).`);

const inserirUsuario = db.prepare(
    'INSERT OR IGNORE INTO usuarios (email, senha_hash, papel) VALUES (?, ?, ?)'
);

let usuarios = 0;
for (const [email, senha, papel] of [
    ['admin@exemplo.com', 'admin123', 'admin'],
    ['user@exemplo.com', 'user123', 'user']
]) {
    usuarios += inserirUsuario.run(email, bcrypt.hashSync(senha, 10), papel).changes;
}

console.log(`${usuarios} usuários inseridos.`);
