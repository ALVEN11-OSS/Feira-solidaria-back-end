const express = require('express');
const router = express.Router();
const {getAllUsuariosHandler,getUsuarioByIdHandler,addUsuarioHandler,updateUsuarioHandler,deleteUsuarioHandler} = require('../controller/usuarioController');

router.get('/', getAllUsuariosHandler);
router.get('/:id_usuario', getUsuarioByIdHandler);
router.post('/', addUsuarioHandler);
router.put('/:id_usuario', updateUsuarioHandler);
router.delete('/:id_usuario', deleteUsuarioHandler);

module.exports = router;