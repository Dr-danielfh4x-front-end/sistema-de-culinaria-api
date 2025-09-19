import { Router } from 'express'
import { autenticar } from '../middlewares/usuarioMiddleware.js'
import { registrar, login, refresh, logout, perfil, atualizarPerfil } from '../controllers/usuarioControllers.js'


const router = Router()
router.post('/registro', registrar)
router.post('/login', login)
router.post('/refresh', refresh)
router.post('/logout', autenticar, logout)
router.get('/perfil', autenticar, perfil)
router.put('/perfil', autenticar, atualizarPerfil)
export default router;