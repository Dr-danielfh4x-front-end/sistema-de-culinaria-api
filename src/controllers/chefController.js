import Chef from '../models/Chef.js'

export const criarChef = async (req, res) => {
  try {
    const chef = await Chef.create(req.body)
    res.status(201).json(chef)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

export const listarChefs = async (req, res) => {
  try {
    const chefs = await Chef.findAll()
    res.json(chefs)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const obterChef = async (req, res) => {
  try {
    const chef = await Chef.findByPk(req.params.id)
    if (!chef) return res.status(404).json({ error: 'Chef não encontrado' })
    res.json(chef)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const atualizarChef = async (req, res) => {
  try {
    const chef = await Chef.findByPk(req.params.id)
    if (!chef) return res.status(404).json({ error: 'Chef não encontrado' })
    await chef.update(req.body)
    res.json(chef)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

export const deletarChef = async (req, res) => {
  try {
    const chef = await Chef.findByPk(req.params.id)
    if (!chef) return res.status(404).json({ error: 'Chef não encontrado' })
    await chef.destroy()
    res.status(204).send()
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
