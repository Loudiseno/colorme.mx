import {
  lugares,
  gente,
  intervenida,
  producto,
  pintura,
  localize,
  localizePieces,
} from '@/lib/obra'

export interface GaleriaDef {
  slug: string
  title: string
  titleEn: string
  intro: string
  introEn: string
  images: (en: boolean) => { src: string; alt: string; caption?: string }[]
}

export const galerias: GaleriaDef[] = [
  {
    slug: 'lugares',
    title: 'Lugares',
    titleEn: 'Places',
    intro: 'Fotografías de los lugares que me he ido encontrando en el camino.',
    introEn: 'Photos of places I’ve come across on my travels.',
    images: (en) => localize(lugares, en),
  },
  {
    slug: 'gente',
    title: 'Gente',
    titleEn: 'People',
    intro: 'Miradas y sonrisas con las que he coincidido. Encuentros de un instante que, sin palabras y sin volver a repetirse, dejaron algo.',
    introEn: 'Faces and smiles I’ve crossed paths with. Brief, wordless encounters that will never happen again, yet left something behind.',
    images: (en) => localize(gente, en),
  },
  {
    slug: 'producto',
    title: 'Producto',
    titleEn: 'Product',
    intro: 'Fotografía de producto y gastronómica realizada para distintos clientes.',
    introEn: 'Product and food photography for a range of clients.',
    images: (en) => localizePieces(producto, en),
  },
  {
    slug: 'intervenida',
    title: 'Fotografía intervenida',
    titleEn: 'Altered photography',
    intro: 'Cada fotografía deja de ser una imagen repetible para volverse una pieza única.',
    introEn: 'Each photograph, worked on by hand, stops being a reproducible image and becomes a one-of-a-kind piece.',
    images: (en) => localizePieces(intervenida, en),
  },
  {
    slug: 'pintura',
    title: 'Pintura',
    titleEn: 'Painting',
    intro: 'Acuarela, óleo y acrílico, junto con periódicos y objetos encontrados en el camino.',
    introEn: 'Watercolor, oil and acrylic, combined with newspapers and objects I’ve found along the way.',
    images: (en) => localizePieces(pintura, en),
  },
]

export function getGaleria(slug: string) {
  return galerias.find((g) => g.slug === slug)
}

export function allGaleriaSlugs() {
  return galerias.map((g) => g.slug)
}

