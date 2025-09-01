const mongoose = require('mongoose');
const { Schema, model } = mongoose;

const AnimeSchema = new Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String },
  episodes: { type: Number, default: 0 },
  rating: { type: Number, min: 0, max: 10 },
  genres: [{ type: String }],
  imageUrl: { type: String },
  releaseDate: { type: Date },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

AnimeSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = model('Anime', AnimeSchema);
