const {PrismaClient} = require('@prisma/client');
const prisma = new PrismaClient();

const addDoacao = async ( receptorId, doadorId, quantidade, produtoId, ) => {
    return await prisma.doacao.create({
        data: { receptorId, doadorId, quantidade, produtoId }
    });
};

const getAllDoacoes = async () => {
    return await prisma.doacao.findMany({
        include: { usuario: true }
    });
}

const getDoacaoById = async (id) => {
    return await prisma.doacao.findUnique({
        where: {id},
        include: { usuario: true }
    });
};

const updateDoacao = async (receptorId, doadorId, quantidade, produtoId) => {
    return await prisma.doacao.update({
        where: { id },
        data: { receptorId, doadorId, quantidade, produtoId }
    });
};

const deleteDoacao = async (id) => {
    return await prisma.doacao.delete({
        where: {id}
    });
};

module.exports = {
    addDoacao,
    getAllDoacoes,
    getDoacaoById,
    updateDoacao,
    deleteDoacao
};
