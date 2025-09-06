const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getAllCategorias = async () => {
  return await prisma.categoria.findMany();
}

const getCategoriaById = async (id) => {
  return await prisma.categoria.findUnique({
    where: { id_categoria: id }
  });
}

const addCategoria = async (nome) => {
  return await prisma.categoria.create({
    data: { nome }
  });
}

const updateCategoria = async (id, nome) => {
  const categoria = await prisma.categoria.update({
    where: { id_categoria: id },
    data: { nome }
  });
  return categoria;
}

const deleteCategoria = async (id) => {
  await prisma.categoria.delete({
    where: { id_categoria: id }
  });
}

module.exports = { 
  getAllCategorias, 
  getCategoriaById, 
  addCategoria, 
  updateCategoria, 
  deleteCategoria 
};
