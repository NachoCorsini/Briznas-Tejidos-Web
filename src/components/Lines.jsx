import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { preloadImage } from '../lib/preload'
import { Reveal, SplitTitle } from './Reveal'
import { WhatsAppIcon } from './Icons'
import { LINES } from '../data/lines'
import { MESSAGES, waLink } from '../config'

const EASE = [0.22, 1, 0.36, 1]

export default function Lines() {
  const [active, setActive] = useState(LINES[0].id)
  const line = LINES.find((l) => l.id === active)

  // Cuando la sección se acerca a la pantalla, bajamos las fotos de todas las líneas
  // para que al cambiar de pestaña aparezcan al instante.
  const sectionRef = useRef(null)
  const near = useInView(sectionRef, { once: true, margin: '600px 0px' })
  useEffect(() => {
    if (near) LINES.forEach((l) => preloadImage(l.image))
  }, [near])

  return (
    <section className="section lines" id="lineas" ref={sectionRef}>
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow__dot" /> Qué tejemos
              </p>
            </Reveal>
            <SplitTitle className="section-title" text="Del telar a _cada rincón de tu vida" />
          </div>
          <Reveal delay={0.2} className="section-head__aside">
            <p>
              Además de las piezas de la colección, tejemos por encargo estas líneas. Elegí una y
              consultá por colores, fibras y medidas especiales.
            </p>
          </Reveal>
        </div>

        <div className="lines__layout">
          <Reveal className="lines__tabs" y={20}>
            <div role="tablist" aria-label="Líneas de producción">
              {LINES.map((l, i) => (
                <button
                  key={l.id}
                  role="tab"
                  aria-selected={active === l.id}
                  className={`lines__tab ${active === l.id ? 'is-active' : ''}`}
                  onClick={() => setActive(l.id)}
                  onMouseEnter={() => setActive(l.id)}
                >
                  <span className="lines__num">0{i + 1}</span>
                  <span className="lines__name">{l.title}</span>
                  {active === l.id && (
                    <motion.span className="lines__bar" layoutId="lines-bar" transition={{ duration: 0.5, ease: EASE }} />
                  )}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="lines__panel">
            <div className="lines__image">
              <AnimatePresence initial={false}>
                <motion.img
                  key={line.id}
                  src={line.image}
                  alt=""
                  loading="lazy"
                  style={{ objectPosition: line.focus }}
                  initial={{ opacity: 0, scale: 1.12 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: EASE }}
                />
              </AnimatePresence>
              <div className="lines__image-title">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={line.id}
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '-100%' }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    {line.title}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.ul
                key={line.id}
                className="lines__items"
                initial="hidden"
                animate="show"
                exit="hidden"
                variants={{ show: { transition: { staggerChildren: 0.08 } } }}
              >
                {line.items.map((item) => (
                  <motion.li
                    key={item.name}
                    className="line-item"
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
                    }}
                  >
                    <div className="line-item__head">
                      <h3>{item.name}</h3>
                      <a
                        href={waLink(MESSAGES.line(item.name, line.title))}
                        target="_blank"
                        rel="noreferrer"
                        className="line-item__cta"
                      >
                        <WhatsAppIcon width={15} height={15} /> Consultar
                      </a>
                    </div>
                    <p>{item.fibras} {item.detalle}</p>
                    <p className="line-item__size">{item.medidas}</p>
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
