// Sets the launcher name and makes every launcher and splash image from www/icon.png. Safe to re-run.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { Jimp } from 'jimp';

const RES = 'android/app/src/main/res';
if (!existsSync(RES)) {
  console.error('No android/ folder. Run "npm run android:add" first.');
  process.exit(1);
}

// Launcher name, taken from capacitor.config.json (cap sync alone does not update it).
const { appName } = JSON.parse(readFileSync('capacitor.config.json', 'utf8'));
const strings = `${RES}/values/strings.xml`;
writeFileSync(strings, readFileSync(strings, 'utf8')
  .replace(/(<string name="(?:app_name|title_activity_main)">)[^<]*(<\/string>)/g, `$1${appName}$2`));

const icon = await Jimp.read('www/icon.png');

// The icon, scaled to fit, centred on a canvas.
async function save(file, width, height, scale, background = 0x00000000) {
  const size = Math.round(Math.min(width, height) * scale);
  const art = icon.clone().contain({ w: size, h: size });
  const canvas = new Jimp({ width, height, color: background });
  canvas.composite(art, Math.round((width - size) / 2), Math.round((height - size) / 2));
  await canvas.write(file);
}

// Launcher: legacy icon is 48dp, adaptive foreground is 108dp (middle two thirds stays visible).
for (const [density, factor] of Object.entries({ mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 })) {
  const dir = `${RES}/mipmap-${density}`;
  await save(`${dir}/ic_launcher.png`, 48 * factor, 48 * factor, 1);
  await save(`${dir}/ic_launcher_round.png`, 48 * factor, 48 * factor, 1);
  await save(`${dir}/ic_launcher_foreground.png`, 108 * factor, 108 * factor, 0.66);
}

writeFileSync(`${RES}/values/ic_launcher_background.xml`,
  '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#000000</color>\n</resources>\n');

// Splash screens: replace the Capacitor logo, keeping each file's size.
for (const dir of readdirSync(RES).filter(d => d.startsWith('drawable'))) {
  const file = `${RES}/${dir}/splash.png`;
  if (!existsSync(file)) continue;
  const { width, height } = await Jimp.read(file);
  await save(file, width, height, 0.4, 0x000000ff);
}
console.log('Android icons and splash screens made from www/icon.png');
