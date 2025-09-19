import { Router } from 'express';
import upload from '../middlewares/upload.js';
import { autenticar } from '../middlewares/usuarioMiddleware.js';
import {
  listarReceitas,
  populares,
  obterReceita,
  criarReceita,
  atualizarReceita,
  deletarReceita,
  uploadImagem,
  removerImagem,
  curtir,
  descurtir
} from '../controllers/receitaController.js';

const router = Router();

router.get('/', listarReceitas)
router.get('/populares', populares)
router.get('/:id', obterReceita)
router.post('/', autenticar, criarReceita)
router.put('/:id', autenticar, atualizarReceita)
router.delete('/:id', autenticar, deletarReceita)
router.post('/:id/imagem', autenticar, upload.single('imagem'), uploadImagem)
router.delete('/:id/imagem', autenticar, removerImagem)
router.post('/:id/curtir', autenticar, curtir)
router.delete('/:id/curtir', autenticar, descurtir)

export default router;
