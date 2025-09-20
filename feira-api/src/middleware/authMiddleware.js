import jwt from "jsonwebtoken";

// Se tiver .env, pega de lá; senão usa segredo default
const JWT_SECRET = process.env.JWT_SECRET || "segredo123";

/**
 * Middleware de autenticação
 * Protege rotas que precisam de usuário logado
 */
export const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "Token não fornecido" });
  }

  // Espera formato "Bearer <token>"
  const [, token] = authHeader.split(" ");

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.id; // salva o id do usuário no req
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token inválido" });
  }
};
