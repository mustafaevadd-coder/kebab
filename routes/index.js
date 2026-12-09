const router = require('express').Router();
const { randomBytes } = require('node:crypto');
const User = require('../models/user');

router.get('/', (req, res) => {
  req.session.greeting = 'Salam';
  res.render('index', { title: 'KEBAB' });
});

router.get('/logreg', (req, res) => {
  req.session.formToken ||= randomBytes(24).toString('hex');
  res.render('logreg', { title: 'Вход и регистрация', formToken: req.session.formToken });
});

function showError(req, res, status, message) {
  return res.status(status).render("logreg", { title: "Вход и регистрация",
    formToken: req.session.formToken, message });
}

function openSession(req, res, next, user) {
  // Старый идентификатор гостя не превращается в авторизованную сессию.
  req.session.regenerate((error) => {
    if (error) return next(error);
    req.session.userId = String(user._id);
    req.session.formToken = randomBytes(24).toString('hex');
    req.session.save((saveError) => saveError ? next(saveError) : res.redirect('/'));
  });
}

router.post('/logreg', async (req, res, next) => {
  if (!req.session.formToken || req.body.formToken !== req.session.formToken) return res.sendStatus(403);
  const username = typeof req.body.username === 'string' ? req.body.username.trim().toLowerCase() : '';
  const password = typeof req.body.password === 'string' ? req.body.password : '';
  const action = req.body.action;
  if (!/^[\p{L}\p{N}_.-]{3,32}$/u.test(username) || password.length < 8 || password.length > 128 ||
      !['login', 'register'].includes(action)) {
    return showError(req, res, 400, 'Проверьте имя пользователя и пароль.');
  }
  try {
    if (action === 'register') {
      const user = new User({ username, password });
      await user.save();
      return openSession(req, res, next, user);
    }
    const user = await User.findOne({ username }).select('+salt +passwordHash');
    if (!user || !user.checkPassword(password)) return showError(req, res, 401, 'Неверные данные для входа.');
    return openSession(req, res, next, user);
  } catch (error) {
    if (error.code === 11000) return showError(req, res, 409, 'Это имя уже занято.');
    next(error);
  }
});

router.post('/logout', (req, res, next) => {
  if (!req.session.formToken || req.body.formToken !== req.session.formToken) return res.sendStatus(403);
  req.session.destroy((error) => {
    if (error) return next(error);
    res.clearCookie('kebab.sid', { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' });
    res.redirect('/');
  });
});

module.exports = router;
