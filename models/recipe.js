const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true, match: /^[a-z][a-z-]*$/ },
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true },
  time: String,
  summary: { type: String, required: true },
  ingredients: [String],
  steps: [String]
}, { collection: 'recipes' });

module.exports = mongoose.model('Recipe', recipeSchema);
