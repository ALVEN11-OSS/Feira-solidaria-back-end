const express = require('express');
const router = express.Router();
const { autenticar } = require("../middleware/authMiddleware")
const {getAllUsuariosHandler, getUsuarioByIdHandler, createUsuarioHandler, updateUsuarioHandler, deleteUsuarioHandler, loginUsuarioHandler, getMeHandler, uploadAvatarHandler} = require('../controller/usuarioController');
const upload = require("../middleware/upload");

router.get('/', getAllUsuariosHandler);
router.get('/:id_usuario', getUsuarioByIdHandler);
router.get('/me', autenticar, getMeHandler);

router.post('/', createUsuarioHandler);
router.post('/login', loginUsuarioHandler);
router.post('/avatar', autenticar, upload.single('avatar'), uploadAvatarHandler)

router.put('/:id_usuario', updateUsuarioHandler);

router.delete('/:id_usuario', deleteUsuarioHandler);

module.exports = router;