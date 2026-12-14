// Foco que sigue al cursor (B-56): escribe en cada elemento iluminable bajo el cursor su posición
// (--amat-spot-x, --amat-spot-y), que usa el foco de _amat-vp-crystal.scss. Se importa una vez en el
// tema del sitio (`import './brand/amat-spotlight.js'`); en el servidor (SSR) no hace nada.
const LIT = '.amat-card, .VPFeature, .VPButton.brand, .VPButton.alt, .amat-button, .amat-button-secondary'

if (typeof document !== 'undefined') {
  document.addEventListener('pointermove', (event) => {
    const start = event.target instanceof Element ? event.target.closest(LIT) : null
    for (let el = start; el; el = el.parentElement && el.parentElement.closest(LIT)) {
      const box = el.getBoundingClientRect()
      el.style.setProperty('--amat-spot-x', `${event.clientX - box.left}px`)
      el.style.setProperty('--amat-spot-y', `${event.clientY - box.top}px`)
    }
  }, { passive: true })
}
