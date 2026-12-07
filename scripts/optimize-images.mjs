// Convierte las fotos .jpg / .jpeg / .png de public/images a .webp, achicadas
// al tamaño en que se ven en la web.
//
// Uso: npm run images
//
// - public/images/c/  (tarjetas, hero, secciones): verticales a 720 px de ancho
//                      + una versión chica de todas (-sm.webp, 400 px) para pantallas grandes,
//                      donde las tarjetas se ven más chicas; horizontales a 1200 px.
// - public/images/    (foto grande del detalle): hasta 1280 px del lado mayor.
//
// Solo convierte las que no tienen .webp o cuyo .webp es más viejo que la original.
// No borra las originales: después de convertir se pueden mover a _originales/,
// que está fuera del repo (ver .gitignore).
//
// Las fotos quedan guardadas 30 días en el navegador (ver vercel.json): si cambiás
// una foto, guardala con otro nombre para que se vea al instante.

import { readdir, stat } from 'node:fs/promises'
import { join, extname, sep } from 'node:path'
import sharp from 'sharp'

const ROOT = join('public', 'images')
const QUALITY = 72
const SMALL_WIDTH = 400

const isCrop = (file) => file.includes(`${sep}c${sep}`)

function targetSize(file, { width, height }) {
  if (isCrop(file)) return height > width ? { width: 720 } : { width: 1200 }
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
  const base = src.slice(0, -ext.length)
  const out = base + '.webp'
  const small = base + '-sm.webp'
  const img = sharp(src).rotate()
  const meta = await img.metadata()
  const wantsSmall = isCrop(src)
  const srcTime = await mtime(src)
  if ((await mtime(out)) > srcTime && (!wantsSmall || (await mtime(small)) > srcTime)) continue

  const info = await img
    .clone()
    .resize({ ...targetSize(src, meta), withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 5 })
    .toFile(out)
  if (wantsSmall) {
    await img
      .clone()
      .resize({ width: SMALL_WIDTH, withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 5 })
      .toFile(small)
  }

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
