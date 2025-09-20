import express from "express";
import {
  addUsuarioHandler,
  loginUsuario,
  getMe,
  updateUsuarioHandler,
  deleteUsuarioHandler,
  getAllUsuariosHandler,
  getUsuarioByIdHandler
} from "../controller/usuarioController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// AUTENTICAÇÃO
router.post("/", addUsuarioHandler);        // registrar
router.post("/login", loginUsuario); // login

// USUÁRIO
router.get("/", authMiddleware, getAllUsuariosHandler);      // todos os usuários
router.get("/me", authMiddleware, getMe);            // usuário logado
router.get("/:id", authMiddleware, getUsuarioByIdHandler);  // usuário por id
router.put("/:id", authMiddleware, updateUsuarioHandler);   // atualizar
router.delete("/:id", authMiddleware, deleteUsuarioHandler);// deletar

export default router;
