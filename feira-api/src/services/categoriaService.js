const categoriaModel = require('../models/categoriaModels');

const listarCategorias = async () => {
  return await categoriaModel.getAllCategorias();
};

const buscarCategoriaPorId = async (id_categoria) => {
  return await categoriaModel.getCategoriaById(id_categoria);
};

const criarCategoria = async (nome) => {
  if (!nome) throw new Error('Nome é obrigatório');
  return await categoriaModel.addCategoria(nome);
};

const atualizarCategoria = async (id_categoria, nome) => {
  if (!nome) throw new Error('Nome é obrigatório');
  return await categoriaModel.updateCategoria(id_categoria, nome);
};

const deletarCategoria = async (id_categoria) => {
  return await categoriaModel.deleteCategoria(id_categoria);
};

module.exports = {
  listarCategorias,
  buscarCategoriaPorId,
  criarCategoria,
  atualizarCategoria,
  deletarCategoria,
};
