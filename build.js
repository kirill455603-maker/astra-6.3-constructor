import { build } from 'esbuild'
import { readFileSync, writeFileSync } from 'node:fs'

const { outputFiles } = await build({
  entryPoints: ['src/app.js'],
  bundle: true,
  format: 'iife',
  write: false,
  loader: { '.webp': 'dataurl', '.woff2': 'dataurl' },
  minify: true,
  target: 'es2022',
  legalComments: 'inline',
})
let html = readFileSync('public/index.html', 'utf8')
let css = readFileSync('public/style.css', 'utf8')
for (const subset of ['latin', 'cyrillic']) {
  const font = readFileSync(
    'node_modules/@fontsource-variable/manrope/files/manrope-' + subset + '-wght-normal.woff2',
  )
  css = css.replace('@' + subset, 'data:font/woff2;base64,' + font.toString('base64'))
}
const notices =
  'Mediabunny and AAC encoder source: https://github.com/Vanilagy/mediabunny (MPL-2.0)\nFFmpeg source and build instructions:\n' +
  readFileSync('node_modules/@mediabunny/aac-encoder/README.md', 'utf8') +
  '\n' +
  [
    '@fontsource-variable/manrope/LICENSE',
    'lucide/LICENSE',
    'mediabunny/LICENSE',
    '@mediabunny/aac-encoder/licenses/ffmpeg/COPYING.LGPLv2.1',
  ]
    .map((file) => file + '\n' + readFileSync('node_modules/' + file, 'utf8'))
    .join('\n')
html = html
  .replace('/*css*/', () => css)
  .replace('/*js*/', () => outputFiles[0].text.replaceAll('</script', '<\\/script'))
  .replace('<!--licenses-->', () => '<template>' + notices.replaceAll('<', '&lt;') + '</template>')
writeFileSync('Astra.html', html)
