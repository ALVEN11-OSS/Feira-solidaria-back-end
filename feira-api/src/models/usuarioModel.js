const prisma = require("../prisma");

const getAllUsuarios = async () => {
    return prisma.usuario.findMany({
       orderBy: {nome: 'desc'}
    });
};

const getUsuarioById = async (id) => {
    const idNum = Number(id);
    if (!Number.isInteger(idNum)) {
        throw new Error(`getUsuarioById: id inválido (${String(id)})`);
    }
    return prisma.usuario.findUnique({
        where: { id_usuario: idNum }
    });
};

const createUsuario = async (nome, email, senhaHash, telefone, cidade, bairro) => {
    return prisma.usuario.create({
        data: {
           nome,
            email,
            senhaHash,
            telefone,
            cidade,
            bairro
        }
    });
};

const updateUsuario = async (id_usuario, nome, email, senhaHash, telefone, cidade, bairro) => {
  const usuario = await prisma.usuario.findUnique({ where: { id_usuario: Number(id_usuario) } });
  if (!usuario) {
    throw new Error("Usuario não encontrado");
  }

  return prisma.usuario.update({
    where: { id_usuario: Number(id_usuario) },
    data: {
      nome,
      email,
      senhaHash: senhaHash || usuario.senhaHash,
      telefone,
      cidade,
      bairro
    }
  });
};

const deleteUsuario = async (id_usuario) => {
    const usuario = await prisma.usuario.findUnique({
        where: {id_usuario: Number(id_usuario)}
    });

    if (!usuario) {
        throw new Error('Usuario não encontrado');
    }

    return prisma.usuario.delete({
        where: { id_usuario: Number(id_usuario) }
    });
}

const getUsuarioByEmail = async (email) => {
    return prisma.usuario.findUnique({
        where: { email: String(email) },
    });
};

const getUsuarioByIdOrEmail = async (identifier) => {
  if (!identifier && identifier !== 0) return null;
  if (typeof identifier === "number" || /^\d+$/.test(String(identifier))) {
    return getUsuarioById(Number(identifier));
  }
  return getUsuarioByEmail(String(identifier));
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