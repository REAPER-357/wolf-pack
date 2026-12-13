// Compiles Tailwind into www/css/app.css.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';

mkdirSync('www/css', { recursive: true });
execFileSync(process.execPath, ['node_modules/tailwindcss/lib/cli.js', '-i', 'src/tailwind.css', '-o', 'www/css/app.css', '--minify'], { stdio: 'inherit' });
