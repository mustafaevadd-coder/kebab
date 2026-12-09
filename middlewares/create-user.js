const User = require('../models/user');

module.exports = async function createUser(req, res, next) {
  res.locals.user = null;
  res.locals.formToken = req.session.formToken || '';
  try {
    if (req.session.userId) res.locals.user = await User.findById(req.session.userId).select('username').lean();
    next();
  } catch (error) { next(error); }
};
