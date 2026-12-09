const mongoose = require('mongoose');
const { randomBytes, scryptSync, timingSafeEqual } = require('node:crypto');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true, lowercase: true,
    match: /^[\p{L}\p{N}_.-]{3,32}$/u },
  salt: { type: String, required: true, select: false },
  passwordHash: { type: String, required: true, select: false },
  createdAt: { type: Date, default: Date.now }
}, { collection: 'users' });

// Виртуальное поле изменяет хеш, но не сохраняется в MongoDB.
userSchema.virtual('password').set(function (password) {
  this.salt = randomBytes(16).toString('hex');
  this.passwordHash = scryptSync(password, this.salt, 64).toString('hex');
});

userSchema.methods.checkPassword = function (password) {
  const storedHash = Buffer.from(this.passwordHash, 'hex');
  const calculatedHash = scryptSync(password, this.salt, storedHash.length);
  return timingSafeEqual(storedHash, calculatedHash);
};

module.exports = mongoose.model('User', userSchema);
