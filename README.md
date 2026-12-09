# KEBAB / На углях

Информационный учебный сайт о халяльном шашлыке: рецепты, маринады и советы по приготовлению на углях. Автор проекта: **Мустафаева Динара Диляверовна**. Финальная ветка: `kebab_10_8`.

## Запуск на macOS Sequoia и в VS Code

Если Node.js, Git и MongoDB уже установлены, не переустанавливайте их. На Mac нужен Node.js 22 или 24, npm, Git и запущенный локальный сервер MongoDB. На macOS для установки MongoDB удобно использовать [Homebrew](https://brew.sh/) и [официальную инструкцию MongoDB 7.0](https://www.mongodb.com/docs/v7.0/tutorial/install-mongodb-on-os-x/). Сам VS Code можно открыть из папки проекта с помощью `code .`, если в VS Code включена команда `Shell Command: Install 'code' command in PATH`. Иначе откройте папку через **File → Open Folder**.

Установка недостающих компонентов (команды для Mac с уже установленным Homebrew):

```bash
brew install node@22
export PATH="$(brew --prefix node@22)/bin:$PATH"
brew tap mongodb/brew
brew install mongodb-community@7.0
brew services start mongodb-community@7.0
node -v
npm -v
git --version
mongosh --quiet --eval 'db.runCommand({ping: 1})'
```

Если MongoDB запущена в другой версии или другим способом, используйте её, не запускайте второй экземпляр на том же порту. Homebrew нужен для установки на Mac, на Linux не требуется.

В терминале VS Code:

```bash
git clone https://github.com/mustafaevadd-coder/kebab.git
cd kebab
git switch kebab_10_8
npm ci
npm run seed
npm start
```

Откройте [http://localhost:3000](http://localhost:3000). Сначала откройте каталог или создайте учебный аккаунт, затем зайдите в карточку рецепта. Остановка сервера: **Ctrl+C**. Если MongoDB запускалась специально для проекта и больше не используется, её можно остановить командой `brew services stop mongodb-community@7.0`.

По умолчанию приложение использует `mongodb://127.0.0.1:27017/kebab`. Если это имя уже занято вашей базой, для проверки можно выбрать другое:

```bash
export MONGODB_URI=mongodb://127.0.0.1:27017/kebab_school
npm run seed
npm start
```

Посев добавляет отсутствующие карточки и не заменяет существующие документы. Для сохранения локальной сессии после перезапуска задайте одной команде или в своём окружении постоянный `SESSION_SECRET`; не добавляйте его в Git. При обычном локальном запуске без этой переменной адрес доступен только с текущего компьютера, а ключ создаётся на время работы процесса.

## Демонстрация по этапам

```bash
git branch -a
git switch kebab_4_4
npm ci
npm start
```

После остановки приложения переключитесь на другую ветку и повторите `npm ci`. С 6.3 есть `npm run seed`; с 8.1 перед запуском приложения должна работать MongoDB. Для 4.2–8.3 учитывайте адреса конкретной ветки: короткие маршруты `/lamb`, `/beef` и `/chicken` заменяются адресами `/recipes/:slug` в 8.4. Ветки `main`, `first` и `second` сохранены; финальная ветка не слита в `main`. Старый статический шаблон остался в `index.html` и не запускает Express.

- [Подготовка к защите и структура файлов](docs/defense.md)
- [Таблица соответствия этапов, Git и результаты проверок](docs/verification.md)
- [Упражнения Express](exercises/chapter-02/) и [вывод MongoDB](exercises/chapter-03/results.txt)

## Самостоятельная проверка

С запущенной локальной MongoDB выполните `npm test`. Скрипт использует локальный порт 3300 и новую базу `kebab_test_…`, не удаляя и не изменяя базы пользователя. Порт тестового HTTP-сервера можно переопределить переменной `TEST_HTTP_PORT`. Порт локальной MongoDB для теста: `TEST_MONGO_PORT`.

Сайт учебный. Это не готовый публичный сервис; для публикации нужны HTTPS, настройки окружения и отдельная проверка безопасности.
