module.exports = function checkAuth(req, res, next) {
  if (!res.locals.user) return res.redirect('/logreg');
  next();
};
