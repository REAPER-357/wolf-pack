// Copies the offline libraries from node_modules into www/assets/libs.
import { copyFileSync, mkdirSync } from 'node:fs';

const libs = [
  'pdfjs-dist/build/pdf.min.js',
  'pdfjs-dist/build/pdf.worker.min.js',
  'jszip/dist/jszip.min.js',
  'mammoth/mammoth.browser.min.js',
];

mkdirSync('www/assets/libs', { recursive: true });
for (const lib of libs) copyFileSync('node_modules/' + lib, 'www/assets/libs/' + lib.split('/').pop());
console.log('copied ' + libs.length + ' libraries to www/assets/libs');
