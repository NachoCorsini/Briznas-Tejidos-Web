import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import Logo from './Logo'
import { WhatsAppIcon } from './Icons'
import { MESSAGES, waLink } from '../config'
import { lockScroll, scrollToId } from '../lib/scroll'

const LINKS = [
  { id: 'coleccion', label: 'Colección' },
  { id: 'lineas', label: 'Qué tejemos' },
  { id: 'a-medida', label: 'A medida' },
  { id: 'quienes-somos', label: 'Quiénes somos' },
  { id: 'contacto', label: 'Contacto' },
]

export default function Nav() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    setHidden(y > 400 && y > prev && !open)
  })

  const toggle = (value) => {
    setOpen(value)
    lockScroll(value)
  }

  const go = (id) => (e) => {
    e.preventDefault()
    toggle(false)
    setTimeout(() => scrollToId(id), open ? 350 : 0)
  }

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="nav__inner container">
          <a href="#inicio" className="nav__brand" onClick={go('inicio')} aria-label="Briznas, inicio">
            <Logo />
          </a>
          <nav className="nav__links" aria-label="Principal">
            {LINKS.map((l) => (
              <a key={l.id} href={`#${l.id}`} onClick={go(l.id)} className="nav__link">
                {l.label}
              </a>
            ))}
          </nav>
          <a className="btn btn--small btn--ink btn--to-wa nav__cta" href={waLink(MESSAGES.general)} target="_blank" rel="noreferrer">
            <WhatsAppIcon width={16} height={16} />
            <span>Escribinos</span>
          </a>
          <button
            className={`nav__burger ${open ? 'is-open' : ''}`}
            onClick={() => toggle(!open)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
          >
            <span />
            <span />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
          >
            <nav className="mobile-menu__links">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={go(l.id)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.06 }}
                >
                  <span className="mobile-menu__num">0{i + 1}</span>
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <a className="btn btn--wa" href={waLink(MESSAGES.general)} target="_blank" rel="noreferrer">
              <WhatsAppIcon width={20} height={20} />
              Consultar por WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
