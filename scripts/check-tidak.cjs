const fs = require('fs');
const content = fs.readFileSync('src/locales/content.ts', 'utf8');
const idSection = content.substring(content.indexOf('"id": {'), content.indexOf('"en": {'));
const lines = idSection.split('\n');
lines.forEach((line, idx) => {
  if (/\btidak\b/i.test(line)) {
    console.log(`L${idx + 1}: ${line.trim()}`);
  }
});
