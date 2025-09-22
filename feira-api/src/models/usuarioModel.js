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

const updateUsuario = async (id, nome, email, senhaHash, telefone, cidade, bairro) => {
 return prisma.Usuario.findUnique({
        where: { 
            id_usuario: id
        }
    });

if (!usuario) {
    throw new Error('Usuario não encontrado');
}

    return prisma.Usuario.update({
        where: { id_usuario: id },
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

const deleteUsuario = async(id) => {
    const usuario = await prisma.Usuario.findUnique({
        where: {
            id_usuario: id
        }
    });

    if (!usuario) {
        throw new Error('Usuario não encontrado');
    }

    return prisma.Usuario.delete({
        where: { 
            id_usuario: id
        }
    });
}

const getUsuarioByEmail = async (email) => {
    return prisma.Usuario.findUnique({
        where: { email: email },
    });
};

const getUsuarioByIdOrEmail = async (identifier) => {
    if (typeof identifier === "number") {
        return prisma.Usuario.findUnique({ where: { id_usuario: identifier } });
    }
    return prisma.Usuario.findUnique({ where: { email: identifier } });
};

module.exports = {
    getAllUsuarios,
    getUsuarioById,
    createUsuario,
    updateUsuario,
    deleteUsuario,
    getUsuarioByIdOrEmail,
    getUsuarioByEmail
};