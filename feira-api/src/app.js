const express = require('express');
const app = express();
const cors = require('cors');
const usuarioRoutes = require('./routers/usuarioRoutes');
const produtoRoutes = require('./routers/produtoRoutes');
const doacaoRoutes = require('./routers/doacaoRoutes');
const mensagemRoutes = require('./routers/mensagemRoutes');
const categoriaRoutes = require('./routers/categoriaRoute');

app.use(express.json());
app.use(cors());

const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.get('/', (req, res) => {
    res.send('API Feira Solidária funcionando!');
});


app.use('/api/usuarios', usuarioRoutes);
app.use('/api/produtos', produtoRoutes);
app.use('/api/doacoes', doacaoRoutes);
app.use('/api/categorias', categoriaRoutes);
app.use('/api/mensagens', mensagemRoutes);

module.exports = app;