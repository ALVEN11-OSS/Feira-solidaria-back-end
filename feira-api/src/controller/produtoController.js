const {
  listarProdutos,
  buscarProdutoPorId,
  criarProduto,
  atualizarProduto,
  deletarProduto
} = require('../services/produtoService');


const getAllProdutosHandler = async (req, res) => {
    try {
        const produtos = await listarProdutos();
        res.status(200).json(produtos);
    } catch (error) {
        res.status(500).json({ error: error.message || 'Erro ao buscar produtos' });
    }
};

const getProdutoByIdHandler = async (req, res) => {
    const id_produto = parseInt(req.params.id_produto);
    try {
        const produto = await buscarProdutoPorId(id_produto);
        if (!produto) return res.status(404).json({ error: 'Produto não encontrado' });
        res.status(200).json(produto);
    } catch (error) {
        res.status(500).json({ error: error.message || 'Erro ao buscar produto' });
    }
};

const addProdutoHandler = async (req, res) => {
    try {
        const payload = { ...req.body, doadorId: req.userId };
        const produto = await criarProduto(payload);
        res.status(201).json(produto);
    } catch (error) {
        res.status(500).json({ error: error.message || 'Erro ao criar produto' });
    }
};

const updateProdutoHandler = async (req, res) => {
    const id_produto = parseInt(req.params.id_produto);
    try {
        const produto = await atualizarProduto(id_produto, req.body);
        res.status(200).json(produto);
    } catch (error) {
        if (error.message === 'Produto não encontrado') {
            return res.status(404).json({ error: error.message });
        }
        res.status(500).json({ error: error.message || 'Erro ao atualizar produto' });
    }
};

const deleteProdutoHandler = async (req, res) => {
    const id_produto = parseInt(req.params.id_produto);
    try {
        await deletarProduto(id_produto);
        res.status(204).send();
    } catch (error) {
        if (error.message === 'Produto não encontrado') {
            return res.status(404).json({ error: error.message });
        }
        res.status(500).json({ error: error.message || 'Erro ao deletar produto' });
    }
};

module.exports = {
    getAllProdutosHandler,
    getProdutoByIdHandler,
    addProdutoHandler,
    updateProdutoHandler,
    deleteProdutoHandler
};
