const router = require('express').Router();
router.get('/', (req, res) => res.render('index', { title: 'KEBAB' }));
module.exports = router;
