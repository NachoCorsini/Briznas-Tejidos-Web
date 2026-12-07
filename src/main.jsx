import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/fraunces/opsz.css'
import '@fontsource-variable/fraunces/opsz-italic.css'
import '@fontsource-variable/manrope/wght.css'
import App from './App.jsx'
import './index.css'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// En producción el HTML ya viene armado (ver scripts/prerender.mjs): React solo lo "hidrata".
// En desarrollo (npm run dev) el div está vacío y se arma desde cero.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
