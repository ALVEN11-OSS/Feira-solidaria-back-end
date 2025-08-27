const express = require('express');
const app = express();
const usuarioRoutes = require('./routes/usuarioRoutes');

app.use(express.json());


app.get('/', (req, res) => {
    res.send('API Academia');
});

app.use('/api/usuarios', usuarioRoutes);

module.exports = app;