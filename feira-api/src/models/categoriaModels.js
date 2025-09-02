const prisma = require('../prisma');

// Criação de categoria
const getAllCategoria = async () => {
    return prisma.Categoria.findMany({
       orderBy: {
           nome: 'desc'
       }
    });
}

const getCategoriaById = async (id) => {
    return prisma.Categoria.findUnique({
        where: { 
            id: id
        }
    });
}

const createCategoria = async (nome, produtos) => {
    return prisma.Categoria.create({
        data: {
           nome: nome,
            produtos: produtos
        }
    });
}

const updateCategoria = async (id_categoria, nome, produtos) => {
 return prisma.Categoria.findUnique({
        where: { 
            id: id_categoria 
        }
    });

if (!categoria) {
    throw new Error('Categoria não encontrado');
}

    return prisma.Categoria.update({
        where: { id: id_categoria },
        data: {
            nome: nome,
            produtos: produtos
        }
    });
}

const deleteCategoria = async(id_categoria) => {
    const categoria = await prisma.Categoria.findUnique({
        where: {
            id: id_categoria
        }
    });

    if (!categoria) {
        throw new Error('Categoria não encontrado');
    }

    return prisma.Categoria.delete({
        where: { 
            id: id_categoria 
        }
    });
}

module.exports = {
    getAllCategoria,
    getCategoriaById,
    createCategoria,
    updateCategoria,
    deleteCategoria
};

