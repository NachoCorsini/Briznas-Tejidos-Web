import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Reveal, SplitTitle } from './Reveal'

const STEPS = [
  { n: '01', title: 'La fibra', text: 'Elegimos materiales naturales: algodón, lanas, seda y angora, puros o combinados.' },
  { n: '02', title: 'El urdido', text: 'Preparamos los hilos en carreteles y bastidores. Ahí empieza a definirse cada pieza.' },
  { n: '03', title: 'El tejido', text: 'En telar de 4 cuadros buscamos tramas, texturas y densidades pensadas para el uso de cada prenda.' },
  { n: '04', title: 'La terminación', text: 'Flecos, guardas y detalles de punto en retorcido peruano. Revisamos cada pieza a mano.' },
]

export default function Workshop() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], ['10%', '-10%'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['25%', '-25%'])
  const line = useTransform(scrollYProgress, [0.25, 0.7], ['0%', '100%'])

  return (
    <section className="section workshop" id="taller" ref={ref}>
      <div className="container">
        <div className="workshop__grid">
          <div className="workshop__visual">
            <motion.figure className="workshop__img workshop__img--a" style={{ y: y1 }}>
              <img src="/images/c/taller-carreteles.webp" alt="Carreteles de hilo en el telar" loading="lazy" />
            </motion.figure>
            <motion.figure className="workshop__img workshop__img--b" style={{ y: y2 }}>
              <img src="/images/c/taller-telar.webp" alt="Tela de trama abierta en proceso" loading="lazy" />
            </motion.figure>
            <motion.p
              className="workshop__stamp"
              initial={{ opacity: 0, rotate: -12, scale: 0.8 }}
              whileInView={{ opacity: 1, rotate: -6, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Volver mágico
              <br />
              <em>lo cotidiano</em>
            </motion.p>
          </div>

          <div className="workshop__text">
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow__dot" /> El taller
              </p>
            </Reveal>
            <SplitTitle className="section-title" text="Manos con memoria, _fieles a nuestras raíces" />
            <Reveal delay={0.1}>
              <p className="workshop__lead">
                Briznas es una producción artesanal de telas y prendas tejidas en telar desde Santa Rosa de
                Calamuchita, en las sierras de Córdoba. Buscamos calidad y variedad sin perder la calidez de
                lo artesanal: lo tradicional tiene absoluto protagonismo. En los hilos, en las hebras y en
                las manos.
              </p>
            </Reveal>

            <div className="steps">
              <div className="steps__track">
                <motion.span className="steps__progress" style={{ height: line }} />
              </div>
              {STEPS.map((s, i) => (
                <Reveal key={s.n} delay={i * 0.08} className="step">
                  <span className="step__n">{s.n}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
