const data = require('fs').readFileSync(0, 'utf8');
// .trim() removes accidental trailing whitespaces or newlines (\n)
const name = data.trim(); 

console.log(`Hello, ${name}!`);