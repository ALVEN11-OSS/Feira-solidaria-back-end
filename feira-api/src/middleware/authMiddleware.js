const jwt = require("jsonwebtoken");
const SECRET = process.env.JWT_SECRET || "minha_chave";

const autenticar = (req, res, next) => {
  console.log("===> Entrou no authMiddleware, headers:", req.headers.authorization);
  const auth = req.headers.authorization || req.headers.Authorization;
  if (!auth || !auth.startsWith("Bearer ")) {
    console.log("===> authMiddleware: token ausente ou formato inválido");
    return res.status(401).json({ error: "Token não enviado" });
  }

  const token = auth.split(" ")[1];
  try {
    const payload = jwt.verify(token, SECRET);
    console.log("===> authMiddleware: token verificado, payload =", payload);
    req.user = payload;
    req.userId = payload.id ?? payload.id_usuario ?? null; // id colocado no token durante login
    console.log("===> authMiddleware: req.userId setado =", req.userId);
    return next();
  } catch (err) {
    console.error("authMiddleware verify error:", err);
    return res.status(401).json({ error: "Token inválido" });
  }
};

module.exports = { autenticar, SECRET };