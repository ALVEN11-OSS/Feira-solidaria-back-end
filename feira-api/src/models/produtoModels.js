const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();


const getAllProdutos = async () => {
  return prisma.Produto.findMany({
    orderBy: { id_produto: 'asc' }
  });
};

const getProdutoById = async (id) => {
  return prisma.Produto.findUnique({
    where: { id_produto: Number(id) }
  });
};

const createProduto = async (data) => {
  return prisma.Produto.create({
    data
  });
};

const updateProduto = async (id, data) => {
  return prisma.Produto.update({
    where: { id_produto: Number(id) },
    data
  });
};

const deleteProduto = async (id) => {
  return prisma.Produto.delete({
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