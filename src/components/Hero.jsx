import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { SplitTitle } from './Reveal'
import GrassField from './GrassField'
import { ArrowIcon, WhatsAppIcon } from './Icons'
import { MESSAGES, SITE, waLink } from '../config'
import { scrollToId } from '../lib/scroll'
import { cropSrcSet } from '../lib/images'

const EASE = [0.22, 1, 0.36, 1]

function RotatingBadge() {
  const text = 'tejidos artesanales en telar · hecho a mano · '
  return (
    <div className="badge">
      <svg viewBox="0 0 200 200" className="badge__ring">
        <defs>
          <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text>
          <textPath href="#badge-circle" startOffset="0" textLength="488" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <img src="/images/c/manta-clasica-sm.webp" alt="" className="badge__img" />
    </div>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yMain = useTransform(scrollYProgress, [0, 1], ['0%', '-12%'])
  const ySmall = useTransform(scrollYProgress, [0, 1], ['0%', '-45%'])
  const yBadge = useTransform(scrollYProgress, [0, 1], ['0%', '-80%'])
  const scaleImg = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section className="hero" id="inicio" ref={ref}>
      <div className="hero__inner container">
        <motion.div className="hero__text" style={{ y: textY, opacity: textOpacity }}>
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          >
            <span className="eyebrow__dot" /> {SITE.location}
          </motion.p>

          <SplitTitle
            as="h1"
            className="hero__title"
            text="Tejidos _a _mano, hilo por hilo, en telar."
            inView={false}
            delay={0.25}
            stagger={0.08}
          />

          <motion.p
            className="hero__lead"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
          >
            Ponchos, pashminas, mantas y textiles para la casa, hechos con materiales naturales.
            Cada pieza es única, como las manos que la tejen.
          </motion.p>

          <motion.div
            className="hero__ctas"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.05, ease: EASE }}
          >
            <a
              href="#coleccion"
              className="btn btn--ink"
              onClick={(e) => {
                e.preventDefault()
                scrollToId('coleccion')
              }}
            >
              Ver la colección <ArrowIcon width={18} height={18} />
            </a>
            <a className="btn btn--ghost btn--to-wa" href={waLink(MESSAGES.general)} target="_blank" rel="noreferrer">
              <WhatsAppIcon width={18} height={18} /> Consultar
            </a>
          </motion.div>
        </motion.div>

        <div className="hero__visual">
          <motion.figure
            className="hero__img hero__img--main"
            style={{ y: yMain }}
            // Visible desde el primer momento (es lo que mide la velocidad de carga):
            // entra con un zoom suave en lugar de taparse con una cortina.
            initial={{ scale: 1.06 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.img
              src="/images/c/poncho-1.webp"
              fetchPriority="high"
              alt="Poncho tejido en telar con franjas oliva y naranja"
              style={{ scale: scaleImg }}
            />
          </motion.figure>

          <motion.figure
            className="hero__img hero__img--small"
            style={{ y: ySmall }}
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 1.3, delay: 0.7, ease: [0.65, 0, 0.35, 1] }}
          >
            <img
              src="/images/c/pashmina-barracan.webp"
              srcSet={cropSrcSet('/images/c/pashmina-barracan.webp')}
              sizes="(max-width: 640px) 42vw, 260px"
              alt="Pashmina tipo barracán"
            />
          </motion.figure>

          <motion.div
            className="hero__badge"
            style={{ y: yBadge }}
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, delay: 1.1, ease: EASE }}
          >
            <RotatingBadge />
          </motion.div>
        </div>
      </div>

      <GrassField />

      <motion.button
        className="scroll-hint"
        onClick={() => scrollToId('coleccion')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        aria-label="Bajar a la colección"
      >
        <span>Deslizá</span>
        <span className="scroll-hint__line" />
      </motion.button>
    </section>
  )
}
