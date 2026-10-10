import fs from 'node:fs';
import path from 'node:path';
import postcss from 'postcss';

const titikPotongPath = path.resolve('src/ui/titik-potong.css');
let titikPotongCss = '';
try {
  titikPotongCss = fs.readFileSync(titikPotongPath, 'utf8');
} catch (e) {
  titikPotongCss = '';
}

const injectCustomMediaPlugin = () => ({
  postcssPlugin: 'inject-custom-media',
  Once(root) {
    if (!root.source?.input?.file?.endsWith('titik-potong.css') && titikPotongCss) {
      const p = postcss.parse(titikPotongCss);
      root.prepend(p);
    }
  },
});

export default {
  plugins: [
    injectCustomMediaPlugin(),
    (await import('postcss-custom-media')).default(),
    (await import('tailwindcss')).default(),
    (await import('autoprefixer')).default(),
  ],
};
