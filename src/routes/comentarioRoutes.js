import express from "express";
import { Router } from 'express'
import { criarComentario, listarComentariosReceita, mediaAvaliacao } from '../controllers/comentarioController.js'
import { autenticar } from '../middlewares/usuarioMiddleware.js'

const router = Router();

// comentários
router.post('/:id/comentarios', autenticar, criarComentario)
router.get('/:id/comentarios', listarComentariosReceita)
router.get('/:id/avaliacao/media', mediaAvaliacao)

export default router;