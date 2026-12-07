import { Fragment } from 'react'
import { motion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

// Aparece suavemente cuando entra en pantalla.
export function Reveal({ children, delay = 0, y = 32, className, as = 'div' }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </Tag>
  )
}

// Título que sube palabra por palabra detrás de una máscara.
export function SplitTitle({ text, className, as = 'h2', delay = 0, stagger = 0.06, inView = true }) {
  const Tag = as
  const words = text.split(' ')
  const animateProps = inView
    ? { whileInView: 'show', viewport: { once: true, margin: '-10% 0px' } }
    : { animate: 'show' }
  return (
    <Tag className={className} aria-label={text}>
      <motion.span
        aria-hidden="true"
        initial="hidden"
        {...animateProps}
        transition={{ staggerChildren: stagger, delayChildren: delay }}
        style={{ display: 'inline' }}
      >
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="split-mask">
              <motion.span
                className="split-word"
                variants={{
                  hidden: { y: '110%', rotate: 4 },
                  show: { y: '0%', rotate: 0, transition: { duration: 0.9, ease: EASE } },
                }}
              >
                {w.startsWith('_') ? <em>{w.slice(1)}</em> : w}
              </motion.span>
            </span>
            {i < words.length - 1 && ' '}
          </Fragment>
        ))}
      </motion.span>
    </Tag>
  )
}
