const express = require('express');
const router = express.Router();
const {getAllMensagensHandler, getMensagensByDoacaoHandler, addMensagemHandler, getMensagemByIdHandler, deleteMensagemHandler} = require('../controller/mensagemController');

router.get('/', getAllMensagensHandler);
router.get('/doacao/:id_doacao', getMensagensByDoacaoHandler);
router.get('/:id_mensagem', getMensagemByIdHandler);
router.post('/', addMensagemHandler);
router.delete('/:id_mensagem', deleteMensagemHandler);

module.exports = router;