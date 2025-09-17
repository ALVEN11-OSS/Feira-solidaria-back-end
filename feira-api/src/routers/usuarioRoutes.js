const express = require('express');
const router = express.Router();
const {getAllUsuariosHandler,getUsuarioByIdHandler,addUsuarioHandler,updateUsuarioHandler,deleteUsuarioHandler, getUsuario} = require('../controller/usuarioController');

router.get('/', getAllUsuariosHandler);
router.get('/:id_usuario', getUsuarioByIdHandler);
router.post('/', addUsuarioHandler);
router.put('/:id_usuario', updateUsuarioHandler);
router.get('/:id_usuario/doacoes', getUsuario);
router.delete('/:id_usuario', deleteUsuarioHandler);

module.exports = router;


