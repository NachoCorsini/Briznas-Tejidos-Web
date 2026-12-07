import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Reveal, SplitTitle } from './Reveal'
import { WhatsAppIcon } from './Icons'
import { waLink } from '../config'

// Paleta de hilados para el simulador.
const YARNS = [
  { name: 'Crudo', hex: '#efe6d2' },
  { name: 'Arena', hex: '#cdb48c' },
  { name: 'Tierra', hex: '#7a4a2b' },
  { name: 'Chocolate', hex: '#3d2417' },
  { name: 'Terracota', hex: '#c4532a' },
  { name: 'Naranja', hex: '#e07b26' },
  { name: 'Mostaza', hex: '#d6a02a' },
  { name: 'Oliva', hex: '#6f7334' },
  { name: 'Verde lima', hex: '#a3b545' },
  { name: 'Lila', hex: '#9c7bb5' },
  { name: 'Índigo', hex: '#2f3d6b' },
  { name: 'Gris', hex: '#8a8a86' },
  { name: 'Negro', hex: '#1f1c1a' },
  { name: 'Rosa viejo', hex: '#c98b8b' },
]

const PRODUCTS = ['Pashmina', 'Poncho', 'Ruana', 'Manta', 'Cubrecama', 'Almohadón', 'Camino de mesa', 'Cortina']

// Ligamentos: ¿en la celda (col, fila) queda arriba la urdimbre?
const WEAVES = [
  { id: 'tafetan', name: 'Liso', hint: 'Tafetán, parejo y firme', up: (c, r) => (c + r) % 2 === 0 },
  { id: 'sarga', name: 'Diagonal', hint: 'Sarga, con caída', up: (c, r) => (c + r) % 4 < 2 },
  { id: 'cesto', name: 'Cestería', hint: 'Tipo barracán', up: (c, r) => (Math.floor(c / 2) + Math.floor(r / 2)) % 2 === 0 },
]

const FIBERS = ['Algodón', 'Lana', 'Seda', 'Angora', 'Combinadas']

const COLS = 26
const ROWS = 18
const CELL = 14

function WeavePreview({ warp, weft, accent, weave }) {
  const rule = WEAVES.find((w) => w.id === weave).up
  const cells = useMemo(() => {
    const out = []
    for (let r = 0; r < ROWS; r++) {
      const isAccentRow = accent && (r % 9 === 4 || r % 9 === 5)
      for (let c = 0; c < COLS; c++) {
        out.push({ c, r, up: rule(c, r), weftColor: isAccentRow ? accent.hex : weft.hex })
      }
    }
    return out
  }, [rule, weft, accent])

  return (
    <svg className="weave__svg" viewBox={`0 0 ${COLS * CELL} ${ROWS * CELL}`} role="img" aria-label="Vista previa del tejido">
      <rect width="100%" height="100%" fill="#1c1511" />
      {cells.map(({ c, r, up, weftColor }) => {
        const x = c * CELL
        const y = r * CELL
        return up ? (
          <motion.rect
            key={`${c}-${r}`}
            x={x + 3}
            y={y + 0.5}
            width={CELL - 6}
            height={CELL - 1}
            rx={3.5}
            initial={false}
            animate={{ fill: warp.hex }}
            transition={{ duration: 0.4, delay: (c + r) * 0.012 }}
          />
        ) : (
          <motion.rect
            key={`${c}-${r}`}
            x={x + 0.5}
            y={y + 3}
            width={CELL - 1}
            height={CELL - 6}
            rx={3.5}
            initial={false}
            animate={{ fill: weftColor }}
            transition={{ duration: 0.4, delay: (c + r) * 0.012 }}
          />
        )
      })}
      <rect width="100%" height="100%" fill="url(#weave-shade)" />
      <defs>
        <radialGradient id="weave-shade" cx="30%" cy="20%" r="90%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.25" />
        </radialGradient>
      </defs>
    </svg>
  )
}

function YarnPicker({ label, value, onChange, allowNone = false }) {
  return (
    <fieldset className="picker">
      <legend>
        {label} <span>{value ? value.name : 'Sin guarda'}</span>
      </legend>
      <div className="picker__yarns">
        {allowNone && (
          <button
            type="button"
            className={`yarn yarn--none ${!value ? 'is-active' : ''}`}
            onClick={() => onChange(null)}
            aria-label="Sin guarda"
            aria-pressed={!value}
          />
        )}
        {YARNS.map((y) => (
          <button
            type="button"
            key={y.name}
            className={`yarn ${value?.name === y.name ? 'is-active' : ''}`}
            style={{ '--yarn': y.hex }}
            onClick={() => onChange(y)}
            aria-label={y.name}
            aria-pressed={value?.name === y.name}
            title={y.name}
          />
        ))}
      </div>
    </fieldset>
  )
}

export default function CustomWeave() {
  const [product, setProduct] = useState('Pashmina')
  const [warp, setWarp] = useState(YARNS[1])
  const [weft, setWeft] = useState(YARNS[2])
  const [accent, setAccent] = useState(YARNS[4])
  const [weave, setWeave] = useState('sarga')
  const [fiber, setFiber] = useState('Lana')

  const weaveName = WEAVES.find((w) => w.id === weave).name
  const message = [
    '¡Hola Briznas! Diseñé un tejido en su web y me gustaría encargarlo:',
    `• Prenda: ${product}`,
    `• Urdimbre: ${warp.name}`,
    `• Trama: ${weft.name}`,
    `• Guarda: ${accent ? accent.name : 'sin guarda'}`,
    `• Tejido: ${weaveName}`,
    `• Fibra: ${fiber}`,
    '¿Me pasan precio y tiempo de entrega?',
  ].join('\n')

  return (
    <section className="section weave" id="a-medida">
      <div className="container">
        <div className="weave__layout">
          <div className="weave__intro">
            <Reveal>
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow__dot" /> A medida
              </p>
            </Reveal>
            <SplitTitle className="section-title section-title--light" text="Diseñá _tu propio tejido" />
            <Reveal delay={0.15}>
              <p className="weave__lead">
                Las telas que ves acá son sólo una pequeña muestra de nuestra producción. Para cualquier
                trabajo podés elegir colores, densidades, hilos, tramas, texturas o puntos.
              </p>
              <p className="weave__quote">
                Para que la elección de lo que vas a usar o ponerte, <em>sea realmente tuya.</em>
              </p>
            </Reveal>

            <Reveal delay={0.25} className="weave__preview-wrap">
              <div className="weave__preview">
                <WeavePreview warp={warp} weft={weft} accent={accent} weave={weave} />
                <div className="weave__label">
                  <strong>{product}</strong>
                  <span>
                    {weaveName} · {fiber}
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="weave__controls">
            <fieldset className="picker">
              <legend>Prenda</legend>
              <div className="chips">
                {PRODUCTS.map((p) => (
                  <button
                    type="button"
                    key={p}
                    className={`chip ${product === p ? 'is-active' : ''}`}
                    onClick={() => setProduct(p)}
                    aria-pressed={product === p}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </fieldset>

            <YarnPicker label="Urdimbre" value={warp} onChange={setWarp} />
            <YarnPicker label="Trama" value={weft} onChange={setWeft} />
            <YarnPicker label="Guarda" value={accent} onChange={setAccent} allowNone />

            <fieldset className="picker">
              <legend>Tejido</legend>
              <div className="weave-types">
                {WEAVES.map((w) => (
                  <button
                    type="button"
                    key={w.id}
                    className={`weave-type ${weave === w.id ? 'is-active' : ''}`}
                    onClick={() => setWeave(w.id)}
                    aria-pressed={weave === w.id}
                  >
                    <strong>{w.name}</strong>
                    <span>{w.hint}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="picker">
              <legend>Fibra</legend>
              <div className="chips">
                {FIBERS.map((f) => (
                  <button
                    type="button"
                    key={f}
                    className={`chip ${fiber === f ? 'is-active' : ''}`}
                    onClick={() => setFiber(f)}
                    aria-pressed={fiber === f}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </fieldset>

            <a className="btn btn--wa btn--block" href={waLink(message)} target="_blank" rel="noreferrer">
              <WhatsAppIcon width={20} height={20} />
              Enviar mi diseño por WhatsApp
            </a>
            <p className="weave__note">
              La vista previa es orientativa: los hilados reales tienen matices que ninguna pantalla
              alcanza a mostrar.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
