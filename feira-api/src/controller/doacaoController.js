const { getAllDoacoes, getDoacaoById, createDoacao, updateDoacao, deleteDoacao } = require('../models/doacaoModel');

const getAllDoacoesHandler = async (req, res) => {
    try {
        const doacoes = await getAllDoacoes();
        res.status(200).json(doacoes);
    } catch (error) {
        res.status(500).json({ error: error.message || 'Erro ao buscar doações' });
    }
};

const getDoacaoByIdHandler = async (req, res) => {
    const id_doacao = parseInt(req.params.id_doacao);
    try {
        const doacao = await getDoacaoById(id_doacao);
        if (!doacao) return res.status(404).json({ error: 'Doação não encontrada' });
        res.status(200).json(doacao);
    } catch (error) {
        res.status(500).json({ error: error.message || 'Erro ao buscar doação' });
    }
};

const addDoacaoHandler = async (req, res) => {
    try {
        const doacao = await createDoacao(req.body);
        res.status(201).json(doacao);
    } catch (error) {
        res.status(500).json({ error: error.message || 'Erro ao criar doação' });
    }
};

const updateDoacaoHandler = async (req, res) => {
    const id_doacao = parseInt(req.params.id_doacao);
    try {
        const doacao = await updateDoacao(id_doacao, req.body);
        res.status(200).json(doacao);
    } catch (error) {
        if (error.message === 'Doação não encontrada') {
            return res.status(404).json({ error: error.message });
        }
        res.status(500).json({ error: error.message || 'Erro ao atualizar doação' });
    }
};

const deleteDoacaoHandler = async (req, res) => {
    const id_doacao = parseInt(req.params.id_doacao);
    try {
        await deleteDoacao(id_doacao);
        res.status(204).send();
    } catch (error) {
        if (error.message === 'Doação não encontrada') {
            return res.status(404).json({ error: error.message });
        }
        res.status(500).json({ error: error.message || 'Erro ao deletar doação' });
    }
};

module.exports = {
    getAllDoacoesHandler,
    getDoacaoByIdHandler,
    addDoacaoHandler,
    updateDoacaoHandler,
    deleteDoacaoHandler
};
