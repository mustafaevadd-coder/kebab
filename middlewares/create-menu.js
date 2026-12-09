const Recipe = require('../models/recipe');

module.exports = async function createMenu(req, res, next) {
  res.locals.nav = [];
  try {
    res.locals.nav = await Recipe.find().sort({ _id: 1 }).select('category slug -_id').lean();
    next();
  } catch (error) { next(error); }
};
