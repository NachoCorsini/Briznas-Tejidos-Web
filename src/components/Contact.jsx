import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { SplitTitle, Reveal } from './Reveal'
import { FacebookIcon, InstagramIcon, MailIcon, PinIcon, WhatsAppIcon } from './Icons'
import { MESSAGES, SITE, waLink } from '../config'

// 5493546490096 → +54 9 3546 490096
const formatPhone = (n) => `+${n.slice(0, 2)} ${n.slice(2, 3)} ${n.slice(3, 7)} ${n.slice(7)}`

export default function Contact() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.25, 1])

  return (
    <section className="contact" id="contacto" ref={ref}>
      <motion.div className="contact__bg" style={{ scale: bgScale }}>
        <img src="/images/c/contacto-fondo.webp" alt="" loading="lazy" />
      </motion.div>
      <div className="container contact__inner">
        <Reveal>
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow__dot" /> Contacto
          </p>
        </Reveal>
        <SplitTitle className="contact__title" text="¿Te gustó _alguna pieza?" />
        <Reveal delay={0.15}>
          <p className="contact__lead">
            Escribinos por WhatsApp para consultar precios, disponibilidad, medidas o encargar algo a medida.
            Te respondemos personalmente.
          </p>
        </Reveal>
        <Reveal delay={0.25}>
          <motion.a
            className="btn btn--wa btn--xl"
            href={waLink(MESSAGES.general)}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <WhatsAppIcon width={26} height={26} />
            Escribinos por WhatsApp
          </motion.a>
        </Reveal>

        <Reveal delay={0.35} className="contact__info">
          <a className="contact__wa" href={waLink(MESSAGES.general)} target="_blank" rel="noreferrer">
            <WhatsAppIcon width={18} height={18} /> {formatPhone(SITE.whatsapp)}
          </a>
          <a href={`mailto:${SITE.email}`}>
            <MailIcon width={18} height={18} /> {SITE.email}
          </a>
          <span>
            <PinIcon width={18} height={18} /> {SITE.location}
          </span>
          {SITE.instagram && (
            <a href={SITE.instagram} target="_blank" rel="noreferrer">
              <InstagramIcon width={18} height={18} /> Instagram
            </a>
          )}
          {SITE.facebook && (
            <a href={SITE.facebook} target="_blank" rel="noreferrer">
              <FacebookIcon width={18} height={18} /> Facebook
            </a>
          )}
        </Reveal>
      </div>
    </section>
  )
}
