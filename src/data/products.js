// ─────────────────────────────────────────────────────────────
//  Catálogo de piezas. Para agregar una pieza:
//  1. Copiá la foto a /public/images
//  2. Agregá un objeto a PRODUCTS
//  - image: foto completa (se ve en el detalle) · card: recorte 4:5 para la tarjeta
// ─────────────────────────────────────────────────────────────

export const CATEGORIES = [
  { id: 'todo', label: 'Todo' },
  { id: 'ponchos', label: 'Ponchos y capas' },
  { id: 'pashminas', label: 'Pashminas' },
  { id: 'mantas', label: 'Mantas' },
  { id: 'casa', label: 'Casa' },
]

// Ficha técnica común a cada categoría (del catálogo impreso de Briznas)
export const CATEGORY_INFO = {
  ponchos: {
    fibras: 'Algodón o lanas',
    tejido: 'Telar de 4 cuadros: combinación de materiales, detalles de punto y guardas',
    medidas: 'Ruanas de 1,20 × 2 m · consultá por otras medidas',
  },
  pashminas: {
    fibras: 'Algodón, seda, lanas o angora, puros o combinados',
    tejido: 'Detalles de punto y guardas en retorcido peruano',
    medidas: '0,60 × 1,50 m · 0,60 × 1,80 m',
  },
  mantas: {
    fibras: 'Algodón o lanas',
    tejido: 'Tejido balanceado en telar de 4 cuadros',
    medidas: '0,95 × 1,80 m · consultá por medidas especiales',
  },
  casa: {
    fibras: 'Algodón, acrílico o combinadas',
    tejido: 'Distintas tramas, densidades y transparencias',
    medidas: 'Paños de 1,50 × 2 m · consultá por medidas especiales',
  },
}

export const PRODUCTS = [
  {
    id: 'poncho-oliva',
    name: 'Poncho Oliva y Naranja',
    category: 'ponchos',
    image: '/images/poncho-1.jpg',
    card: '/images/c/poncho-1.jpg',
    colors: ['#3b2417', '#6f7334', '#e0691f'],
    description:
      'Franjas en diagonal de chocolate, verde oliva y naranja, con flecos en los tres tonos. Un poncho con mucha personalidad.',
  },
  {
    id: 'poncho-tostado',
    name: 'Poncho Tostado',
    category: 'ponchos',
    image: '/images/poncho-2.jpg',
    card: '/images/c/poncho-2.jpg',
    colors: ['#b9701f', '#5a3620', '#efe3cc'],
    description:
      'Rayas finas en ocre, tostado, crudo y marrón. Un clásico cálido con flecos multicolor.',
  },
  {
    id: 'poncho-tierra',
    name: 'Poncho Tierra',
    category: 'ponchos',
    image: '/images/poncho-3.jpg',
    card: '/images/c/poncho-3.jpg',
    colors: ['#3a2418', '#b8422a', '#6b6b6b'],
    description:
      'Base marrón profundo con hebras en rojo, gris y cobre. Guardas en gris oscuro y flecos al tono.',
  },
  {
    id: 'capa-ocre',
    name: 'Capa Ocre',
    category: 'ponchos',
    image: '/images/capa-1.jpg',
    card: '/images/c/capa-1.jpg',
    colors: ['#d38a1f', '#3d2417', '#efe6d2'],
    description:
      'Rayas horizontales en ocre, chocolate y crudo, con flecos largos en los laterales.',
  },
  {
    id: 'capa-oliva',
    name: 'Capa Oliva',
    category: 'ponchos',
    image: '/images/capa-2.jpg',
    card: '/images/c/capa-2.jpg',
    colors: ['#3d2417', '#e0691f', '#7d8a2e'],
    description:
      'Franjas anchas en chocolate, naranja y verde oliva. Flecos multicolor que acompañan el movimiento.',
  },
  {
    id: 'pashmina-tierra',
    name: 'Pashmina Tierra y Fuego',
    category: 'pashminas',
    image: '/images/pashmina-nueva.jpg',
    card: '/images/c/pashmina-nueva.jpg',
    colors: ['#3a2418', '#c4532a', '#8a6a4a'],
    description:
      'Amplia y envolvente, en marrones con hilos rojos y cobre. Abriga como un poncho, cae como un chal.',
  },
  {
    id: 'pashmina-mangas',
    name: 'Pashmina con Mangas',
    category: 'pashminas',
    image: '/images/pashmina-mangas.jpg',
    card: '/images/c/pashmina-mangas.jpg',
    colors: ['#1f1c1a', '#efe6d2', '#8a8a86'],
    description:
      'Una pashmina que se viste como abrigo: trama en blanco y negro, con flecos en el cruce.',
  },
  {
    id: 'pashmina-lila',
    name: 'Pashmina Lila',
    category: 'pashminas',
    image: '/images/pashmina-lila.jpg',
    card: '/images/c/pashmina-lila.jpg',
    colors: ['#7d6a80', '#8f5bb5', '#c58ac4'],
    description:
      'Tonos lila, violeta y gris topo, con flecos en violeta intenso.',
  },
  {
    id: 'pashmina-color',
    name: 'Pashmina Color',
    category: 'pashminas',
    image: '/images/pashmina-color.jpg',
    card: '/images/c/pashmina-color.jpg',
    colors: ['#d6a02a', '#e07b26', '#a3b545', '#8a8f86'],
    description:
      'Rayas en mostaza, naranja, gris y verde lima. Flecos retorcidos multicolor.',
  },
  {
    id: 'pashmina-barracan',
    name: 'Pashmina tipo Barracán',
    category: 'pashminas',
    image: '/images/pashmina-barracan.jpg',
    card: '/images/c/pashmina-barracan.jpg',
    colors: ['#b08a5e', '#5a3a22', '#d0662a'],
    description:
      'Tejido de cestería en arena y marrón, recorrido por un fino hilo naranja. Flecos al tono.',
  },
  {
    id: 'pashmina-cruda',
    name: 'Pashmina Cruda',
    category: 'pashminas',
    image: '/images/pashmina-cruda-1.jpg',
    card: '/images/c/pashmina-cruda-1.jpg',
    colors: ['#efe6c8', '#dcd2b4'],
    description:
      'Hilado crudo, sin teñir, con un tejido texturado en cuadros sutiles. Elegante y luminosa.',
  },
  {
    id: 'pashmina-cruda-texturada',
    name: 'Pashmina Cruda Texturada',
    category: 'pashminas',
    image: '/images/pashmina-cruda-2.jpg',
    card: '/images/c/pashmina-cruda-2.jpg',
    colors: ['#efe6c8', '#c9bd9c'],
    description:
      'Cruda, con relieves y motas que le dan una textura única. Liviana, con flecos cortos.',
  },
  {
    id: 'pashmina-trama-abierta',
    name: 'Pashmina Trama Abierta',
    category: 'pashminas',
    image: '/images/trama-abierta.jpg',
    card: '/images/c/trama-abierta.jpg',
    colors: ['#ece3cf', '#cfc4a8'],
    description:
      'La fibra se expande, la trama se abre. Pashmina cruda de trama aireada, ideal para media estación.',
  },
  {
    id: 'manta-king',
    name: 'Manta King Size',
    category: 'mantas',
    image: '/images/manta-king.jpg',
    card: '/images/c/manta-king.jpg',
    colors: ['#a3c43a', '#e08a26', '#c9b5d6', '#efe6d2'],
    description:
      'Manta de gran tamaño en rayas verticales: lima, naranja, lila, celeste y crudo. Flecos multicolor.',
  },
  {
    id: 'manta-pastel',
    name: 'Manta Pastel',
    category: 'mantas',
    image: '/images/manta-color.jpg',
    card: '/images/c/manta-color.jpg',
    colors: ['#a9a2cf', '#e8d36a', '#e8846a', '#9cc06a'],
    description:
      'Cuadros en tonos pastel: lila, amarillo, coral, verde y crudo. Suave y luminosa.',
  },
  {
    id: 'manta-multicolor',
    name: 'Manta Multicolor',
    category: 'mantas',
    image: '/images/manta-clasica.jpg',
    card: '/images/c/manta-clasica.jpg',
    colors: ['#6e1f2a', '#e3b02f', '#7cc4c4', '#e5687a'],
    description:
      'Punto en relieve con bordó, mostaza, turquesa, coral y verde sobre una base cruda.',
  },
  {
    id: 'cortina-trama-abierta',
    name: 'Cortina Trama Abierta',
    category: 'casa',
    image: '/images/cortina.jpg',
    card: '/images/c/cortina.jpg',
    colors: ['#e7e4dc', '#bdb8ac'],
    description:
      'Tela de trama abierta que deja pasar la luz con suavidad. Se teje a la medida de tu ventana.',
  },
]
