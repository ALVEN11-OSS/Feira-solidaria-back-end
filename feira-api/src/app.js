const express = require('express');
const app = express();
const usuarioRoutes = require('./routers/usuarioRoutes');
const produtoRoutes = require('./routers/produtoRoutes');
const doacaoRoutes = require('./routers/doacaoRoutes');

app.use(express.json());

app.get('/', (req, res) => {
    res.send('API Feira Solidária');
});

app.use('/api/usuarios', usuarioRoutes);
app.use('/api/produtos', produtoRoutes);
app.use('/api/doacoes', doacaoRoutes);

module.exports = app;