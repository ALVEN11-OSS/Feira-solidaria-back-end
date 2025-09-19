const express = require('express');
const app = express();
const cors = require('cors');
const usuarioRoutes = require('./routers/usuarioRoutes');
const produtoRoutes = require('./routers/produtoRoutes');
const doacaoRoutes = require('./routers/doacaoRoutes');
const mensagemRoutes = require('./routers/mensagemRoutes');
const categoriaRoutes = require('./routers/categoriaRoute');
const path = require("path");

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.send('API Feira Solidária funcionando!');
});

app.use('/api/usuarios', usuarioRoutes);
app.use('/api/produtos', produtoRoutes);
app.use('/api/doacoes', doacaoRoutes);
app.use('/api/categorias', categoriaRoutes);
app.use('/api/mensagens', mensagemRoutes);
app.use(express.static(path.join(__dirname, "client", "dist")));

app.use((req, res) => {
    if (!req.path.startsWith("/api")) {
        res.sendFile(path.join(__dirname, "client", "dist", "index.html"));
    } else { next(); }
});

module.exports = app;