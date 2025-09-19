const express = require('express');
const router = express.Router();
const { getAllProdutosHandler, getProdutoByIdHandler, addProdutoHandler, updateProdutoHandler, deleteProdutoHandler } = require('../controller/produtoController');
const { autenticar } = require('../middleware/authMiddleware')

router.get('/', getAllProdutosHandler);
router.get('/:id_produto', getProdutoByIdHandler);
router.post('/', autenticar, addProdutoHandler);
router.put('/:id_produto', updateProdutoHandler);
router.delete('/:id_produto', deleteProdutoHandler);

module.exports = router;
