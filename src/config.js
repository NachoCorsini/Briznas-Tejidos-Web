// ─────────────────────────────────────────────────────────────
//  Datos de contacto de Briznas. Editá acá y se actualiza toda la web.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'Briznas',
  tagline: 'Tejidos artesanales en telar',
  location: 'Santa Rosa de Calamuchita, Córdoba',

  // Número de WhatsApp en formato internacional, SOLO dígitos.
  // Argentina: 54 + 9 + código de área sin 0 + número sin 15.
  whatsapp: '5493546543794',

  email: 'briznastejidos@gmail.com',

  // Dejar en '' para ocultar el link.
  instagram: 'https://www.instagram.com/briznas.tejidos/',
  facebook: '',
}

export const waLink = (message) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`

export const MESSAGES = {
  general: '¡Hola Briznas! Vi su web y quería hacerles una consulta.',
  product: (name) =>
    `¡Hola Briznas! Me gustó "${name}" que vi en la web. ¿Podrían tejerme una así? Me gustaría saber precio y tiempos.`,
  line: (item, group) =>
    `¡Hola Briznas! Quería consultar por ${item.toLowerCase()} (${group.toLowerCase()}). ¿Qué opciones de colores, medidas y precios tienen?`,
}
