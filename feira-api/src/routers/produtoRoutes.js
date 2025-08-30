const express = require('express');
const router = express.Router();
const { getAllProdutosHandler, getProdutoByIdHandler, addProdutoHandler, updateProdutoHandler, deleteProdutoHandler } = require('../controller/produtoController');

router.get('/', getAllProdutosHandler);
router.get('/:id_produto', getProdutoByIdHandler);
router.post('/', addProdutoHandler);
router.put('/:id_produto', updateProdutoHandler);
router.delete('/:id_produto', deleteProdutoHandler);

module.exports = router;
