const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { SECRET } = require("../middleware/authMiddleware");
const { getAllUsuarios, getUsuarioByIdOrEmail, getUsuarioById, createUsuario, updateUsuario, deleteUsuario } = require('../models/usuarioModel');
const prisma = require("../prisma");
const { none } = require("../middleware/upload");

const getAllUsuariosHandler = async (req, res) => {
    try {
        const usuarios = await getAllUsuarios();
        res.status(200).json(usuarios);
    } catch (error) {
        res.status(500).json({ error: error.message || "Erro ao buscar usuários" });
    }
};

const getUsuarioByIdHandler = async (req, res) => {
    const id = parseInt(req.params.id_usuario);

    try {
        const usuario = await getUsuarioById(id);

        if (!usuario) {
            return res.status(404).json({ error: "Usuário não encontrado" });
        }

        res.status(200).json(usuario);
    } catch (error) {
        res.status(500).json({ error: error.message || "Erro ao buscar usuário" });
    }
};

const createUsuarioHandler = async (req, res) => {
    const { nome, email, senhaHash, telefone, cidade, bairro } = req.body;

    if (!nome) {
        return res.status(400).json({ error: "Nome é obrigatório" });
    }

    try {
        const usuario = await createUsuario(nome, email, senhaHash, telefone, cidade, bairro);
        res.status(201).json(usuario);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updateUsuarioHandler = async (req, res) => {
    const id_usuario = parseInt(req.params.id_usuario);
    const { nome, email, senhaHash, telefone, cidade, bairro } = req.body;

    if (!nome) {
        return res.status(400).json({ error: "Nome é obrigatório" });
    }

    try {
        const usuario = await updateUsuario(id_usuario, nome, email, senhaHash, telefone, cidade, bairro);
        res.status(200).json(usuario);
    } catch (error) {
        if (error.message === 'Usuario não encontrado') {
            return res.status(404).json({ error: "Usuário não encontrado" });
        }
        res.status(500).json({ error: error.message || "Erro ao atualizar usuário" });
    }
};

const deleteUsuarioHandler = async (req, res) => {
    const id_usuario = parseInt(req.params.id_usuario);

    try {
        await deleteUsuario(id_usuario);
        res.status(200).json({ message: "Usuário deletado com sucesso" });
    } catch (error) {
        if (error.message === 'Usuario não encontrado') {
            return res.status(404).json({ error: "Usuário não encontrado" });
        }
        res.status(500).json({ error: error.message || "Erro ao deletar usuário" });
    }
};

const loginUsuarioHandler = async (req, res) => {
    const { email, senha } = req.body;

    try {
        if (!email || !senha) {
            return res.status(400).json({ error: "Email e senha são obrigatórios" });
        }

        const usuario = await getUsuarioByIdOrEmail(email);

        if (!usuario) {
            return res.status(401).json({ error: "Email ou senha inválidos" });
        }

        const senhaValida = await bcrypt.compare(senha, usuario.senhaHash);
        if (!senhaValida) {
            return res.status(401).json({ error: "Email ou senha inválidos" });
        }

        const token = jwt.sign({ id: usuario.id_usuario }, SECRET, { expiresIn: "1h" });

        return res.json({ token, usuario: { id_usuario: usuario.id_usuario, nome: usuario.nome, email: usuario.email, avatarUrl: usuario.avatarUrl } });
    } catch (error) {
        console.error("LoginUsuarioHandler error:", error);
        return res.status(500).json({error: error.message || "Erro interno"})
    }
};

const getMeHandler = async (req, res) => {
    try {
        console.log("getMeHandler chamado, req.user =", req.user, "re.userId =", req.userId);
        const idFromReq = req.userId ?? (req.user && (req.user.id ?? req.user.id_usuario));
        if (!idFromReq) {
            console.log("===> getMeHandler: id do usuário ausente. Não autenticado.");
            return res.status(401).json({error: "Usuário não autenticado"});
        }

        const idNum = Number(idFromReq);
        if (!Number.isInteger(idNum)) {
            console.log("===> getMeHandler: id inválido recebido:", idFromReq);
            return res.status(400).json({error: "ID do usuário inválido"})
        }

        const usuario = await getUsuarioById(idNum);
        console.log("===> getMeHandler: usuário do model =", !!usuario, usuario ? {id: usuario.id_usuario, email: usuario.email} : null);

        if (!usuario) return res.status(404).json({ error: "Usuário não encontrado" });

        return res.json({id: usuario.id_usuario, nome: usuario.nome, email: usuario.email, avatarUrl: usuario.avatarUrl});
    } catch (error) {
        console.log("getMeHandler error:", error && error.stack ? error.stack : error);
        return res.status(500).json({error: error.message || "Erro interno"});
    }
};

const uploadAvatarHandler = async (req, res) => {
    try {
        const userId = req.userId || (req.params && Number(req.params.id_usuario)); //userId preenchido pelo authMiddleware

        if (!userId) return res.status(401).json({ error: "Usuário não autenticado" });
        if (!req.file) return res.status(400).json({ error: "Arquivo não enviado" });

        const avatarUrl = `/uploads/${req.file.filename}`;

        const updated = await prisma.usuario.update({
            where: { id_usuario: Number(userId) },
            data: { avatarUrl },
        });

        return res.status(200).json({ avatarUrl, usuario: updated });
    } catch (err) {
        console.error("uploadAvatarHandler:", err);
        return res.status(500).json({ error: "Erro ao enviar avatar" });
    }
};

module.exports = {
    getAllUsuariosHandler,
    getUsuarioByIdHandler,
    createUsuarioHandler,
    updateUsuarioHandler,
    deleteUsuarioHandler,
    loginUsuarioHandler,
    getMeHandler,
    uploadAvatarHandler
};