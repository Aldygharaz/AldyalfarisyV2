const fs = require('fs');

const s = fs.readFileSync('scripts/ssr_root.html', 'utf-8');
const c = fs.readFileSync('scripts/client_root.html', 'utf-8');

console.log('SSR length:', s.length);
console.log('Client length:', c.length);

// Compare tag names or find diff index
for (let i = 0; i < Math.min(s.length, c.length); i++) {
  if (s[i] !== c[i]) {
    console.log('Diff starts at character', i);
    console.log('SSR:', JSON.stringify(s.slice(Math.max(0, i - 40), i + 80)));
    console.log('Client:', JSON.stringify(c.slice(Math.max(0, i - 40), i + 80)));
    break;
  }
}
