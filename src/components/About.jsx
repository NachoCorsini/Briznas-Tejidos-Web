import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Reveal, SplitTitle } from './Reveal'
import { CloseIcon, InstagramIcon } from './Icons'
import { Blades } from './Logo'
import { ABOUT } from '../data/about'
import { SITE } from '../config'
import { lockScroll } from '../lib/scroll'

const EASE = [0.22, 1, 0.36, 1]

function VideoModal({ open, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return
    lockScroll(true)
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lockScroll(false)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal video-modal"
          role="dialog"
          aria-modal="true"
          aria-label={ABOUT.youtubeTitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="video-modal__frame"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={`https://www.youtube.com/embed/${ABOUT.youtube}?autoplay=1&rel=0&playsinline=1`}
              title={ABOUT.youtubeTitle}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </motion.div>
          <a
            className="video-modal__fallback"
            href={`https://www.youtube.com/watch?v=${ABOUT.youtube}`}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
          >
            ¿No se reproduce? Miralo en YouTube ↗
          </a>
          <button ref={closeRef} className="modal__close video-modal__close" onClick={onClose} aria-label="Cerrar video">
            <CloseIcon width={22} height={22} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Portrait({ onPlay }) {
  const main = ABOUT.photo || ABOUT.secondaryPhoto
  return (
    <div
      className={`about__portrait ${ABOUT.youtube ? 'about__portrait--video' : ''}`}
      onClick={ABOUT.youtube ? onPlay : undefined}
    >
      <img src={main} alt={`${ABOUT.name}, tejedor de Briznas`} loading="lazy" />
      {ABOUT.youtube && (
        <button
          className="about__play"
          onClick={(e) => {
            e.stopPropagation()
            onPlay()
          }}
          aria-label={`Ver el video de ${ABOUT.name}`}
        >
          <span className="about__play-icon">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
            </svg>
          </span>
          <span>Escuchalo contarlo</span>
        </button>
      )}
    </div>
  )
}

export default function About() {
  const ref = useRef(null)
  const [videoOpen, setVideoOpen] = useState(false)
  const closeVideo = useCallback(() => setVideoOpen(false), [])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yPortrait = useTransform(scrollYProgress, [0, 1], ['6%', '-6%'])
  const ySmall = useTransform(scrollYProgress, [0, 1], ['30%', '-30%'])
  const showSecondary = Boolean(ABOUT.photo && ABOUT.secondaryPhoto)
  // El retrato arranca recortado (invisible), así que se detecta la entrada
  // en pantalla sobre el contenedor y no sobre el retrato.
  const visualRef = useRef(null)
  const visualInView = useInView(visualRef, { once: true, margin: '-15% 0px' })

  return (
    <section className="section about" id="quienes-somos" ref={ref}>
      <div className="container about__grid">
        <div className="about__visual" ref={visualRef}>
          <motion.div
            style={{ y: yPortrait }}
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={visualInView ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
            transition={{ duration: 1.3, ease: [0.65, 0, 0.35, 1] }}
          >
            <Portrait onPlay={() => setVideoOpen(true)} />
          </motion.div>

          {showSecondary && (
            <motion.figure
              className="about__polaroid"
              style={{ y: ySmall }}
              initial={{ opacity: 0, rotate: 0 }}
              animate={visualInView ? { opacity: 1, rotate: 4 } : undefined}
              transition={{ duration: 0.9, delay: 0.6, ease: EASE }}
            >
              <img src={ABOUT.secondaryPhoto} alt={`${ABOUT.signature} ${ABOUT.secondaryCaption}`} loading="lazy" />
              <figcaption>{ABOUT.secondaryCaption}</figcaption>
            </motion.figure>
          )}

          <Blades className="about__blades" animate={false} />
        </div>

        <div className="about__text">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow__dot" /> Quiénes somos
            </p>
          </Reveal>
          <SplitTitle className="section-title" text="Detrás de cada pieza, _un telar y dos manos" />

          <div className="about__body">
            {ABOUT.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.1}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3} className="about__sign">
            <span className="about__signature">{ABOUT.signature}</span>
            <span className="about__role">
              {ABOUT.name} · {ABOUT.role}
            </span>
          </Reveal>

          {SITE.instagram && (
            <Reveal delay={0.4}>
              <a className="about__ig" href={SITE.instagram} target="_blank" rel="noreferrer">
                <InstagramIcon width={18} height={18} />
                Mirá el día a día del taller en Instagram
              </a>
            </Reveal>
          )}
        </div>
      </div>

      <VideoModal open={videoOpen} onClose={closeVideo} />
    </section>
  )
}
