import { Router } from 'express'
import { criarChef, listarChefs, obterChef, atualizarChef, deletarChef } from '../controllers/chefController.js'
import { autenticar, isAdmin } from '../middlewares/usuarioMiddleware.js'


const router = Router()
router.get('/', listarChefs)
router.get('/:id', obterChef)
router.post('/', autenticar, isAdmin, criarChef)
router.put('/:id', autenticar, isAdmin, atualizarChef)
router.delete('/:id', autenticar, isAdmin, deletarChef)
export default router;