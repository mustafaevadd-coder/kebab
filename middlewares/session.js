const session = require('express-session');
const { randomBytes } = require('node:crypto');

if (process.env.NODE_ENV === 'production' && !process.env.SESSION_SECRET) {
  throw new Error('В production необходимо задать SESSION_SECRET.');
}

module.exports = session({
  name: 'kebab.sid',
  secret: process.env.SESSION_SECRET || randomBytes(32).toString('hex'),
  resave: false,
  saveUninitialized: true,
  cookie: {
    httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: 60 * 1000
  }
});
