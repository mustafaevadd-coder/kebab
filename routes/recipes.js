const router = require('express').Router();

router.get('/', (req, res) => res.send('Каталог рецептов'));
router.get('/:slug', (req, res) => res.type('text').send('Адрес рецепта: ' + req.params.slug));

module.exports = router;
