import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import ProductCard from './ProductCard'
import ProductModal from './ProductModal'
import { Reveal, SplitTitle } from './Reveal'
import { CATEGORIES, PRODUCTS } from '../data/products'

export default function Collection() {
  const [filter, setFilter] = useState('todo')
  const [openId, setOpenId] = useState(null)

  const visible = useMemo(
    () => (filter === 'todo' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)),
    [filter],
  )
  const counts = useMemo(() => {
    const c = { todo: PRODUCTS.length }
    PRODUCTS.forEach((p) => (c[p.category] = (c[p.category] || 0) + 1))
    return c
  }, [])

  const openIndex = visible.findIndex((p) => p.id === openId)
  const current = openIndex >= 0 ? visible[openIndex] : null

  const close = useCallback(() => setOpenId(null), [])
  const step = useCallback(
    (dir) => {
      if (openIndex < 0) return
      const next = (openIndex + dir + visible.length) % visible.length
      setOpenId(visible[next].id)
    },
    [openIndex, visible],
  )
  const prev = useCallback(() => step(-1), [step])
  const next = useCallback(() => step(1), [step])

  return (
    <section className="section collection" id="coleccion">
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow__dot" /> La colección
              </p>
            </Reveal>
            <SplitTitle className="section-title" text="Piezas que _abrigan y cuentan una historia" />
          </div>
          <Reveal delay={0.2} className="section-head__aside">
            <p>
              Estas piezas son una muestra de lo que sale de nuestro telar. Si alguna te gusta,
              escribinos por WhatsApp: la tejemos para vos, en esos colores o en los que elijas.
            </p>
          </Reveal>
        </div>

        <LayoutGroup>
          <Reveal className="filters" y={16}>
            <div role="tablist" aria-label="Filtrar por categoría" className="filters__list">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={filter === c.id}
                  className={`filter ${filter === c.id ? 'is-active' : ''}`}
                  onClick={() => setFilter(c.id)}
                >
                  {filter === c.id && (
                    <motion.span
                      layoutId="filter-pill"
                      className="filter__pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="filter__label">{c.label}</span>
                  <sup className="filter__count">{counts[c.id] || 0}</sup>
                </button>
              ))}
            </div>
          </Reveal>

          <motion.div layout className="grid">
            <AnimatePresence mode="popLayout">
              {visible.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} onOpen={(prod) => setOpenId(prod.id)} />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>

      <ProductModal product={current} onClose={close} onPrev={prev} onNext={next} />
    </section>
  )
}
