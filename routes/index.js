const router = require('express').Router();

router.get('/', (req, res) => {
  req.session.greeting = 'Salam';
  res.render('index', { title: 'KEBAB' });
});

router.get('/logreg', (req, res) => res.render('logreg', { title: 'Вход и регистрация' }));

module.exports = router;
