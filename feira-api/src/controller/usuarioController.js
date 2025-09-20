import prisma from "../prisma.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "segredo123";

// Listar todos os usuários (sem retornar senha)
export const getAllUsuariosHandler = async (req, res) => {
  try {
    const usuarios = await prisma.usuario.findMany();
    const safe = usuarios.map(({ senhaHash, ...rest }) => rest);
    return res.json(safe);
  } catch (err) {
    console.error("Erro ao listar usuários:", err);
    return res.status(500).json({ error: "Erro interno no servidor" });
  }
};

// Pegar usuário por id
export const getUsuarioByIdHandler = async (req, res) => {
  try {
    const rawId = req.params.id_usuario ?? req.params.id ?? req.params.idUsuario;
    const id = parseInt(rawId);
    if (Number.isNaN(id)) return res.status(400).json({ error: "ID inválido" });

    const usuario = await prisma.usuario.findUnique({ where: { id_usuario: id } });
    if (!usuario) return res.status(404).json({ error: "Usuário não encontrado" });

    const { senhaHash, ...safe } = usuario;
    return res.json(safe);
  } catch (err) {
    console.error("Erro ao buscar usuário:", err);
    return res.status(500).json({ error: "Erro interno no servidor" });
  }
};

// Criar usuário (aceita `name` ou `nome` e `password` ou `senha` do front)
export const addUsuarioHandler = async (req, res) => {
  try {
    const name = req.body.name ?? req.body.nome;
    const email = req.body.email;
    const password = req.body.password ?? req.body.senha;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "name, email e password são obrigatórios" });
    }

    // Checa se email já existe
    const existente = await prisma.usuario.findUnique({ where: { email } });
    if (existente) return res.status(400).json({ error: "Email já cadastrado" });

    const senhaHash = await bcrypt.hash(password, 10);

    const novo = await prisma.usuario.create({
      data: {
        nome: name,
        email,
        senhaHash,
      },
    });

    const { senhaHash: _, ...safe } = novo;
    return res.status(201).json(safe);
  } catch (err) {
    console.error("Erro ao criar usuário:", err);
    // caso seja erro de unique constraint do Prisma
    if (err?.code === "P2002") return res.status(400).json({ error: "Email já cadastrado" });
    return res.status(500).json({ error: "Erro interno no servidor" });
  }
};

// Atualizar usuário (hash da senha se enviada)
export const updateUsuarioHandler = async (req, res) => {
  try {
    const rawId = req.params.id_usuario ?? req.params.id ?? req.params.idUsuario;
    const id = parseInt(rawId);
    if (Number.isNaN(id)) return res.status(400).json({ error: "ID inválido" });

    const nome = req.body.name ?? req.body.nome;
    const email = req.body.email;
    const password = req.body.password ?? req.body.senha;

    const data = {};
    if (nome) data.nome = nome;
    if (email) data.email = email;
    if (password) data.senhaHash = await bcrypt.hash(password, 10);

    const updated = await prisma.usuario.update({ where: { id_usuario: id }, data });
    const { senhaHash, ...safe } = updated;
    return res.json(safe);
  } catch (err) {
    console.error("Erro ao atualizar usuário:", err);
    if (err?.code === "P2025") return res.status(404).json({ error: "Usuário não encontrado" });
    return res.status(500).json({ error: "Erro interno no servidor" });
  }
};

// Deletar usuário
export const deleteUsuarioHandler = async (req, res) => {
  try {
    const rawId = req.params.id_usuario ?? req.params.id ?? req.params.idUsuario;
    const id = parseInt(rawId);
    if (Number.isNaN(id)) return res.status(400).json({ error: "ID inválido" });

    await prisma.usuario.delete({ where: { id_usuario: id } });
    return res.json({ message: "Usuário deletado com sucesso" });
  } catch (err) {
    console.error("Erro ao deletar usuário:", err);
    if (err?.code === "P2025") return res.status(404).json({ error: "Usuário não encontrado" });
    return res.status(500).json({ error: "Erro interno no servidor" });
  }
};

// Login (aceita `password` ou `senha`) - retorna token
export const loginUsuario = async (req, res) => {
  try {
    const email = req.body.email;
    const password = req.body.password ?? req.body.senha;

    if (!email || !password) return res.status(400).json({ error: "Email e senha são obrigatórios" });

    const usuario = await prisma.usuario.findUnique({ where: { email } });
    if (!usuario) return res.status(401).json({ error: "Email ou senha inválidos" });

    const senhaCorreta = await bcrypt.compare(password, usuario.senhaHash);
    if (!senhaCorreta) return res.status(401).json({ error: "Email ou senha inválidos" });

    const token = jwt.sign({ id: usuario.id_usuario, email: usuario.email }, JWT_SECRET, { expiresIn: "1d" });

    return res.json({ token });
  } catch (err) {
    console.error("Erro no login:", err);
    return res.status(500).json({ error: "Erro interno no servidor" });
  }
};

// Retorna dados do usuário logado (assume middleware que popula req.user.id)
export const getMe = async (req, res) => {
  try {
    const userId = req.user?.id ?? req.userId ?? req.user;
    const id = parseInt(userId);
    if (Number.isNaN(id)) return res.status(400).json({ error: "Token inválido ou usuário não encontrado" });

    const usuario = await prisma.usuario.findUnique({ where: { id_usuario: id } });
    if (!usuario) return res.status(404).json({ error: "Usuário não encontrado" });

    const { senhaHash, ...safe } = usuario;
    return res.json(safe);
  } catch (err) {
    console.error("Erro ao buscar usuário logado:", err);
    return res.status(500).json({ error: "Erro interno no servidor" });
  }
};

export {
  getAllUsuariosHandler,
  getUsuarioByIdHandler,
  addUsuarioHandler,
  updateUsuarioHandler,
  deleteUsuarioHandler,
  loginUsuarioHandler,
  getMeHandler,
};
