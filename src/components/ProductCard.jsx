import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { WhatsAppIcon } from './Icons'
import { MESSAGES, waLink } from '../config'
import { CATEGORIES } from '../data/products'
import { preloadImage } from '../lib/preload'
import { cropSrcSet } from '../lib/images'

const categoryLabel = (id) => CATEGORIES.find((c) => c.id === id)?.label

export default function ProductCard({ product, index, onOpen }) {
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(mx, [0, 1], [-5, 5]), { stiffness: 200, damping: 20 })
  const glareX = useTransform(mx, (v) => `${v * 100}%`)
  const glareY = useTransform(my, (v) => `${v * 100}%`)

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }
  const reset = () => {
    mx.set(0.5)
    my.set(0.5)
  }

  const message = MESSAGES.product(product.name)

  return (
    <motion.article
      layout
      className="card"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.6, delay: (index % 6) * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="card__media"
        style={{ rotateX, rotateY, '--gx': glareX, '--gy': glareY }}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        // Al acercarse a la tarjeta ya se baja la foto grande del detalle.
        onPointerEnter={() => preloadImage(product.image)}
        onTouchStart={() => preloadImage(product.image)}
        onFocus={() => preloadImage(product.image)}
        onClick={() => onOpen(product)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onOpen(product))}
        aria-label={`Ver detalle de ${product.name}`}
      >
        <img
          src={product.card || product.image}
          srcSet={product.card ? cropSrcSet(product.card) : undefined}
          sizes="(max-width: 620px) 92vw, (max-width: 960px) 46vw, 300px"
          alt={product.name}
          loading="lazy"
          decoding="async"
        />
        <span className="card__glare" />
        <span className="card__view">Ver detalle</span>
      </motion.div>

      <div className="card__body">
        <div>
          <p className="card__cat">{categoryLabel(product.category)}</p>
          <h3 className="card__title">{product.name}</h3>
          <div className="swatches">
            {product.colors.map((c) => (
              <span key={c} className="swatch" style={{ background: c }} />
            ))}
          </div>
        </div>
        <a
          className="card__wa"
          href={waLink(message)}
          target="_blank"
          rel="noreferrer"
          aria-label={`Consultar por ${product.name} en WhatsApp`}
          title="Consultar por WhatsApp"
        >
          <WhatsAppIcon width={20} height={20} />
        </a>
      </div>
    </motion.article>
  )
}
