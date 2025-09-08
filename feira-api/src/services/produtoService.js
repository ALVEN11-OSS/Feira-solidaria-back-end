const produtoModel = require('../models/produtoModels');

const listarProdutos = async () => {
  return await produtoModel.getAllProdutos();
};

const buscarProdutoPorId = async (id_produto) => {
  return await produtoModel.getProdutoById(id_produto);
};

const criarProduto = async (data) => {
  if (!data.nome) throw new Error('Nome do produto é obrigatório');
  return await produtoModel.createProduto(data);
};

const atualizarProduto = async (id_produto, data) => {
  return await produtoModel.updateProduto(id_produto, data);
};

const deletarProduto = async (id_produto) => {
  return await produtoModel.deleteProduto(id_produto);
};

module.exports = {
  listarProdutos,
  buscarProdutoPorId,
  criarProduto,
  atualizarProduto,
  deletarProduto,
};
