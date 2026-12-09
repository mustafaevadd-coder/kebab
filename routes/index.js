const router = require('express').Router();

router.get('/', (req, res) => {
  req.session.greeting = 'Salam';
  res.render('index', { title: 'KEBAB' });
});

module.exports = router;
