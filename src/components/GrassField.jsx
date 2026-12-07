import { useMemo } from 'react'
import { motion } from 'framer-motion'

// Un campo de "briznas" que crecen y se mecen con el viento.
const COLORS = ['var(--ink-soft)', 'var(--olive)', 'var(--saffron)', 'var(--terra)', 'var(--olive)']

function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export default function GrassField({ count = 90, seed = 7 }) {
  const blades = useMemo(() => {
    const rand = seeded(seed)
    return Array.from({ length: count }, (_, i) => {
      const x = (i / count) * 1440 + rand() * 18
      const h = 40 + rand() * rand() * 150
      const lean = (rand() - 0.45) * 70
      const base = 200
      return {
        d: `M${x.toFixed(1)} ${base} Q${(x + lean * 0.15).toFixed(1)} ${(base - h * 0.6).toFixed(1)} ${(x + lean).toFixed(1)} ${(base - h).toFixed(1)}`,
        w: 1 + rand() * 2.2,
        color: COLORS[Math.floor(rand() * COLORS.length)],
        opacity: 0.35 + rand() * 0.5,
        delay: rand() * 0.9,
        sway: 3.5 + rand() * 4,
        swayDelay: -rand() * 6,
      }
    })
  }, [count, seed])

  return (
    <svg className="grass" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
      {blades.map((b, i) => (
        <motion.path
          key={i}
          d={b.d}
          stroke={b.color}
          strokeWidth={b.w}
          strokeLinecap="round"
          fill="none"
          className="grass__blade"
          style={{ '--sway': `${b.sway}s`, '--sway-delay': `${b.swayDelay}s` }}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: b.opacity }}
          transition={{ duration: 1.6, delay: 0.6 + b.delay, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </svg>
  )
}
