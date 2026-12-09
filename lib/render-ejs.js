const render = require('ejs-locals');

// ejs-locals заполняет options.locals, а современный EJS читает плоские переменные.
module.exports = function renderEjs(file, options, done) {
  options.locals = Object.create(null);
  for (const name of ['layout', 'body']) {
    Object.defineProperty(options, name, {
      enumerable: true,
      configurable: true,
      get() { return options.locals[name]; }
    });
  }
  render(file, options, done);
};
