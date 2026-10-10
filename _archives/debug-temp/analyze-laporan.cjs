const fs = require('fs');
const rep = JSON.parse(
  fs.readFileSync('docs/visual-audit/laporan.json', 'utf8')
);
const byRule = {};
for (const [tag, list] of Object.entries(rep)) {
  for (const item of list) {
    if (item.level === 'error') {
      if (!byRule[item.rule]) byRule[item.rule] = [];
      const desc = `${tag}: ${item.el || item.msg || ''}`;
      if (!byRule[item.rule].includes(desc)) byRule[item.rule].push(desc);
    }
  }
}
for (const [r, items] of Object.entries(byRule)) {
  console.log('=== RULE: ' + r + ' (' + items.length + ' unique) ===');
  items.forEach((i) => console.log('  ' + i));
}
