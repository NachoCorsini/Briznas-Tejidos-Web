import { motion } from 'framer-motion'
import { Reveal, SplitTitle } from './Reveal'

const STEPS = [
  {
    title: 'Elegí',
    text: 'Encontrá una pieza de la colección o diseñá la tuya con los colores y la fibra que quieras.',
    icon: (
      <path d="M4 7h16M7 7l1.2 12.2a1 1 0 0 0 1 .8h5.6a1 1 0 0 0 1-.8L17 7M9.5 7V5.5a2.5 2.5 0 0 1 5 0V7" />
    ),
  },
  {
    title: 'Escribinos',
    text: 'Tocá el botón de WhatsApp: el mensaje ya sale con la pieza que elegiste. Te pasamos precio y disponibilidad.',
    icon: <path d="M5 18.5V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H8.5L5 18.5zM9 9h6M9 12h4" />,
  },
  {
    title: 'Coordinamos',
    text: 'Acordamos juntos la forma de pago y la entrega. Si es a medida, te contamos los tiempos de telar.',
    icon: <path d="M3 8l9-5 9 5v8l-9 5-9-5V8zM3 8l9 5 9-5M12 13v8" />,
  },
]

export default function HowToBuy() {
  return (
    <section className="section how">
      <div className="container">
        <div className="how__head">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow__dot" /> Cómo comprar
            </p>
          </Reveal>
          <SplitTitle className="section-title" text="Simple, directo, _de persona a persona" />
        </div>
        <div className="how__grid">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.title}
              className="how__card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
            >
              <span className="how__num">{i + 1}</span>
              <svg viewBox="0 0 24 24" className="how__icon" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {s.icon}
              </svg>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
