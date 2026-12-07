import { motion } from 'framer-motion'

// Las "briznas" del logo original: tres hojas de pasto que crecen.
const BLADES = [
  { d: 'M12 58 C 11 42, 8 26, 3 10', w: 2.2 },
  { d: 'M17 58 C 18 40, 23 22, 34 4', w: 2.8 },
  { d: 'M21 58 C 24 47, 30 40, 40 36', w: 2.2 },
]

export function Blades({ className, animate = true, delay = 0 }) {
  return (
    <svg className={className} viewBox="0 0 44 60" fill="none" aria-hidden="true">
      {BLADES.map((b, i) => (
        <motion.path
          key={i}
          d={b.d}
          stroke="currentColor"
          strokeWidth={b.w}
          strokeLinecap="round"
          initial={animate ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.1, delay: delay + i * 0.15, ease: [0.65, 0, 0.35, 1] }}
        />
      ))}
    </svg>
  )
}

export default function Logo({ light = false }) {
  return (
    <span className={`logo ${light ? 'logo--light' : ''}`}>
      <Blades className="logo__blades" />
      <span className="logo__word">briznas</span>
    </span>
  )
}
