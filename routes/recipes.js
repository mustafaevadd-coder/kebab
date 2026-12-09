const router = require('express').Router();
const Recipe = require('../models/recipe');
const checkAuth = require('../middlewares/check-auth');

router.get('/', async (req, res, next) => {
  try {
    const recipes = await Recipe.find().sort({ _id: 1 }).lean();
    res.render('recipes', { title: 'Рецепты', recipes });
  } catch (error) { next(error); }
});

router.get('/:slug', checkAuth, async (req, res, next) => {
  try {
    const recipe = await Recipe.findOne({ slug: req.params.slug }).lean();
    if (!recipe) return next();
    res.render('recipe', { title: recipe.name, summary: recipe.summary, recipe });
  } catch (error) { next(error); }
});

module.exports = router;
