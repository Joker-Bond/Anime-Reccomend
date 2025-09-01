const animeService = require('../services/animeService')

// Get all anime entries
const getAllAnime = async (req, res, next) => {
  try {
    const animeList = await animeService.getAllAnime()
    res.status(200).json(animeList)
  } catch (error) {
    next(error)
  }
}

// Get a single anime by ID
const getAnime = async (req, res, next) => {
  try {
    const { id } = req.params
    const anime = await animeService.getAnimeById(id)
    if (!anime) {
      return res.status(404).json({ message: 'Anime not found' })
    }
    res.status(200).json(anime)
  } catch (error) {
    next(error)
  }
}

// Create a new anime entry
const createAnime = async (req, res, next) => {
  try {
    const animeData = req.body
    const createdAnime = await animeService.createAnime(animeData)
    res.status(201).json(createdAnime)
  } catch (error) {
    next(error)
  }
}

// Update an existing anime entry
const updateAnime = async (req, res, next) => {
  try {
    const { id } = req.params
    const updateData = req.body
    const updatedAnime = await animeService.updateAnime(id, updateData)
    if (!updatedAnime) {
      return res.status(404).json({ message: 'Anime not found' })
    }
    res.status(200).json(updatedAnime)
  } catch (error) {
    next(error)
  }
}

// Delete an anime entry
const deleteAnime = async (req, res, next) => {
  try {
    const { id } = req.params
    const deleted = await animeService.deleteAnime(id)
    if (!deleted) {
      return res.status(404).json({ message: 'Anime not found' })
    }
    res.status(204).send()
  } catch (error) {
    next(error)
  }
}

module.exports = {
  getAllAnime,
  getAnime,
  createAnime,
  updateAnime,
  deleteAnime,
}
