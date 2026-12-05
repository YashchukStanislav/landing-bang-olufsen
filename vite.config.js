import fs from 'fs';
import path from 'path';
import vituum from 'vituum';
import pug from '@vituum/vite-plugin-pug';

const renamePugHtml = () => ({
  name: 'rename-pug-html',
  closeBundle() {
    const distDir = path.resolve(import.meta.dirname, 'dist');
    if (!fs.existsSync(distDir)) return;

    for (const file of fs.readdirSync(distDir)) {
      if (file.endsWith('.pug.html')) {
        const oldPath = path.join(distDir, file);
        const newPath = path.join(distDir, file.replace(/\.pug\.html$/, '.html'));
        const html = fs.readFileSync(oldPath, 'utf8').replace(/(?:\.\.\/)+assets\//g, './assets/');

        fs.writeFileSync(newPath, html, 'utf8');
        fs.unlinkSync(oldPath);
      }
    }
  },
});

export default {
  base: '/landing-bang-olufsen/',
  plugins: [
    vituum({
      imports: {
        filenamePattern: {
          '+.css': [],
          '+.scss': [],
        },
      },
    }),
    pug({ root: './src' }),
    renamePugHtml(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      '@assets': path.resolve(import.meta.dirname, 'src/assets'),
    },
  },
};
