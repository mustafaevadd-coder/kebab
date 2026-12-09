# Упражнения глав 2 и 3

## 2. Express и JavaScript

- `node exercises/chapter-02/simple.js` запускает простейший GET. Откройте `http://localhost:3000`, затем остановите Ctrl+C.
- `node exercises/chapter-02/form.js`: откройте тот же адрес, отправьте текст из формы или попробуйте пустое поле. Сервер разбирает POST через body-parser.
- `npm start`: стартовый Express Generator проверяется из `main`. Там можно выполнить `NODE_ENV=development DEBUG=kebab:* npm start`, затем перезапустить через `NODE_ENV=production npm start` и сравнить режимы.
- `node exercises/chapter-02/runtime.js` выполняет пример в Node.js. Откройте `exercises/chapter-02/runtime.html` в браузере и сравните вывод в консоли и на странице.
- Фактические ответы: `chapter-02/results.txt`; browser-результат приведён в `docs/verification.md`.

## 3. MongoDB

С запущенной MongoDB:

```bash
mongosh 'mongodb://127.0.0.1:27017/admin' --quiet --file exercises/chapter-03/queries.js
```

Каждый запуск создаёт отдельную учебную базу с новым именем `kebab_exercises_…`. Исходные данные других баз не меняются. В интерактивной оболочке `show dbs` показывает список, `use <имя>` выбирает базу, `db.help()` выводит подсказку, `show collections` перечисляет коллекции, `cls` очищает экран, `exit` закрывает оболочку. Файл `chapter-03/results.txt` содержит реальный вывод; операции № 1–10 относятся к 3.2 (FIND), № 11–17 включают задачи 3.3 (UPDATE), после них идут 11 исправлений из 3.4.
