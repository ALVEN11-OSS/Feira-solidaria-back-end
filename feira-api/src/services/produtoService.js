const produtoModel = require('../models/produtoModels');

const listarProdutos = async () => {
  return await produtoModel.getAllProdutos();
};

const buscarProdutoPorId = async (id_produto) => {
  return await produtoModel.getProdutoById(id_produto);
};

const criarProduto = async (data) => {
  const titulo = data.titulo ?? data.nome;
  if (!titulo) throw new Error('Nome do produto é obrigatório');

  const payload = {
    titulo,
    descricao: data.descricao ?? '',
    condicao: data.condicao ?? null,
    imagemUrl: data.imagemUrl ?? null,
    quantidade: data.quantidade ? Number(data.quantidade) : 1,
    cidade: data.cidade ?? null,
    bairro: data.bairro ?? null,
    endereco: data.endereco ?? null,
    categoriaId: data.categoriaId ? Number(data.categoriaId) : undefined,
    doadorId: data.doadorId ? Number(data.doadorId) : undefined,
  }

  Object.keys(payload).forEach(k => payload[k] === undefined && delete payload[k]);

  return await produtoModel.createProduto(payload);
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
