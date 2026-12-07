// Convierte las fotos .jpg / .jpeg / .png de public/images a .webp, achicadas
// al tamaño en que se ven en la web.
//
// Uso: npm run images
//
// - public/images/c/  (tarjetas, hero, secciones): verticales a 720 px de ancho,
//                      horizontales a 1200 px de ancho.
// - public/images/    (foto grande del detalle): hasta 1280 px del lado mayor.
//
// Solo convierte las que no tienen .webp o cuyo .webp es más viejo que la original.
// No borra las originales: después de convertir se pueden mover a _originales/,
// que está fuera del repo (ver .gitignore).

import { readdir, stat } from 'node:fs/promises'
import { join, extname, sep } from 'node:path'
import sharp from 'sharp'

const ROOT = join('public', 'images')
const QUALITY = 72

function targetSize(file, { width, height }) {
  const isCrop = file.includes(`${sep}c${sep}`)
  if (isCrop) return height > width ? { width: 720 } : { width: 1200 }
  return { width: 1280, height: 1280, fit: 'inside' }
}

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name)
    if (entry.isDirectory()) yield* walk(p)
    else yield p
  }
}

const mtime = (p) => stat(p).then((s) => s.mtimeMs, () => 0)

let before = 0
let after = 0
let count = 0

for await (const src of walk(ROOT)) {
  const ext = extname(src).toLowerCase()
  if (!['.jpg', '.jpeg', '.png'].includes(ext)) continue
  const out = src.slice(0, -ext.length) + '.webp'
  if ((await mtime(out)) > (await mtime(src))) continue

  const img = sharp(src).rotate()
  const meta = await img.metadata()
  const info = await img
    .resize({ ...targetSize(src, meta), withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 5 })
    .toFile(out)

  const size = (await stat(src)).size
  before += size
  after += info.size
  count++
  console.log(`${out}  ${Math.round(size / 1024)} KB → ${Math.round(info.size / 1024)} KB`)
}

if (count) {
  console.log(`\n${count} fotos: ${Math.round(before / 1024)} KB → ${Math.round(after / 1024)} KB`)
} else {
  console.log('No hay fotos nuevas para convertir.')
}
