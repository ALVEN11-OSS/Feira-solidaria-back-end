const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();


const getAllProdutos = async () => {
  return prisma.produto.findMany({
    orderBy: { id_produto: 'asc' }
  });
};

const getProdutoById = async (id) => {
  return prisma.produto.findUnique({
    where: { id_produto: Number(id) }
  });
};

const createProduto = async (data) => {
  const allowed = {
    titulo: data.titulo,
    descricao: data.descricao,
    condicao: data.condicao,
    imagemUrl: data.imagemUrl,
    quantidade: data.quantidade,
    cidade: data.cidade,
    bairro: data.bairro,
    endereco: data.endereco,
    categoriaId: data.categoriaId,
    doadorId: data.doadorId
  }
  Object.keys(allowed).forEach(k => allowed[k] === undefined && delete allowed[k]);

  return prisma.produto.create({data: allowed});
};

const updateProduto = async (id, data) => {
  return prisma.produto.update({
    where: { id_produto: Number(id) },
    data
  });
};

const deleteProduto = async (id) => {
  return prisma.produto.delete({
    where: { id_produto: Number(id) }
  });
};

module.exports = {
  getAllProdutos,
  getProdutoById,
  createProduto,
  updateProduto,
  deleteProduto
};