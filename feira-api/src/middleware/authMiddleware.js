const jwt = require("jsonwebtoken");

const SECRET = "minha_chave_super_secreta"; // process.env.JWT_SECRET

function autenticar(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.status(401).json({ error: "Token não fornecido" });

  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ error: "Token inválido ou expirado" });

    req.userId = decoded.id;
    next();
  });
}

module.exports = { autenticar, SECRET };