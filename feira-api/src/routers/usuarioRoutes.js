const express = require('express');
const router = express.Router();
const { autenticar } = require("../middleware/authMiddleware")
const {getAllUsuariosHandler,getUsuarioByIdHandler,getUsuario,addUsuarioHandler,updateUsuarioHandler,deleteUsuarioHandler, loginUsuarioHandler, getMeHandler} = require('../controller/usuarioController');

router.get('/', getAllUsuariosHandler);
router.get('/:id_usuario', getUsuarioByIdHandler);
router.post('/', addUsuarioHandler);
router.put('/:id_usuario', updateUsuarioHandler);
router.get('/:id_usuario/doacoes', getUsuario);
router.delete('/:id_usuario', deleteUsuarioHandler);
router.post('/login', loginUsuarioHandler);
router.get('/me', autenticar, getMeHandler)

module.exports = router;


