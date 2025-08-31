const prisma = require('../prisma');

const getAllMensagens = async () => {
  return prisma.Mensagem.findMany({
    orderBy: { enviadoEm: 'asc' },
  });
};

const getMensagensByDoacao = async (doacaoId) => {
  return prisma.Mensagem.findMany({
    where: { doacaoId: Number(doacaoId) },
    orderBy: { enviadoEm: 'asc' },
  });
};

const addMensagem = async (autorId, doacaoId, conteudo) => {
  return prisma.Mensagem.create({
    data: {
      autorId: Number(autorId),
      doacaoId: Number(doacaoId),
      conteudo,
    },
  });
};

const getMensagemById = async (id_mensagem) => {
  return prisma.Mensagem.findUnique({
    where: { id_mensagem: Number(id_mensagem) },
  });
};

const deleteMensagem = async (id_mensagem) => {
  return prisma.Mensagem.delete({
    where: { id_mensagem: Number(id_mensagem) },
  });
};

module.exports = {getAllMensagens, getMensagensByDoacao, addMensagem, getMensagemById, deleteMensagem};