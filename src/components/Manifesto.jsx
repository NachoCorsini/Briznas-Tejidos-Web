import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Blades } from './Logo'

const TEXT =
  'Cada producto es una síntesis. Es la respuesta a una necesidad dual: algo práctico, pero sensible a la _belleza.'

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  const y = useTransform(progress, range, [8, 0])
  return (
    <motion.span className="manifesto__word" style={{ opacity, y }}>
      {children}
    </motion.span>
  )
}

export default function Manifesto() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = TEXT.split(' ')

  return (
    <section className="manifesto" ref={ref}>
      <div className="container manifesto__inner">
        <Blades className="manifesto__blades" animate={false} />
        <p className="manifesto__text" aria-label={TEXT.replace('_', '')}>
          {words.map((w, i) => {
            const start = i / words.length
            const end = start + 1 / words.length
            return (
              <Word key={i} progress={scrollYProgress} range={[start, end]}>
                {w.startsWith('_') ? <em>{w.slice(1)}</em> : w}{' '}
              </Word>
            )
          })}
        </p>
        <div className="manifesto__pillars">
          {['Equilibrio', 'Ritmo', 'Armonía'].map((p, i) => (
            <motion.span
              key={p}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.8 }}
            >
              {p}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}
