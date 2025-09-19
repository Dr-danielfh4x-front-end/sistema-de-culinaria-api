import jwt from 'jsonwebtoken'
import Usuario from '../models/Usuario.js'

export const autenticar = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader) return res.status(401).json({ erro: 'Token não fornecido' })

    const token = authHeader.split(' ')[1]
    if (!token) return res.status(401).json({ erro: 'Token inválido' })

    const payload = jwt.verify(token, process.env.JWT_SECRET)

    const usuario = await Usuario.findByPk(payload.id)
    if (!usuario || !usuario.ativo) {
      return res.status(403).json({ erro: 'Usuário inválido ou inativo' })
    }

    req.user = { id: usuario.id, tipo: usuario.tipoUsuario }
    next()
  } catch (error) {
    return res.status(401).json({ erro: 'Token inválido ou expirado' })
  }
}

export const isAdmin = async (req, res, next) => {
  if (req.user?.tipo !== 'admin') {
    return res.status(403).json({ erro: 'Acesso restrito a administradores' })
  }
  next()
}
