import { Router } from 'express'
import { autenticar, isAdmin } from '../middlewares/usuarioMiddleware.js'
import { adicionar, remover, listar, detalhe, adminListarTodas } from '../controllers/favoritaController.js'


const router = Router()
router.post('/', autenticar, adicionar)
router.get('/', autenticar, listar)
router.get('/:id', autenticar, detalhe)
router.delete('/:id', autenticar, remover)
router.get('/admin/todas', autenticar, isAdmin, adminListarTodas)
export default router;