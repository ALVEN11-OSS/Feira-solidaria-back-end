const express = require('express');
const router = express.Router();
const {getAllUsuarioHandler,getUsuarioByIdHandler,addUsuarioHandler,updateUsuarioHandler,deleteUsuarioHandler} = require('../controllers/usuarioController');

router.get('/', getAllUsuarioHandler);
router.get('/:id_usuario', getUsuarioByIdHandler);
router.post('/', addUsuarioHandler);
router.put('/:id_usuario', updateUsuarioHandler);
router.delete('/:id_usuario', deleteUsuarioHandler);

module.exports = router;