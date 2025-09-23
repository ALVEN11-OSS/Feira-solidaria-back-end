const jwt = require("jsonwebtoken");
const SECRET = process.env.JWT_SECRET || "minha_chave";

const autenticar = (req, res, next) => {
  try {
    console.log("===> authMiddleware: headers.authorization =", req.headers && req.headers.authorization);
    const auth = req.headers.authorization || req.headers.Authorization;
    if (!auth || !auth.startsWith("Bearer ")) {
      console.log("===> authMiddleware: token ausente ou formato inválido");
      return res.status(401).json({ error: "Token não enviado" });
    }

    const token = auth.split(" ")[1];
    const payload = jwt.verify(token, SECRET);
    console.log("===> authMiddleware: payload decodificado =", payload);

    //normaliza id para número
    const rawId = payload?.id ?? payload?.id_usuario ?? null;
    const idNum = rawId !== undefined && rawId !== null ? Number(rawId) : null;

    console.log("===> authMiddleware: rawId =", rawId, "-> idNum =", idNum);

    if (!Number.isInteger(idNum)) {
      console.log("===> authMiddleware: id inválido no token");
      return res.status(401).json({ error: "Token inválido (id do usuário ausente/inválido)" });
    }

    req.user = payload;
    req.userId = idNum;

    return next();
  } catch (err) {
    console.error("authMiddleware verify error:", err && err.stack ? err.stack : err);
    return res.status(401).json({ error: "Token inválido" });
  }
};

module.exports = { autenticar, SECRET };