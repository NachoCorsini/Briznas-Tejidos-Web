// Las fotos de /images/c/ tienen una versión chica (-sm.webp, 400 px) además de la normal
// (720 px). El navegador elige la que necesita según el tamaño de pantalla (ver npm run images).
export const smallSrc = (src) => src.replace(/\.webp$/, '-sm.webp')

export const cropSrcSet = (src) =>
  src.startsWith('/images/c/') ? `${smallSrc(src)} 400w, ${src} 720w` : undefined
