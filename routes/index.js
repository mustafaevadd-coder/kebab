const router = require('express').Router();

router.get('/', (req, res) => res.render('index', { title: 'KEBAB' }));
router.get('/lamb', (req, res) => res.send('Шашлык из баранины'));
router.get('/beef', (req, res) => res.send('Шашлык из говядины'));
router.get('/chicken', (req, res) => res.send('Шашлык из курицы'));

module.exports = router;
