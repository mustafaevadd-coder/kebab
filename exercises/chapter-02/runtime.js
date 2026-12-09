const result = [2, 3, 4].reduce((sum, n) => sum + n, 0);
console.log('Результат: ' + result);
if (typeof document !== 'undefined') document.getElementById('result').textContent = 'Результат: ' + result;
