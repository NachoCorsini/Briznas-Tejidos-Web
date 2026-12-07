// Descarga fotos en segundo plano para que ya estén listas cuando se muestren.
const done = new Set()

export function preloadImage(src) {
  if (!src || done.has(src)) return
  done.add(src)
  const img = new Image()
  img.decoding = 'async'
  img.src = src
}
