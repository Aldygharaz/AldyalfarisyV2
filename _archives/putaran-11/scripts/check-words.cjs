const fs = require('fs');

const pattern = /audit trail|validasi|responsif|sinkron|modul|dashboard|terintegrasi|optimal|solusi terbaik|ekosistem|transparan|real-time|seamless|pondasi|checkout|slot|POS EVO|KAVANA|HRMS|LMS|Sanctuary|Accounting/i;

console.log('=== Checking src/locales/content.ts ===');
const content = fs.readFileSync('src/locales/content.ts', 'utf8');
const linesContent = content.split('\n');
let countContent = 0;
linesContent.forEach((line, idx) => {
  if (pattern.test(line)) {
    console.log(`L${idx + 1}: ${line.trim()}`);
    countContent++;
  }
});
console.log(`Total match in content.ts: ${countContent}`);

console.log('\n=== Checking src/lib/caseStudies.ts (excluding techArchitecture/technical stack) ===');
const caseStudies = fs.readFileSync('src/lib/caseStudies.ts', 'utf8');
const linesCS = caseStudies.split('\n');
let countCS = 0;
linesCS.forEach((line, idx) => {
  if (pattern.test(line)) {
    console.log(`L${idx + 1}: ${line.trim()}`);
    countCS++;
  }
});
console.log(`Total match in caseStudies.ts: ${countCS}`);
