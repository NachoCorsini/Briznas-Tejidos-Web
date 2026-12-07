import { Blades } from './Logo'

const WORDS = [
  'Hecho a mano',
  'Telar de 4 cuadros',
  'Algodón',
  'Lana',
  'Seda',
  'Angora',
  'Piezas únicas',
  'Valle de Calamuchita',
]

export default function Marquee() {
  const row = (
    <div className="marquee__row">
      {WORDS.map((w, i) => (
        <span className="marquee__item" key={i}>
          <span className={i % 2 ? 'marquee__italic' : ''}>{w}</span>
          <Blades className="marquee__blade" animate={false} />
        </span>
      ))}
    </div>
  )
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row}
        {row}
      </div>
    </div>
  )
}
