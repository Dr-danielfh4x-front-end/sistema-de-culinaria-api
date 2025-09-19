import Receita from '../models/Receita.js'
import Curtida from '../models/Curtida.js'
import multer from 'multer';
import path from 'path'
import fs from 'fs'

export const listarReceitas = async (req, res) => {
  try {
    const receitas = await Receita.findAll()
    res.json(receitas)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const populares = async (req, res) => {
  try {
    const receitas = await Receita.findAll({
      include: [{ model: Curtida }],
      order: [[Curtida, 'createdAt', 'DESC']],
      limit: 10,
    })
    res.json(receitas)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const obterReceita = async (req, res) => {
  try {
    const receita = await Receita.findByPk(req.params.id)
    if (!receita) return res.status(404).json({ error: 'Receita não encontrada' })
    res.json(receita)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const criarReceita = async (req, res) => {
  try {
    const receita = await Receita.create(req.body)
    res.status(201).json(receita)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

export const atualizarReceita = async (req, res) => {
  try {
    const receita = await Receita.findByPk(req.params.id)
    if (!receita) return res.status(404).json({ error: 'Receita não encontrada' })
    await receita.update(req.body)
    res.json(receita)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

export const deletarReceita = async (req, res) => {
  try {
    const receita = await Receita.findByPk(req.params.id)
    if (!receita) return res.status(404).json({ error: 'Receita não encontrada' })
    await receita.destroy()
    res.status(204).send()
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const uploadImagem = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Arquivo não enviado' })
    const receita = await Receita.findByPk(req.params.id)
    if (!receita) return res.status(404).json({ error: 'Receita não encontrada' })
   
    receita.imagemPrato = req.file.filename
    await receita.save()
    res.json(receita)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const removerImagem = async (req, res) => {
  try {
    const receita = await Receita.findByPk(req.params.id)
    if (!receita) return res.status(404).json({ error: 'Receita não encontrada' })
    if (!receita.imagemPrato) return res.status(400).json({ error: 'Nenhuma imagem para remover' })

    const imagePath = path.resolve('uploads', receita.imagemPrato)
    fs.unlinkSync(imagePath) // remove arquivo da pasta

    receita.imagemPrato = null
    await receita.save()
    res.status(204).send()
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const curtir = async (req, res) => {
  try {
    const [curtida, created] = await Curtida.findOrCreate({
      where: { usuarioId: req.user.id, receitaId: req.params.id }
    })
    if (!created) return res.status(400).json({ error: 'Você já curtiu essa receita' })
    res.status(201).json(curtida)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const descurtir = async (req, res) => {
  try {
    const curtida = await Curtida.findOne({ where: { usuarioId: req.user.id, receitaId: req.params.id } })
    if (!curtida) return res.status(404).json({ error: 'Curtida não encontrada' })
    await curtida.destroy()
    res.status(204).send()
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
