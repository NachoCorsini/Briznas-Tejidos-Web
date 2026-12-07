import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowIcon, CloseIcon, WhatsAppIcon } from './Icons'
import { MESSAGES, waLink } from '../config'
import { CATEGORIES, CATEGORY_INFO } from '../data/products'
import { lockScroll } from '../lib/scroll'

const EASE = [0.22, 1, 0.36, 1]

export default function ProductModal({ product, onClose, onPrev, onNext }) {
  const closeRef = useRef(null)

  const isOpen = Boolean(product)

  useEffect(() => {
    if (!isOpen) return
    const previouslyFocused = document.activeElement
    lockScroll(true)
    closeRef.current?.focus()
    return () => {
      lockScroll(false)
      previouslyFocused?.focus?.({ preventScroll: true })
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNext()
      if (e.key === 'ArrowLeft') onPrev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose, onNext, onPrev])

  const info = product ? CATEGORY_INFO[product.category] : null
  const cat = product ? CATEGORIES.find((c) => c.id === product.category)?.label : ''

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal__panel"
            initial={{ y: 60, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.55, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <button ref={closeRef} className="modal__close" onClick={onClose} aria-label="Cerrar">
              <CloseIcon width={22} height={22} />
            </button>

            <div className="modal__media">
              <AnimatePresence mode="wait">
                <motion.img
                  key={product.id}
                  src={product.image}
                  alt={product.name}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                />
              </AnimatePresence>
              <div className="modal__nav">
                <button onClick={onPrev} aria-label="Pieza anterior">
                  <ArrowIcon width={20} height={20} style={{ transform: 'rotate(180deg)' }} />
                </button>
                <button onClick={onNext} aria-label="Pieza siguiente">
                  <ArrowIcon width={20} height={20} />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={product.id}
                className="modal__info"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <p className="eyebrow">{cat}</p>
                <h3 className="modal__title">{product.name}</h3>
                <p className="modal__desc">{product.description}</p>

                <div className="modal__palette">
                  <span>Paleta</span>
                  <div className="swatches swatches--lg">
                    {product.colors.map((c) => (
                      <span key={c} className="swatch" style={{ background: c }} />
                    ))}
                  </div>
                </div>

                {info && (
                  <dl className="specs">
                    <div>
                      <dt>Fibras</dt>
                      <dd>{info.fibras}</dd>
                    </div>
                    <div>
                      <dt>Tejido</dt>
                      <dd>{info.tejido}</dd>
                    </div>
                    <div>
                      <dt>Medidas</dt>
                      <dd>{info.medidas}</dd>
                    </div>
                  </dl>
                )}

                <a
                  className="btn btn--wa btn--block"
                  href={waLink(MESSAGES.product(product.name))}
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsAppIcon width={20} height={20} />
                  Quiero una así
                </a>
                <p className="modal__note">
                  Contanos qué te gustaría (colores, medidas, fibra) y te respondemos si podemos tejerlo, con
                  precio y tiempos.
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
