const router = require('express').Router();
const { randomBytes } = require('node:crypto');

router.get('/', (req, res) => {
  req.session.greeting = 'Salam';
  res.render('index', { title: 'KEBAB' });
});

router.get('/logreg', (req, res) => {
  req.session.formToken ||= randomBytes(24).toString('hex');
  res.render('logreg', { title: 'Вход и регистрация', formToken: req.session.formToken });
});

router.post('/logreg', (req, res) => {
  if (!req.session.formToken || req.body.formToken !== req.session.formToken) return res.sendStatus(403);
  const username = typeof req.body.username === 'string' ? req.body.username.trim() : '';
  const password = typeof req.body.password === 'string' ? req.body.password : '';
  if (!username || !password) return res.sendStatus(400);
  res.type('text').send('Форма получена для: ' + username);
});

module.exports = router;
