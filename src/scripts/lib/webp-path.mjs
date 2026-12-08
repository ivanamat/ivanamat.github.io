// Ruta WebP de una imagen pública (site-performance, H-45). Sin dependencias de Node: la usan también los
// componentes del navegador.

/** Ruta pública de un PNG de /assets/ → su WebP. Lo demás no cambia. */
export function webpPath(src) {
  return typeof src === 'string' && /^\/assets\/.+\.png$/i.test(src) ? src.replace(/\.png$/i, '.webp') : src
}
