const prisma = require("../prisma");

const getAllUsuarios = async () => {
    return prisma.Usuario.findMany({
       orderBy: {
           nome: 'desc'
       }
    });
}

const getUsuarioById = async (id) => {
    return prisma.Usuario.findUnique({
        where: { 
            id_usuario: id 
        }
    });
}

const createUsuario = async (nome, email, senhaHash, telefone, cidade, bairro) => {
    return prisma.Usuario.create({
        data: {
           nome: nome,
            email: email,
            senhaHash: senhaHash,
            telefone: telefone,
            cidade: cidade,
            bairro: bairro
        }
    });
}

const updateUsuario = async (id_usuario, nome, email, senhaHash, telefone, cidade, bairro) => {
 return prisma.Usuario.findUnique({
        where: { 
            id: id_usuario 
        }
    });

if (!usuario) {
    throw new Error('Usuario não encontrado');
}

    return prisma.Usuario.update({
        where: { id: id_usuario },
        data: {
            nome: nome,
            email: email,
            senhaHash: senhaHash,
            telefone: telefone,
            cidade: cidade,
            bairro: bairro
        }
    });
}

const deleteUsuario = async(id_usuario) => {
    const usuario = await prisma.Usuario.findUnique({
        where: {
            id: id_usuario
        }
    });

    if (!usuario) {
        throw new Error('Usuario não encontrado');
    }

    return prisma.Usuario.delete({
        where: { 
            id: id_usuario 
        }
    });
}

module.exports = {
    getAllUsuarios,
    getUsuarioById,
    createUsuario,
    updateUsuario,
    deleteUsuario
};