// ============================================================================
// EXPOSICIONES INDIVIDUALES
// Fuente única para /obra y /obra/[slug] (y sus equivalentes en inglés).
// ============================================================================

export interface ExpoWork {
  title: string
  location: string
  technique: string
  dimensions?: string
  image?: string
  /** Fotografía que dio origen a la pieza (lugar retratado) */
  reference?: string
}

export interface Expo {
  slug: string
  title: string
  place: string
  date: string
  cover?: string
  coverAlt?: string
  statement: string[]
  works?: ExpoWork[]
  /** Fotografías del montaje, no obras */
  views?: { src: string; alt: string }[]
}

export const exposicionesEs: Expo[] = [
  {
    slug: 'luces-de-existencia',
    title: 'Luces de existencia',
    place: 'Galería Aguafuerte, CDMX',
    date: '2016',
    cover: '/exposicion-luces-de-existencia-portada.jpg',
    coverAlt: 'Luces de existencia — exposición individual en Galería Aguafuerte, CDMX',
    statement: [
      'Esta serie surge a partir de la agitación que me provocan los colores en los paisajes.',
      'Las tonalidades son el alma de los lugares: guardan su espíritu, te cuentan historias, son la huella viva de lo que ahí sucede, reflejos que se unen para crear un todo.',
      'La finalidad de este proyecto es reducir a su esencia los lugares que he visitado y fotografiado, por medio de la abstracción de los colores percibidos, para plasmar en un lienzo su existencia.',
    ],
    works: [
      {
        title: 'Ventana Azul',
        location: 'Gozo, Malta',
        technique: 'Técnica mixta sobre MDF en periódico «L-Orizzont» de la República de Malta, 2015',
        dimensions: '86 × 66 cm',
        image: '/tecnica-mixta-obra-ventana-azul-luces-de-existencia.jpeg',
        reference: '/fotografia-referencia-ventana-azul-luces-de-existencia.png',
      },
      {
        title: 'Susurros',
        location: 'Garfagnana, Italia',
        technique: 'Técnica mixta sobre MDF en periódico «La Nazione», número especial de Centenario, Italia, 1959',
        dimensions: '86 × 66 cm',
        image: '/tecnica-mixta-obra-susurros-luces-de-existencia.jpeg',
        reference: '/fotografia-referencia-susurros-luces-de-existencia.png',
      },
      {
        title: 'Caminos',
        location: 'Acapulco, México',
        technique: 'Técnica mixta sobre lienzo',
        dimensions: '90 × 70.5 cm',
        image: '/tecnica-mixta-obra-caminos-luces-de-existencia.jpeg',
        reference: '/fotografia-referencia-caminos-luces-de-existencia.png',
      },
      {
        title: 'La Tregua',
        location: 'Puerto Escondido, México',
        technique: 'Técnica mixta sobre MDF en periódico «Excélsior» de la Ciudad de México, 1990',
        dimensions: '86 × 66 cm',
        image: '/tecnica-mixta-obra-la-tregua-luces-de-existencia.jpeg',
        reference: '/fotografia-referencia-la-tregua-luces-de-existencia.png',
      },
      {
        title: 'Melancolía',
        location: 'Mahahual, México',
        technique: 'Técnica mixta sobre lienzo',
        dimensions: '90.5 × 70 cm',
        image: '/tecnica-mixta-obra-melancolia-luces-de-existencia.jpeg',
        reference: '/fotografia-referencia-melancolia-luces-de-existencia.png',
      },
      {
        title: 'Ecos de ocaso',
        location: 'Progreso, México',
        technique: 'Técnica mixta sobre MDF',
        dimensions: '59.5 × 50.5 cm',
        image: '/tecnica-mixta-obra-ecos-de-ocaso-luces-de-existencia.jpeg',
        reference: '/fotografia-referencia-ecos-de-ocaso-luces-de-existencia.png',
      },
      {
        title: 'A lo alto',
        location: 'Ciudad de México, México',
        technique: 'Técnica mixta sobre lienzo',
        dimensions: '90.5 × 70 cm',
        image: '/tecnica-mixta-obra-a-lo-alto-luces-de-existencia.jpeg',
        reference: '/fotografia-referencia-a-lo-alto-luces-de-existencia.png',
      },
    ],
  },
  {
    slug: 'reinterpretando',
    title: 'Reinterpretando',
    place: 'Restaurante Pizza Local, CDMX',
    date: '2017',
    statement: [
      'Nos convertimos en los lugares que visitamos, la comida que probamos, las personas que amamos. Esta muestra habla de algunos de esos momentos: es una representación física de piezas de mi memoria.',
      'Las obras aluden a instantes, paisajes, personas y objetos que me inspiraron, que me detuvieron para ser admirados y recordados. Hago una especie de fotografía mental y la traduzco a los colores que yo les asigné, con la magia que sentí, para volver a vivirlos un sinfín de veces.',
      'Ambos resultados enfatizan la importancia de comprender los matices de nuestra existencia, los claros y oscuros que en conjunto crearon una obra de arte que llamamos vida. Te invitan a ver a través de mis ojos, comprendiendo el valor de que cada persona tiene una forma única y válida de interpretar el universo.',
    ],
    cover: '/exposicion-reinterpretando-portada.jpeg',
    coverAlt: 'Reinterpretando — exposición individual',
    works: [
      {
        title: 'La Habana, Cuba',
        location: 'La Habana, Cuba',
        technique: 'Fotografía intervenida con acuarela',
        dimensions: '90 × 60 cm',
        image: '/fotografia-intervenida-la-habana-cuba-reinterpretando.jpeg',
      },
      {
        title: 'Florencia, Italia',
        location: 'Florencia, Italia',
        technique: 'Fotografía intervenida con acuarela',
        dimensions: '90 × 60 cm',
        image: '/fotografia-intervenida-florencia-italia-reinterpretando.jpeg',
      },
      {
        title: 'Lucca, Italia',
        location: 'Lucca, Italia',
        technique: 'Fotografía intervenida con acuarela',
        dimensions: '90 × 60 cm',
        image: '/fotografia-intervenida-lucca-italia-reinterpretando.jpeg',
      },
      {
        title: 'Gozo, Malta',
        location: 'Gozo, Malta',
        technique: 'Fotografía intervenida con acuarela',
        dimensions: '90 × 60 cm',
        image: '/fotografia-intervenida-gozo-malta-reinterpretando.jpeg',
      },
      {
        title: 'Progreso, México',
        location: 'Progreso, México',
        technique: 'Fotografía intervenida con acuarela',
        dimensions: '90 × 60 cm',
        image: '/fotografia-intervenida-progreso-mexico-reinterpretando.jpeg',
      },
      {
        title: 'Valle de Bravo, México',
        location: 'Valle de Bravo, México',
        technique: 'Fotografía intervenida con acuarela',
        dimensions: '90 × 60 cm',
        image: '/fotografia-intervenida-valle-de-bravo-mexico-reinterpretando.jpeg',
      },
    ],
  },
  {
    slug: 'memorias',
    title: 'Memorias',
    place: 'Cafetería Healthy Nutrition, CDMX',
    date: '2018',
    statement: [
      'Memoria. 1. f. Capacidad para recordar hechos o experiencias del pasado.',
      'Y al final eso somos: lo que probamos, vivimos, sentimos, disfrutamos, conocemos y experimentamos. Esos instantes que se quedan para siempre en nuestra mente, los recuerdos que van formando nuestro camino.',
      'La exposición recopila algunas de mis memorias representadas mediante diferentes técnicas: fotografía, pintura y fotografía intervenida con pintura. Es mi obra, mi aura, la que habla mejor que mis palabras: es el interior de mi alma.',
    ],
    cover: '/exposicion-memorias-portada.jpeg',
    coverAlt: 'Memorias — exposición individual',
    views: [
      { src: '/exposicion-memorias-montaje-1.jpeg', alt: 'Montaje de la exposición Memorias' },
      { src: '/exposicion-memorias-montaje-2.jpeg', alt: 'Montaje de la exposición Memorias' },
    ],
    works: [
      {
        title: 'La Habana, Cuba',
        location: 'La Habana, Cuba',
        technique: 'Fotografía',
        dimensions: '90 × 60 cm',
        image: '/fotografia-obra-la-habana-cuba-memorias.jpeg',
      },
      {
        title: 'Cuba',
        location: 'Cuba',
        technique: 'Fotografía',
        dimensions: '90 × 60 cm',
        image: '/fotografia-obra-cuba-memorias.jpeg',
      },
      {
        title: 'Gozo, Malta',
        location: 'Gozo, Malta',
        technique: 'Fotografía',
        dimensions: '90 × 60 cm',
        image: '/fotografia-obra-gozo-malta-memorias.jpeg',
      },
      {
        title: 'Malta',
        location: 'Malta',
        technique: 'Fotografía',
        dimensions: '90 × 60 cm',
        image: '/fotografia-obra-malta-memorias.jpeg',
      },
      {
        title: 'Portofino, Italia',
        location: 'Portofino, Italia',
        technique: 'Fotografía',
        dimensions: '90 × 60 cm',
        image: '/fotografia-obra-portofino-italia-memorias.jpeg',
      },
      {
        title: 'Ciudad de México, México',
        location: 'Ciudad de México, México',
        technique: 'Fotografía',
        dimensions: '90 × 60 cm',
        image: '/fotografia-obra-ciudad-de-mexico-mexico-memorias.jpeg',
      },
    ],
  },
]

export const exposicionesEn: Expo[] = [
  {
    slug: 'luces-de-existencia',
    title: 'Luces de existencia',
    place: 'Galería Aguafuerte, Mexico City',
    date: '2016',
    cover: '/exposicion-luces-de-existencia-portada.jpg',
    coverAlt: 'Luces de existencia — solo exhibition at Galería Aguafuerte, Mexico City',
    statement: [
      'This series was born from the way the colors of a landscape stir something in me.',
      'Colors are the soul of a place: they hold its spirit, they tell you stories, they are the living trace of what happens there, reflections that come together to form a whole.',
      'The goal of this project is to distill the places I have visited and photographed down to their essence, abstracting the colors I saw there in order to capture their existence on canvas.',
    ],
    works: [
      {
        title: 'Ventana Azul',
        location: 'Gozo, Malta',
        technique: 'Mixed media on MDF on «L-Orizzont» newspaper, Republic of Malta, 2015',
        dimensions: '86 × 66 cm',
        image: '/tecnica-mixta-obra-ventana-azul-luces-de-existencia.jpeg',
        reference: '/fotografia-referencia-ventana-azul-luces-de-existencia.png',
      },
      {
        title: 'Susurros',
        location: 'Garfagnana, Italy',
        technique: 'Mixed media on MDF on «La Nazione» newspaper, special centennial edition, Italy, 1959',
        dimensions: '86 × 66 cm',
        image: '/tecnica-mixta-obra-susurros-luces-de-existencia.jpeg',
        reference: '/fotografia-referencia-susurros-luces-de-existencia.png',
      },
      {
        title: 'Caminos',
        location: 'Acapulco, Mexico',
        technique: 'Mixed media on canvas',
        dimensions: '90 × 70.5 cm',
        image: '/tecnica-mixta-obra-caminos-luces-de-existencia.jpeg',
        reference: '/fotografia-referencia-caminos-luces-de-existencia.png',
      },
      {
        title: 'La Tregua',
        location: 'Puerto Escondido, Mexico',
        technique: 'Mixed media on MDF on «Excélsior» newspaper, Mexico City, 1990',
        dimensions: '86 × 66 cm',
        image: '/tecnica-mixta-obra-la-tregua-luces-de-existencia.jpeg',
        reference: '/fotografia-referencia-la-tregua-luces-de-existencia.png',
      },
      {
        title: 'Melancolía',
        location: 'Mahahual, Mexico',
        technique: 'Mixed media on canvas',
        dimensions: '90.5 × 70 cm',
        image: '/tecnica-mixta-obra-melancolia-luces-de-existencia.jpeg',
        reference: '/fotografia-referencia-melancolia-luces-de-existencia.png',
      },
      {
        title: 'Ecos de ocaso',
        location: 'Progreso, Mexico',
        technique: 'Mixed media on MDF',
        dimensions: '59.5 × 50.5 cm',
        image: '/tecnica-mixta-obra-ecos-de-ocaso-luces-de-existencia.jpeg',
        reference: '/fotografia-referencia-ecos-de-ocaso-luces-de-existencia.png',
      },
      {
        title: 'A lo alto',
        location: 'Mexico City, Mexico',
        technique: 'Mixed media on canvas',
        dimensions: '90.5 × 70 cm',
        image: '/tecnica-mixta-obra-a-lo-alto-luces-de-existencia.jpeg',
        reference: '/fotografia-referencia-a-lo-alto-luces-de-existencia.png',
      },
    ],
  },
  {
    slug: 'reinterpretando',
    title: 'Reinterpretando',
    place: 'Restaurante Pizza Local, Mexico City',
    date: '2017',
    statement: [
      'We become the places we visit, the food we taste, the people we love. This show is about some of those moments: it gives physical form to fragments of my memory.',
      'The works refer to moments, landscapes, people and objects that inspired me, that made me stop to admire them and remember them. I take a kind of mental photograph and translate it into the colors I associate with it, with all the magic I felt, so I can relive those moments again and again.',
      'Both approaches highlight how important it is to appreciate the nuances of our existence, the light and shadow that together create the work of art we call life. They invite you to see through my eyes, and to value the fact that every person has their own unique, valid way of interpreting the world.',
    ],
    cover: '/exposicion-reinterpretando-portada.jpeg',
    coverAlt: 'Reinterpretando — solo exhibition',
    works: [
      {
        title: 'La Habana, Cuba',
        location: 'La Habana, Cuba',
        technique: 'Photograph hand-painted with watercolor',
        dimensions: '90 × 60 cm',
        image: '/fotografia-intervenida-la-habana-cuba-reinterpretando.jpeg',
      },
      {
        title: 'Florence, Italy',
        location: 'Florence, Italy',
        technique: 'Photograph hand-painted with watercolor',
        dimensions: '90 × 60 cm',
        image: '/fotografia-intervenida-florencia-italia-reinterpretando.jpeg',
      },
      {
        title: 'Lucca, Italy',
        location: 'Lucca, Italy',
        technique: 'Photograph hand-painted with watercolor',
        dimensions: '90 × 60 cm',
        image: '/fotografia-intervenida-lucca-italia-reinterpretando.jpeg',
      },
      {
        title: 'Gozo, Malta',
        location: 'Gozo, Malta',
        technique: 'Photograph hand-painted with watercolor',
        dimensions: '90 × 60 cm',
        image: '/fotografia-intervenida-gozo-malta-reinterpretando.jpeg',
      },
      {
        title: 'Progreso, Mexico',
        location: 'Progreso, Mexico',
        technique: 'Photograph hand-painted with watercolor',
        dimensions: '90 × 60 cm',
        image: '/fotografia-intervenida-progreso-mexico-reinterpretando.jpeg',
      },
      {
        title: 'Valle de Bravo, Mexico',
        location: 'Valle de Bravo, Mexico',
        technique: 'Photograph hand-painted with watercolor',
        dimensions: '90 × 60 cm',
        image: '/fotografia-intervenida-valle-de-bravo-mexico-reinterpretando.jpeg',
      },
    ],
  },
  {
    slug: 'memorias',
    title: 'Memorias',
    place: 'Cafetería Healthy Nutrition, Mexico City',
    date: '2018',
    statement: [
      'Memory (n.): the ability to recall past events or experiences.',
      'And in the end, that’s what we are: what we taste, live, feel, enjoy, discover and experience. The moments that stay with us forever, the memories that shape our path.',
      'This exhibition brings together some of my memories, told through different techniques: photography, painting, and hand-painted photography. My work, my aura, speaks better than my words ever could: it is the inside of my soul.',
    ],
    cover: '/exposicion-memorias-portada.jpeg',
    coverAlt: 'Memorias — solo exhibition',
    views: [
      { src: '/exposicion-memorias-montaje-1.jpeg', alt: 'Installation view of the exhibition Memorias' },
      { src: '/exposicion-memorias-montaje-2.jpeg', alt: 'Installation view of the exhibition Memorias' },
    ],
    works: [
      {
        title: 'La Habana, Cuba',
        location: 'La Habana, Cuba',
        technique: 'Photography',
        dimensions: '90 × 60 cm',
        image: '/fotografia-obra-la-habana-cuba-memorias.jpeg',
      },
      {
        title: 'Cuba',
        location: 'Cuba',
        technique: 'Photography',
        dimensions: '90 × 60 cm',
        image: '/fotografia-obra-cuba-memorias.jpeg',
      },
      {
        title: 'Gozo, Malta',
        location: 'Gozo, Malta',
        technique: 'Photography',
        dimensions: '90 × 60 cm',
        image: '/fotografia-obra-gozo-malta-memorias.jpeg',
      },
      {
        title: 'Malta',
        location: 'Malta',
        technique: 'Photography',
        dimensions: '90 × 60 cm',
        image: '/fotografia-obra-malta-memorias.jpeg',
      },
      {
        title: 'Portofino, Italy',
        location: 'Portofino, Italy',
        technique: 'Photography',
        dimensions: '90 × 60 cm',
        image: '/fotografia-obra-portofino-italia-memorias.jpeg',
      },
      {
        title: 'Mexico City, Mexico',
        location: 'Mexico City, Mexico',
        technique: 'Photography',
        dimensions: '90 × 60 cm',
        image: '/fotografia-obra-ciudad-de-mexico-mexico-memorias.jpeg',
      },
    ],
  },
]

export function getExpo(slug: string, en = false): Expo | undefined {
  return (en ? exposicionesEn : exposicionesEs).find((e) => e.slug === slug)
}

export function allExpoSlugs(): string[] {
  return exposicionesEs.map((e) => e.slug)
}
