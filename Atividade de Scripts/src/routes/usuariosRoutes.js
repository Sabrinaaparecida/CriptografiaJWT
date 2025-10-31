import express from "express";
import { UsuarioController } from "../controllers/usuarioController.js";

const router = express.Router();

router.post("/inserir", UsuarioController.inserir);
router.post("/validar", UsuarioController.validar);

export default router;