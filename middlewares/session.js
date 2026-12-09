const session = require('express-session');
const MongoStore = require('connect-mongo');
const { randomBytes } = require('node:crypto');

if (process.env.NODE_ENV === 'production' && !process.env.SESSION_SECRET) {
  throw new Error('В production необходимо задать SESSION_SECRET.');
}

module.exports = session({
  name: 'kebab.sid',
  secret: process.env.SESSION_SECRET || randomBytes(32).toString('hex'),
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/kebab',
    collectionName: 'sessions'
  }),
  cookie: {
    httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: 12 * 60 * 60 * 1000
  }
});
