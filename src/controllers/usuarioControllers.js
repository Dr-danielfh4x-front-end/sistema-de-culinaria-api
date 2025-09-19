import Usuario from '../models/Usuario.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const registrar = async (req, res) => {
  try {
    const usuario = await Usuario.create(req.body)
    res.status(201).json({ id: usuario.id, nome: usuario.nome, email: usuario.email })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

export const login = async (req, res) => {
  try {
    const { email, senha } = req.body
    const usuario = await Usuario.findOne({ where: { email } })
    if (!usuario) return res.status(401).json({ error: 'Usuário ou senha inválidos' })

    const senhaValida = await bcrypt.compare(senha, usuario.senha)
    if (!senhaValida) return res.status(401).json({ error: 'Usuário ou senha inválidos' })

    // gera token (exemplo)
    const token = jwt.sign({ id: usuario.id, email: usuario.email }, process.env.JWT_SECRET, { expiresIn: '1h' })

    res.json({ token })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const refresh = async (req, res) => {
  // depende do seu fluxo de refresh tokens
  res.status(501).json({ error: 'Não implementado' })
}

export const logout = async (req, res) => {
  // implemente blacklist de tokens ou similar
  res.status(501).json({ error: 'Não implementado' })
}

export const perfil = async (req, res) => {
  try {
    const usuario = await Usuario.findByPk(req.user.id, { attributes: { exclude: ['senha'] } })
    res.json(usuario)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const atualizarPerfil = async (req, res) => {
  try {
    const usuario = await Usuario.findByPk(req.user.id)
    if (!usuario) return res.status(404).json({ error: 'Usuário não encontrado' })
    await usuario.update(req.body)
    res.json(usuario)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}
