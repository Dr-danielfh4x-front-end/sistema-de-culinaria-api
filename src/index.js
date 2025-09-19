import express from 'express'
import dotenv from 'dotenv'
import { errosHandler } from './middlewares/errosHandler.js' // ✅ Corrigido

// Importação de rotas
import usuarioRoutes from './routes/usuarioRoutes.js'
import chefRoutes from './routes/chefRoutes.js'
import receitaRoutes from './routes/receitaRoutes.js'
import favoritaRoutes from './routes/favoritaRoutes.js'
import comentarioRoutes from './routes/comentarioRoutes.js'

dotenv.config()

const app = express()

// Middlewares globais
app.use(express.json())
app.use('/uploads', express.static('uploads')) // para acessar imagens via URL

// Rotas principais
app.use('/api/usuarios', usuarioRoutes)
app.use('/api/chefs', chefRoutes)
app.use('/api/receitas', receitaRoutes)
app.use('/api/favoritas', favoritaRoutes)
app.use('/api/receitas', comentarioRoutes) // comentários estão ligados à receita

// Middleware de erro (sempre por último)
app.use(errosHandler)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`))
