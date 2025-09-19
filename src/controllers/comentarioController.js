import Comentario from '../models/Comentario.js'

export const criarComentario = async (req, res) => {
  try {
    const comentario = await Comentario.create({
      usuarioId: req.user.id, // assumindo que o middleware autenticar colocou user no req
      receitaId: req.params.id,
      texto: req.body.texto,
      avaliacao: req.body.avaliacao,
      aprovado: true,
    })
    res.status(201).json(comentario)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

export const listarComentariosReceita = async (req, res) => {
  try {
    const comentarios = await Comentario.findAll({ where: { receitaId: req.params.id } })
    res.json(comentarios)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const mediaAvaliacao = async (req, res) => {
  try {
    const media = await Comentario.findAll({
      where: { receitaId: req.params.id },
      attributes: [[Comentario.sequelize.fn('AVG', Comentario.sequelize.col('avaliacao')), 'media']],
      raw: true,
    })
    res.json({ media: parseFloat(media[0].media).toFixed(2) || 0 })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
