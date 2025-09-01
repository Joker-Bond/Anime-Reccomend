const express = require('express');
const router = express.Router();
const { body, param, validationResult } = require('express-validator');
const asyncHandler = require('../middleware/asyncHandler');
const Genre = require('../models/genre');

// Get all genres
router.get('/', asyncHandler(async (req, res) => {
  const genres = await Genre.find().sort('name');
  res.json(genres);
}));

// Get genre by ID
router.get('/:id',
  param('id').isMongoId(),
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const genre = await Genre.findById(req.params.id);
    if (!genre) {
      return res.status(404).json({ message: 'Genre not found' });
    }
    res.json(genre);
  })
);

// Create a new genre
router.post('/',
  body('name').isString().trim().notEmpty(),
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const genre = new Genre({ name: req.body.name });
    await genre.save();
    res.status(201).json(genre);
  })
);

// Update an existing genre
router.put('/:id',
  param('id').isMongoId(),
  body('name').optional().isString().trim(),
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const genre = await Genre.findByIdAndUpdate(
      req.params.id,
      { name: req.body.name },
      { new: true, runValidators: true }
    );
    if (!genre) {
      return res.status(404).json({ message: 'Genre not found' });
    }
    res.json(genre);
  })
);

// Delete a genre
router.delete('/:id',
  param('id').isMongoId(),
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const genre = await Genre.findByIdAndDelete(req.params.id);
    if (!genre) {
      return res.status(404).json({ message: 'Genre not found' });
    }
    res.status(204).end();
  })
);

module.exports = router;
