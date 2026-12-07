// Se usa solo al hacer el build: genera el HTML de la página para que el navegador
// la muestre antes de que cargue el JavaScript. Ver scripts/prerender.mjs.
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export function render() {
  return renderToString(<App />)
}
