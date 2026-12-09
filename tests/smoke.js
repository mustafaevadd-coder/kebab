const assert = require('node:assert/strict');
const { spawn, spawnSync } = require('node:child_process');
const { randomBytes } = require('node:crypto');
const { once } = require('node:events');
const { MongoClient } = require('mongodb');

const dbName = 'kebab_test_' + randomBytes(5).toString('hex');
const uri = 'mongodb://127.0.0.1:' + (process.env.TEST_MONGO_PORT || 27017) + '/' + dbName;
const port = process.env.TEST_HTTP_PORT || '3300';
const env = { ...process.env, MONGODB_URI: uri, NODE_ENV: 'test', PORT: port, HOST: '127.0.0.1',
  SESSION_SECRET: randomBytes(32).toString('hex') };
const base = 'http://127.0.0.1:' + port;
const username = 'demo-student';
const password = 'demo-fixture-only';
let server, sessionCookie = '', formToken = '';

function step(text) { console.log('OK: ' + text); }
async function request(path, fields) {
  const headers = {};
  if (sessionCookie) headers.cookie = sessionCookie;
  if (fields) headers['content-type'] = 'application/x-www-form-urlencoded';
  const response = await fetch(base + path, { headers, redirect: 'manual',
    method: fields ? 'POST' : 'GET', body: fields ? new URLSearchParams(fields) : undefined });
  const cookies = response.headers.getSetCookie();
  const updated = cookies.find(cookie => cookie.startsWith('kebab.sid='));
  if (updated) sessionCookie = updated.split(';')[0];
  const text = await response.text();
  const match = text.match(/name="formToken" value="([^"]+)"/);
  if (match) formToken = match[1];
  return { response, text, cookies };
}
async function start() {
  server = spawn(process.execPath, ['./bin/www'], { env, stdio: 'inherit' });
  for (let i = 0; i < 80; i += 1) {
    if (server.exitCode !== null) throw new Error('Сервер не запустился');
    try {
      const response = await fetch(base + '/images/favicon.svg');
      if (response.ok) return;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw new Error('Сервер не ответил');
}
async function stop() {
  if (server && server.exitCode === null && server.signalCode === null) {
    const ended = once(server, 'exit');
    server.kill();
    await ended;
  }
}
function seed() {
  const child = spawnSync(process.execPath, ['createDB.js'], { env, encoding: 'utf8' });
  assert.equal(child.status, 0, child.stderr);
  return child.stdout;
}

async function main() {
  assert.match(seed(), /Добавлено: 6 \| Всего: 6/);
  assert.match(seed(), /Добавлено: 0 \| Всего: 6/);
  step('посев 6 карточек и повтор без дубликатов');
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 3000 });
  try {
    await client.connect();
    await start();
    let result = await request('/');
    assert.equal(result.response.status, 200);
    assert.match(result.text, /Посещений в этой сессии: <strong>1<\/strong>/);
    assert.ok(result.cookies.some(cookie => /kebab\.sid=.*HttpOnly.*SameSite=Lax/i.test(cookie)));
    await request('/recipes');
    assert.match((await request('/')).text, /Посещений в этой сессии: <strong>3<\/strong>/);
    assert.ok(await client.db().collection('sessions').countDocuments() >= 1);
    step('cookie, счётчик, документ сессии в MongoDB');

    const catalog = await request('/recipes');
    assert.equal(catalog.response.status, 200);
    assert.equal((catalog.text.match(/class="recipe-card"/g) || []).length, 6);
    for (const file of ['/images/lamb-skewers.webp', '/images/grill-skewers.webp',
      '/vendor/bootstrap/css/bootstrap.min.css', '/vendor/bootstrap/js/bootstrap.bundle.min.js']) {
      const asset = await fetch(base + file);
      assert.equal(asset.status, 200);
      assert.ok((await asset.arrayBuffer()).byteLength > 1000);
    }
    result = await request('/recipes/lamb');
    assert.equal(result.response.headers.get('location'), '/logreg');
    assert.equal(result.response.status, 302);
    step('каталог, ресурсы и перенаправление гостя');

    await request('/logreg');
    const guestCookie = sessionCookie;
    assert.equal((await request('/logreg', { action:'register', username, password })).response.status, 403);
    result = await request('/logreg', { formToken, action:'register', username, password });
    assert.equal(result.response.status, 302);
    assert.notEqual(guestCookie, sessionCookie);
    assert.match((await request('/')).text, /Салам, <strong>demo-student<\/strong>/);
    const user = await client.db().collection('users').findOne({ username });
    assert.ok(user && !('password' in user) && user.salt.length === 32 && user.passwordHash.length === 128);
    assert.notEqual(user.passwordHash, password);
    step('регистрация, смена ID, в базе только соль и хеш');

    await stop();
    await start();
    assert.match((await request('/recipes/lamb')).text, /700 г халяльной бараньей лопатки/);
    // Меняем рецепт только в уникальной тестовой базе: результат должен появиться в HTML.
    await client.db().collection('recipes').updateOne({ slug:'lamb' }, { $set:{ summary:'Проверка чтения из базы' } });
    assert.match((await request('/recipes/lamb')).text, /Проверка чтения из базы/);
    assert.equal((await request('/recipes/missing')).response.status, 404);
    step('сессия после перезапуска, вывод изменения из БД, неизвестный адрес 404');

    assert.equal((await request('/logout', { formToken })).response.status, 302);
    assert.equal((await request('/recipes/lamb')).response.status, 302);
    await request('/logreg');
    result = await request('/logreg', { formToken, action:'login', username, password:'different-fixture' });
    assert.equal(result.response.status, 401);
    assert.match(result.text, /Неверные данные/);
    result = await request('/logreg', { formToken, action:'register', username, password });
    assert.equal(result.response.status, 409);
    assert.match(result.text, /уже занято/);
    result = await request('/logreg', { formToken, action:'login', username, password });
    assert.equal(result.response.status, 302);
    assert.equal((await request('/recipes/lamb')).response.status, 200);
    step('выход, неверный пароль, занятое имя и повторный вход');
  } finally {
    await stop();
    await client.close();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
