const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Серверная информация для браузера'));
app.listen(process.env.PORT || 3000, '127.0.0.1');
