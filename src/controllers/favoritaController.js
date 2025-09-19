import Favorita from '../models/Favorita.js'

export const adicionar = async (req, res) => {
  try {
    const favorita = await Favorita.create({ usuarioId: req.user.id, ...req.body })
    res.status(201).json(favorita)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

export const remover = async (req, res) => {
  try {
    const favorita = await Favorita.findByPk(req.params.id)
    if (!favorita) return res.status(404).json({ error: 'Favorita não encontrada' })
    if (favorita.usuarioId !== req.user.id) return res.status(403).json({ error: 'Sem permissão' })
    await favorita.destroy()
    res.status(204).send()
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const listar = async (req, res) => {
  try {
    const favoritas = await Favorita.findAll({ where: { usuarioId: req.user.id } })
    res.json(favoritas)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const detalhe = async (req, res) => {
  try {
    const favorita = await Favorita.findByPk(req.params.id)
    if (!favorita) return res.status(404).json({ error: 'Favorita não encontrada' })
    if (favorita.usuarioId !== req.user.id) return res.status(403).json({ error: 'Sem permissão' })
    res.json(favorita)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const adminListarTodas = async (req, res) => {
  try {
    const favoritas = await Favorita.findAll()
    res.json(favoritas)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
