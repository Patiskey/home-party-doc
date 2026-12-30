import { mkdirSync, writeFileSync } from 'node:fs';

// GitHub Pages serves static files directly and cannot run Next.js redirects.
for (const lang of ['zh', 'en']) {
  for (const dir of [lang, lang + '/docs', ...(lang === 'zh' ? [''] : [])]) {
    const target = '../'.repeat(dir ? dir.split('/').length : 0) + lang + '/docs/homeparty/';
    mkdirSync('out/' + dir, { recursive: true });
    writeFileSync(
      'out/' + (dir ? dir + '/' : '') + 'index.html',
      '<!doctype html><html lang="' + lang + '"><meta charset="utf-8">' +
        '<meta http-equiv="refresh" content="0;url=' + target + '">' +
        '<title>Home Party Doc</title><a href="' + target + '">Home Party Doc</a></html>'
    );
  }
}
