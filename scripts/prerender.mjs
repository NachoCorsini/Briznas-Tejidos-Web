// Paso final del build: mete el HTML de la página dentro de dist/index.html
// y precarga las fuentes principales. Lo corre `npm run build`.
import { readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const DIST = 'dist'
const SSR_DIR = 'dist-ssr'

const { render } = await import(pathToFileURL(resolve(SSR_DIR, 'entry-server.js')).href)
const appHtml = render()

// Fuentes que se usan apenas abre la página (alfabeto latino, normal).
const fonts = readdirSync(resolve(DIST, 'assets'))
  .filter((f) => /^(fraunces-latin-opsz-normal|manrope-latin-wght-normal)-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin />`)
  .join('\n    ')

const file = resolve(DIST, 'index.html')
let html = readFileSync(file, 'utf8')
if (!html.includes('<!--app-html-->')) throw new Error('Falta <!--app-html--> en index.html')
html = html.replace('<!--app-html-->', appHtml).replace('</head>', `  ${fonts}\n  </head>`)
writeFileSync(file, html)
rmSync(SSR_DIR, { recursive: true, force: true })

console.log(`Prerender listo: ${Math.round(appHtml.length / 1024)} KB de HTML, ${fonts ? fonts.split('\n').length : 0} fuentes precargadas.`)
