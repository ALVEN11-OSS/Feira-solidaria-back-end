const express = require('express');
const app = express();
const usuarioRoutes = require('./routers/usuarioRoutes');
const produtoRoutes = require('./routers/produtoRoutes');
const doacaoRoutes = require('./routers/doacaoRoutes');
const mensagemRoutes = require('./routers/mensagemRoutes');

app.use(express.json());

app.get('/', (req, res) => {
    res.send('API Feira Solidária');
});

app.use('/api/usuarios', usuarioRoutes);
app.use('/api/produtos', produtoRoutes);
app.use('/api/doacoes', doacaoRoutes);
app.use('/api/mensagens', mensagemRoutes);

module.exports = app;