const mongoose = require('mongoose');

const { Schema } = mongoose;

const GenreSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: false,
    collection: 'genres',
  }
);

module.exports = mongoose.model('Genre', GenreSchema);
