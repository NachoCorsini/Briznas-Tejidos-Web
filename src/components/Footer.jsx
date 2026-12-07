import Logo from './Logo'
import { SITE } from '../config'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <Logo light />
          <p className="footer__tag">{SITE.tagline}</p>
        </div>
        {/* El año sale del HTML pre-generado: se actualiza con el primer deploy de cada año. */}
        <p className="footer__copy" suppressHydrationWarning>
          © {new Date().getFullYear()} Briznas · {SITE.location}
        </p>
      </div>
    </footer>
  )
}
