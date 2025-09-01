const express = require('express');
const { body, param, query, validationResult } = require('express-validator');
const asyncHandler = require('../middleware/asyncHandler');
const animeController = require('../controllers/animeController');

const router = express.Router();

// Middleware to handle validation results
function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}

// GET /api/anime - Retrieve all anime entries
router.get(
  '/',
  asyncHandler(animeController.getAllAnime)
);

// GET /api/anime/:id - Retrieve a single anime by its ID
router.get(
  '/:id',
  param('id').isMongoId(),
  validate,
  asyncHandler(animeController.getAnimeById)
);

// POST /api/anime - Create a new anime entry
router.post(
  '/',
  [
    body('title').isString().notEmpty(),
    body('description').optional().isString(),
    body('episodes').optional().isInt({ min: 1 })
  ],
  validate,
  asyncHandler(animeController.createAnime)
);

// PUT /api/anime/:id - Update an existing anime entry
router.put(
  '/:id',
  [
    param('id').isMongoId(),
    body('title').optional().isString(),
    body('description').optional().isString(),
    body('episodes').optional().isInt({ min: 1 })
  ],
  validate,
  asyncHandler(animeController.updateAnime)
);

// DELETE /api/anime/:id - Remove an anime entry
router.delete(
  '/:id',
  param('id').isMongoId(),
  validate,
  asyncHandler(animeController.deleteAnime)
);

// GET /api/anime/search?q=term - Search anime by title or keywords
router.get(
  '/search',
  query('q').isString().notEmpty(),
  validate,
  asyncHandler(animeController.searchAnime)
);

module.exports = router;
