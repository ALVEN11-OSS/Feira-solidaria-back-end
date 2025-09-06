const {PrismaClient} = require('@prisma/client');
const prisma = new PrismaClient();

const addDoacao = async ( receptorId, doadorId, quantidade, produtoId, observacao ) => {
    return await prisma.doacao.create({
        data: { receptorId, doadorId, quantidade, produtoId, observacao }
    });
};

const getAllDoacoes = async () => {
    return await prisma.doacao.findMany({
        include: { 
            produto: true,
            doador: true,
            receptor: true,
            mensagens: true
        }
    });
};

const getDoacaoById = async (id_doacao) => {
    return await prisma.doacao.findUnique({
        where: {id: id_doacao},
        include: { produto: true, doador: true, receptor: true, mensagens: true }
    });
};

const updateDoacao = async (id_doacao,receptorId, doadorId, quantidade, produtoId, observacao) => {
    return await prisma.doacao.update({
        where: { id: id_doacao },
        data: { receptorId, doadorId, quantidade, produtoId, observacao }
    });
};

const deleteDoacao = async (id_doacao) => {
    return await prisma.doacao.delete({
        where: {id: id_doacao}
    });
};

module.exports = {
    addDoacao,
    getAllDoacoes,
    getDoacaoById,
    updateDoacao,
    deleteDoacao
};
