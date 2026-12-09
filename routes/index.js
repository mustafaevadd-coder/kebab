const router = require('express').Router();

router.get('/', (req, res) => {
  res.cookie('greeting', 'Salam', { httpOnly: true, sameSite: 'lax', maxAge: 60 * 1000 });
  res.render('index', { title: 'KEBAB' });
});

module.exports = router;
