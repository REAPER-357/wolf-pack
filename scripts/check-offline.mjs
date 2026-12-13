// Fails the build if a required file is missing or the app would load anything from the internet.
import { existsSync, readFileSync } from 'node:fs';

const missing = ['www/index.html', 'www/icon.png', 'www/manifest.json', 'www/sw.js'].filter(f => !existsSync(f));
if (missing.length) {
  console.error('Missing: ' + missing.join(', '));
  process.exit(1);
}

const remote = /<(?:script|link|img)\b[^>]*\b(?:src|href)\s*=\s*["'](?:https?:)?\/\/|@import\s+(?:url\()?["']?https?:|url\(\s*["']?https?:|fetch\(\s*["']https?:/i;
const bad = ['www/index.html', 'www/css/app.css', 'www/sw.js', 'www/manifest.json'].filter(f => remote.test(readFileSync(f, 'utf8')));
if (bad.length) {
  console.error('Online resource found in: ' + bad.join(', '));
  process.exit(1);
}
console.log('offline check passed');
