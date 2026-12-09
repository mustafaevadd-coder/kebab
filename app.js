const mongoose = require('mongoose');
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.engine('ejs', require('./lib/render-ejs'));

app.use(logger('dev'));
app.use(express.json());
app.use(require('body-parser').urlencoded({ extended: false, limit: '8kb' }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/vendor/bootstrap', express.static(path.dirname(require.resolve('bootstrap/package.json')) + '/dist'));
app.use(require('./middlewares/session'));
app.use((req, res, next) => {
  if (req.method === 'GET') req.session.counter = (req.session.counter || 0) + 1;
  res.locals.counter = req.session.counter || 0;
  next();
});

app.use(require('./middlewares/create-menu'));
app.use(require('./middlewares/create-user'));
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/recipes', require('./routes/recipes'));

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.title = "Ошибка";
  res.locals.message = err.status === 404 ? "Страница не найдена" : "Не удалось загрузить страницу";
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

app.connectDatabase = function () {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/kebab';
  return mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 }).then(async () => { await require('./models/user').init(); });
};
module.exports = app;
