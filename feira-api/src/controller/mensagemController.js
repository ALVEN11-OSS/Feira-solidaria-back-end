const {getAllMensagens, getMensagensByDoacao, addMensagem, getMensagemById, deleteMensagem} = require('../models/mensagemModels');

const getAllMensagensHandler = async (req, res) => {
  try {
    const mensagens = await getAllMensagens();
    return res.status(200).json(mensagens);
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Erro ao buscar mensagens' });
  }
};

const getMensagensByDoacaoHandler = async (req, res) => {
  const { id_doacao } = req.params;

  if (!id_doacao || Number.isNaN(Number(id_doacao))) {
    return res.status(400).json({ error: 'id_doacao inválido' });
  }

  try {
    const mensagens = await getMensagensByDoacao(id_doacao);
    return res.status(200).json(mensagens);
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Erro ao buscar mensagens da doação' });
  }
};

const addMensagemHandler = async (req, res) => {
  const { autorId, doacaoId, conteudo } = req.body;

  if (!autorId || Number.isNaN(Number(autorId))) {
    return res.status(400).json({ error: 'autorId é obrigatório e deve ser um número' });
  }
  if (!doacaoId || Number.isNaN(Number(doacaoId))) {
    return res.status(400).json({ error: 'doacaoId é obrigatório e deve ser um número' });
  }
  if (!conteudo || typeof conteudo !== 'string' || conteudo.trim().length === 0) {
    return res.status(400).json({ error: 'conteudo é obrigatório' });
  }

  try {
    const mensagem = await addMensagem(autorId, doacaoId, conteudo.trim());
    return res.status(201).json(mensagem);
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Erro ao criar mensagem' });
  }
};

const getMensagemByIdHandler = async (req, res) => {
  const { id_mensagem } = req.params;

  if (!id_mensagem || Number.isNaN(Number(id_mensagem))) {
    return res.status(400).json({ error: 'id_mensagem inválido' });
  }

  try {
    const mensagem = await getMensagemById(id_mensagem);
    if (!mensagem) return res.status(404).json({ error: 'Mensagem não encontrada' });
    return res.status(200).json(mensagem);
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Erro ao buscar mensagem' });
  }
};


const deleteMensagemHandler = async (req, res) => {
  const { id_mensagem } = req.params;

  if (!id_mensagem || Number.isNaN(Number(id_mensagem))) {
    return res.status(400).json({ error: 'id_mensagem inválido' });
  }

  try {
    const deleted = await deleteMensagem(id_mensagem);
    return res.status(200).json({ message: 'Mensagem removida', data: deleted });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Erro ao deletar mensagem' });
  }
};

module.exports = {getAllMensagensHandler, getMensagensByDoacaoHandler, addMensagemHandler, getMensagemByIdHandler, deleteMensagemHandler};