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
        fs.renameSync(
          path.join(distDir, file),
          path.join(distDir, file.replace(/\.pug\.html$/, '.html')),
        );
      }
    }
  },
});

export default {
  base: './',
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
