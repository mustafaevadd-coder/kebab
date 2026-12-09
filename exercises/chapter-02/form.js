const express = require('express');
const bodyParser = require('body-parser');
const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.get('/', (req, res) => res.sendFile(__dirname + '/form.html'));
app.post('/submit_result', (req, res) => {
  const text = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
  res.type('text').send(text ? 'Вы отправили на сервер текст: ' + text : 'Вы отправили на сервер пустую строку');
});
app.listen(process.env.PORT || 3000, '127.0.0.1');
