# KEBAB: карта работы и проверок

Основной источник: Москалева Ю. П. «Программирование: учебный проект на JavaScript», 2024. Структура веток и архитектура сопоставлены с пособием. В примере [coffee](https://github.com/lisachechiotkina/coffee) некоторые учебные ветки указывают на общий коммит; в KEBAB у каждого пункта отдельный коммит и собственный результат проверки. Код и оформление KEBAB сделаны отдельно.

## Соответствие пособию

| Пункт | Ветка и проверенный коммит | Файлы | Фактическая проверка |
|---|---|---|---|
| 1 | [main](https://github.com/mustafaevadd-coder/kebab/tree/main) / [`852be86`](https://github.com/mustafaevadd-coder/kebab/commit/852be86c325c6a7b2fd39d5a4188532295ffc072) | README.md, package.json | Разобраны назначение Express, Node.js, MongoDB, EJS и сборка приложения |
| 2.1–2.2 | [main](https://github.com/mustafaevadd-coder/kebab/tree/main) / [`852be86`](https://github.com/mustafaevadd-coder/kebab/commit/852be86c325c6a7b2fd39d5a4188532295ffc072) | exercises/chapter-02/ | Запущены GET, форма и POST через body-parser; проверены обычное и пустое поля |
| 2.3–2.5 | [main](https://github.com/mustafaevadd-coder/kebab/tree/main) / [`852be86`](https://github.com/mustafaevadd-coder/kebab/commit/852be86c325c6a7b2fd39d5a4188532295ffc072) | app.js, bin/www, exercises/chapter-02/ | Generator, EJS, DEBUG, development и production; JavaScript выполнен Node.js и Chromium |
| 3.1 | [main](https://github.com/mustafaevadd-coder/kebab/tree/main) / [`852be86`](https://github.com/mustafaevadd-coder/kebab/commit/852be86c325c6a7b2fd39d5a4188532295ffc072) | exercises/chapter-03/queries.js, results.txt | Список баз, учебная база, коллекция, вставка и подсчёт |
| 3.2–3.3 | [main](https://github.com/mustafaevadd-coder/kebab/tree/main) / [`852be86`](https://github.com/mustafaevadd-coder/kebab/commit/852be86c325c6a7b2fd39d5a4188532295ffc072) | exercises/chapter-03/queries.js, results.txt | Выполнено 17 операций поиска и обновления документов |
| 3.4 | [main](https://github.com/mustafaevadd-coder/kebab/tree/main) / [`852be86`](https://github.com/mustafaevadd-coder/kebab/commit/852be86c325c6a7b2fd39d5a4188532295ffc072) | exercises/chapter-03/queries.js, results.txt | Выполнено 11 исправленных запросов |
| 4.1 | [main](https://github.com/mustafaevadd-coder/kebab/tree/main) / [`852be86`](https://github.com/mustafaevadd-coder/kebab/commit/852be86c325c6a7b2fd39d5a4188532295ffc072) | app.js, bin/www, routes/, views/, package-lock.json, .gitignore | Генератор с EJS, запуск и HTTP 200 |
| 4.2 | [`kebab_4_2`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_4_2) / [`29ca496`](https://github.com/mustafaevadd-coder/kebab/commit/29ca496cc87d58031fd750c6420d14a218efa88a) | `routes/index.js` | Все три коротких маршрута отдали нужный текст |
| 4.3 | [`kebab_4_3`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_4_3) / [`6c13c61`](https://github.com/mustafaevadd-coder/kebab/commit/6c13c61077b8a9974163997e70570135a84bb680) | `routes/index.js`, `views/recipe.ejs` | Маршруты отдали HTML из одного EJS-шаблона |
| 4.4 | [`kebab_4_4`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_4_4) / [`63c90d8`](https://github.com/mustafaevadd-coder/kebab/commit/63c90d8566fb579e612f6a8518b0f0433acee18d) | `app.js`, `lib/render-ejs.js`, `package.json`, `views/error.ejs`, `views/index.ejs`, `views/layout/page.ejs`, `views/recipe.ejs` | На карточке отрисовался общий макет и футер |
| 5.1 | [`kebab_5_1`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_5_1) / [`50b767e`](https://github.com/mustafaevadd-coder/kebab/commit/50b767e56917e1a798de301b910530dc863fb3c4) | `app.js`, `package.json`, `views/layout/page.ejs` | CSS и JS Bootstrap ответили HTTP 200 |
| 5.2 | [`kebab_5_2`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_5_2) / [`2952850`](https://github.com/mustafaevadd-coder/kebab/commit/2952850ebb595bee95e14cd95af08564e3a44acd) | `public/stylesheets/style.css`, `views/error.ejs`, `views/index.ejs`, `views/layout/page.ejs`, `views/recipe.ejs` | Ссылки и кнопка мобильного меню в HTML; маршруты открылись |
| 6.1 | [`kebab_6_1`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_6_1) / [`07a336e`](https://github.com/mustafaevadd-coder/kebab/commit/07a336e101e232ecd76fe8e117e25a1eda19acde) | `createDB.js`, `package.json` | MongoClient получил ping: 1 из базы kebab |
| 6.2 | [`kebab_6_2`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_6_2) / [`befe2db`](https://github.com/mustafaevadd-coder/kebab/commit/befe2dba160f516a103b9b88a3791652f231de01) | `data.js` | Шесть объектов и шесть уникальных slug |
| 6.3 | [`kebab_6_3`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_6_3) / [`3318fe1`](https://github.com/mustafaevadd-coder/kebab/commit/3318fe11eca54268a8e57757f024fbf9a3a7b52e) | `createDB.js`, `package.json` | Первый посев: 6, повтор: 0 новых записей |
| 7.1 | [`kebab_7_1`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_7_1) / [`83de9c1`](https://github.com/mustafaevadd-coder/kebab/commit/83de9c1c36f497b3fba73a4d7c83b484e98839a1) | `package.json`, `testMongoose.js` | Пример ORM сохранил и вернул запись |
| 7.2 | [`kebab_7_2`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_7_2) / [`31d992f`](https://github.com/mustafaevadd-coder/kebab/commit/31d992f9df34fa3ce400a79a1309ca894684b2cc) | `testMongoose.js` | Схема отклонила пустое имя, запись сохранилась |
| 7.3 | [`kebab_7_3`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_7_3) / [`4aa7da6`](https://github.com/mustafaevadd-coder/kebab/commit/4aa7da62f8e8bf154b21fcf46bf1ac5e82726d4b) | `models/recipe.js`, `testMongoose.js` | Mongoose прочитал баранину и проверил схему |
| 8.1 | [`kebab_8_1`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_8_1) / [`9975eca`](https://github.com/mustafaevadd-coder/kebab/commit/9975eca654583fd3d1dd5e38489c57cfb465cf84) | `app.js`, `bin/www` | Приложение установило соединение с базой kebab |
| 8.2 | [`kebab_8_2`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_8_2) / [`382683b`](https://github.com/mustafaevadd-coder/kebab/commit/382683b875a99780c2f3ac03ef3e2ca48d1af688) | `app.js`, `routes/recipes.js` | HTTP вернул slug, извлечённый из адреса |
| 8.3 | [`kebab_8_3`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_8_3) / [`7f1ca74`](https://github.com/mustafaevadd-coder/kebab/commit/7f1ca74a8f1991251b9a7b03f6222e10f816c29c) | `public/stylesheets/style.css`, `routes/recipes.js`, `views/recipe.ejs`, `views/recipes.ejs` | Каталог, две карточки MongoDB и 404 неизвестного slug |
| 8.4 | [`kebab_8_4`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_8_4) / [`312c035`](https://github.com/mustafaevadd-coder/kebab/commit/312c035221e099f36ad1ebccb6f25260dd04df3c) | `routes/index.js`, `views/index.ejs`, `views/layout/page.ejs`, `views/recipe.ejs` | Ссылки ведут на новые адреса, старый адрес даёт 404 |
| 9.1 | [`kebab_9_1`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_9_1) / [`cc4697b`](https://github.com/mustafaevadd-coder/kebab/commit/cc4697bc4d12fce375e776d5600f6fa5d5e8526d) | `app.js`, `middlewares/session.js`, `package.json` | В ответе идентификатор сессии с HttpOnly и SameSite=Lax |
| 9.2 | [`kebab_9_2`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_9_2) / [`e995e88`](https://github.com/mustafaevadd-coder/kebab/commit/e995e88efb2cc0dd2c544c0c96f7f095deb8c0c6) | `routes/index.js` | В HTTP-ответе отдельная cookie greeting |
| 9.3 | [`kebab_9_3`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_9_3) / [`fa6d8a7`](https://github.com/mustafaevadd-coder/kebab/commit/fa6d8a7aaff8ccd9562ca53c4983c23817e6bb4c) | `middlewares/session.js`, `package.json`, `routes/index.js` | Приветствие в sessions, отдельная cookie удалена из схемы |
| 9.4 | [`kebab_9_4`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_9_4) / [`bc9239d`](https://github.com/mustafaevadd-coder/kebab/commit/bc9239d31a7e9cc70191115c778243f8ac6a5447) | `app.js`, `views/index.ejs` | Счётчик увеличился с 1 до 3 при трёх переходах |
| 9.5 | [`kebab_9_5`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_9_5) / [`d939425`](https://github.com/mustafaevadd-coder/kebab/commit/d93942514728bcb64410a06df8c017d6d99b6e7d) | `app.js`, `middlewares/create-menu.js`, `views/layout/page.ejs` | Ссылки на индейку и овощи пришли из базы |
| 10.1 | [`kebab_10_1`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_10_1) / [`a0d7507`](https://github.com/mustafaevadd-coder/kebab/commit/a0d7507fc0cc53789e4a909a6677a45c6242a25f) | `public/stylesheets/style.css`, `routes/index.js`, `views/layout/page.ejs`, `views/logreg.ejs` | В HTML есть поле пароля и кнопка регистрации |
| 10.2 | [`kebab_10_2`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_10_2) / [`b2f93f2`](https://github.com/mustafaevadd-coder/kebab/commit/b2f93f29835d9960e7f48b88a7704215b2c4c650) | `models/user.js` | Пароль не является полем документа; проверка хеша различает пароли |
| 10.3 | [`kebab_10_3`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_10_3) / [`d617b82`](https://github.com/mustafaevadd-coder/kebab/commit/d617b820b98af2d78ab09a099175808b12343685) | `app.js`, `routes/index.js`, `views/logreg.ejs` | POST передал поля и вошёл в обработчик с токеном |
| 10.4 | [`kebab_10_4`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_10_4) / [`084e987`](https://github.com/mustafaevadd-coder/kebab/commit/084e987c89295b59b0ff86a29268e11a8c3f2398) | `app.js`, `middlewares/session.js`, `routes/index.js` | Регистрация и вход дали 302, неверный пароль 401; проверены поля MongoDB |
| 10.5 | [`kebab_10_5`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_10_5) / [`f0848ab`](https://github.com/mustafaevadd-coder/kebab/commit/f0848ab9bec17e17e7a1a65fc530ed4e97273784) | `app.js`, `middlewares/create-user.js`, `views/index.ejs`, `views/layout/page.ejs` | После входа шаблон показывает имя из сессии |
| 10.6 | [`kebab_10_6`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_10_6) / [`a08c59b`](https://github.com/mustafaevadd-coder/kebab/commit/a08c59b3c2c11783388567f19d180b5f609dc6bb) | `routes/index.js`, `views/logreg.ejs` | Неверный пароль 401, повторное имя 409, сообщение в форме |
| 10.7 | [`kebab_10_7`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_10_7) / [`6cd8fe4`](https://github.com/mustafaevadd-coder/kebab/commit/6cd8fe448ab69398cf71973677cdc78a93502c24) | `routes/index.js`, `views/layout/page.ejs` | Выход удаляет сессию и имя исчезает с главной |
| 10.8 | [`kebab_10_8`](https://github.com/mustafaevadd-coder/kebab/tree/kebab_10_8) / [`746bb17`](https://github.com/mustafaevadd-coder/kebab/commit/746bb17bf8ef6e91065f8b827fccea6aa41d57a4) | `middlewares/check-auth.js`, `routes/recipes.js` | Гостю 302, вошедшему 200, неверный slug 404, после выхода снова 302 |

Ветка 10.8 дополнительно содержит оформление, инструкции и объединённый тест. Список коммитов в порядке выполнения: `git log --reverse --oneline main..kebab_10_8`.

## Команды Git и смысл

- `git clone`: получить копию существующего репозитория и его историю.
- `git branch -a`: показать локальные и удалённые ветки.
- `git checkout -b kebab_…`: создать очередную ветку на текущем проверенном коммите.
- `git add`, `git commit`: сохранить конкретное изменение в истории.
- `git push origin kebab_…`: отправить только текущую учебную ветку.
- `git ls-remote origin refs/heads/kebab_…`: сверить SHA на GitHub с локальным коммитом перед следующим этапом.
- `git diff`, `git log`, `git switch`: сравнивать этапы, читать историю и переключаться.

## Итоговый запуск

Облачная проверка: Linux, Node.js 24.22.3, MongoDB 7.0.30, mongosh 2.5.10. Проверено `npm ci`. Результаты `npm test`:

```text
OK: посев 6 карточек и повтор без дубликатов
OK: cookie, счётчик, документ сессии в MongoDB
OK: каталог, ресурсы и перенаправление гостя
OK: регистрация, смена ID, в базе только соль и хеш
OK: сессия после перезапуска, вывод изменения из БД, неизвестный адрес 404
OK: выход, неверный пароль, занятое имя и повторный вход
```

Браузер:

```text
Chromium 158.0.8127.0
2.5: встроенный и внешний JavaScript, консоль и DOM — ОК
1440 × 1000: вёрстка, меню, регистрация, открытие карточки и выход — ОК
390 × 844: вёрстка, меню, регистрация, открытие карточки и выход — ОК
Ошибок JavaScript и ошибок в консоли на проверенных экранах не обнаружено.
```

На Mac автора тесты не запускались: устройство не было подключено. Инструкция для macOS находится в [README](../README.md).

## Структура отслеживаемых файлов

```text
.gitignore
README.md
app.js
bin/www
createDB.js
data.js
docs/defense.md
docs/verification.md
exercises/README.md
exercises/chapter-02/form.html
exercises/chapter-02/form.js
exercises/chapter-02/results.txt
exercises/chapter-02/runtime.html
exercises/chapter-02/runtime.js
exercises/chapter-02/simple.js
exercises/chapter-03/queries.js
exercises/chapter-03/results.txt
images-2.jpeg
images-3.jpeg
images.jpeg
index.html
lib/render-ejs.js
middlewares/check-auth.js
middlewares/create-menu.js
middlewares/create-user.js
middlewares/session.js
models/recipe.js
models/user.js
package-lock.json
package.json
public/images/favicon.svg
public/images/grill-skewers.webp
public/images/lamb-skewers.webp
public/stylesheets/style.css
routes/index.js
routes/recipes.js
routes/users.js
testMongoose.js
tests/smoke.js
views/error.ejs
views/index.ejs
views/layout/page.ejs
views/logreg.ejs
views/recipe.ejs
views/recipes.ejs
```
