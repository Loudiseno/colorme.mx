import type { Metadata } from 'next'
import Script from 'next/script'
import { siteConfig } from '@/lib/seo'

const title = 'Duelo en Navidad, Año Nuevo y Reyes: cuando las fiestas no se sienten igual'
const description =
  'Duelo en Navidad, Año Nuevo y Reyes: por qué estas fiestas se sienten distinto cuando algo cambió y qué puedes hacer para vivirlas a tu ritmo.'

export const metadata: Metadata = {
  title: `${title} | ColorMe`,
  description,
  keywords: [
    'duelo en Navidad',
    'duelo en Año Nuevo',
    'duelo en Reyes Magos',
    'Navidad sin ti',
    'primera Navidad sin mi mamá',
    'primera Navidad sin mi papá',
    'síndrome de la silla vacía',
    'cómo sobrellevar la Navidad en duelo',
    'Navidad lejos de casa',
    'cómo acompañar a alguien en duelo',
  ],
  alternates: {
    canonical: '/blog/duelo-en-navidad-y-ano-nuevo',
  },
  openGraph: {
    type: 'article',
    title: `${title} | ColorMe`,
    description,
    url: '/blog/duelo-en-navidad-y-ano-nuevo',
    images: [{ url: '/duelo-celebraciones.webp', width: 1672, height: 941 }],
  },
  robots: {
    index: true,
    follow: true,
  },
}

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: title,
  description,
  image: `${siteConfig.url}/duelo-celebraciones.webp`,
  datePublished: '2026-12-18',
  author: { '@type': 'Person', name: 'Lourdes Pérez', url: siteConfig.url },
  publisher: { '@type': 'Organization', name: 'ColorMe', url: siteConfig.url },
  mainEntityOfPage: `${siteConfig.url}/blog/duelo-en-navidad-y-ano-nuevo`,
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Script id="article-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {children}
    </>
  )
}
