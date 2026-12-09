const router = require('express').Router();

router.get('/', (req, res) => res.render('index', { title: 'KEBAB' }));
router.get('/lamb', (req, res) => res.render('recipe', { title: 'Шашлык из баранины',
  summary: 'Баранина с луком, зирой и щепоткой кориандра.' }));
router.get('/beef', (req, res) => res.render('recipe', { title: 'Шашлык из говядины',
  summary: 'Говядина с луком и сладкой паприкой.' }));
router.get('/chicken', (req, res) => res.render('recipe', { title: 'Шашлык из курицы',
  summary: 'Курица с натуральным йогуртом и лимоном.' }));

module.exports = router;
