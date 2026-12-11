import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Script from 'next/script'
import { ArrowLeft, Check, Calendar } from 'lucide-react'
import { siteConfig, generateServiceSchema, generateBreadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Art as Therapy | Healing Through Creativity',
  description:
    'Use art to explore and work through your emotions, with gentle, professional support. Individual and group sessions, online.',
  keywords: [
    'art as therapy',
    'art therapy online',
    'therapy through art',
    'online art therapy',
    'creative therapy',
    'therapeutic art',
    'expressive arts',
    'art therapy for grief',
    'art therapy for anxiety',
  ],
  alternates: {
    canonical: '/en/art-as-therapy',
  },
  openGraph: {
    title: 'Art as Therapy | Healing Through Creativity',
    description:
      'Explore and work through your emotions using art. Individual and group sessions.',
    url: `${siteConfig.url}/en/art-as-therapy`,
  },
}

const benefits = [
  'Express emotions that are hard to put into words.',
  'Work through trauma and painful experiences gently, without being pushed.',
  'Explore your inner world in a safe space.',
  'Get to know yourself better.',
  'Build tools for self-care and managing your emotions.',
  'Turn pain into healing and personal growth.',
  'Lower stress and anxiety (it reduces cortisol levels).',
  'Better focus and memory.',
  'A stronger mind-body connection.',
  'More self-esteem and confidence.',
  'A more flexible mind, open to new perspectives.',
]

const helpsWith = [
  {
    icon: '/icono-colorme-corazon.webp',
    title: 'Grief',
    description: 'Coming to terms with your loss, finding meaning in the absence and expressing whatever comes up, in a safe space.'
  },
  {
    icon: '/icono-colorme-estrella.webp',
    title: 'Self-discovery',
    description: 'Exploring your emotions, patterns and beliefs to understand what you feel and see your own experience more clearly.'
  },
  {
    icon: '/icono-colorme-arcoiris.webp',
    title: 'Change and transitions',
    description: 'Support through the changes that reshape your life, and new ways of looking at what you are going through.'
  },
  {
    icon: '/icono-colorme-nube-de-lluvia.webp',
    title: 'Illness and diagnosis',
    description: 'Support through the shock of a diagnosis, the course of the illness, and rebuilding your life afterward.'
  },
  {
    icon: '/icono-colorme-rayo.webp',
    title: 'Anxiety and stress',
    description: 'Expressing and releasing built-up tension to make room for calm and well-being.'
  },
  {
    icon: '/icono-colorme-esfera.webp',
    title: 'Self-esteem',
    description: 'Recognizing your worth, building your confidence and learning to look at yourself and your story with kindness.'
  },
]

export default function ArtAsTherapyPage() {
  const serviceSchema = generateServiceSchema({
    name: 'Art as Therapy',
    description:
      'Emotional support through art to express, understand and transform emotions. Individual and group sessions.',
    url: `${siteConfig.url}/en/art-as-therapy`,
  })

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: siteConfig.url },
    { name: 'Art as Therapy', url: `${siteConfig.url}/en/art-as-therapy` },
  ])

  return (
    <>
      <Script
        id="service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <section className="pt-28 pb-6 md:pt-32 md:pb-8 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-[#B2F7EF] px-8 py-3 rounded-xl mb-6 relative">
                <div className="absolute inset-0 bg-[#B2F7EF] opacity-40 rounded-xl blur-sm"></div>
                <h1 className="text-4xl md:text-5xl text-black relative z-10">
                  Art as Therapy
                </h1>
              </div>
              <p className="text-lg text-black leading-relaxed mb-4">
                <strong>Express and transform your emotions through art</strong>
              </p>
              <div className="space-y-4 text-lg text-black/70 leading-relaxed">
                <p>
                  A form of emotional support that uses the creative process to explore, express and transform what words can't reach.
                </p>
                <p>
                  Through color, texture and movement, we create a safe space where you can release tension, work through your emotions and connect with your inner world.
                </p>
                <p>
                  You don't need any artistic experience, and the goal isn't to make something beautiful. What matters is the freedom to create and what comes up along the way.
                </p>
              </div>
              <div className="mt-6">
                <a
                  href="https://wa.me/529992472678"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#B2F7EF] text-black px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#B2F7EF]/80 transition-all inline-block"
                >
                  Tell me more
                </a>
              </div>
            </div>
            <div className="relative flex justify-center">
              <Image
                src="/arteterapia-sesion-creativa.webp"
                alt="Art as therapy session — creative expression"
                width={400}
                height={400}
                priority
                className="w-full h-auto max-w-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-8 md:py-10 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <blockquote className="text-lg md:text-xl text-black/70 italic leading-relaxed font-light">
            “Exploring what we feel through what we create.”
          </blockquote>
        </div>
      </section>

      {/* What it helps with */}
      <section className="py-8 md:py-10 bg-[#B2F7EF]/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl text-black mb-4">
              How can art as therapy help you?
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {helpsWith.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 text-center border border-[#B2F7EF] hover:border-black transition-all"
              >
                <div className="w-28 h-28 mx-auto mb-4 relative">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    fill
                    className="object-contain"
                  />
                </div>
                <h3 className="text-lg text-black mb-2 font-semibold">{item.title}</h3>
                <p className="text-sm text-black/70 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
          <p className="max-w-3xl mx-auto mt-8 text-sm text-black/50 leading-relaxed text-center">
            This is not medical treatment or a clinical intervention. It does not provide diagnoses and is not a substitute for psychological or psychiatric care.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-8 md:py-10 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl text-black mb-8 text-center">
            Benefits of art as therapy
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#B2F7EF] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="text-black" size={14} />
                </div>
                <span className="text-black/80">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonios Gallery */}
      <section className="py-8 md:py-10 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <div className="inline-block bg-[#B2F7EF] px-8 py-3 rounded-xl mb-6 relative">
              <div className="absolute inset-0 bg-[#B2F7EF] opacity-40 rounded-xl blur-sm"></div>
              <h2 className="text-3xl md:text-4xl text-black relative z-10">Testimonials</h2>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-6">
            <div className="text-center">
              <div className="rounded-2xl overflow-hidden mb-3">
                <Image
                  src="/anagaby-final.jpeg"
                  alt="Testimonial from Ana Gaby"
                  width={400}
                  height={300}
                  className="w-full h-auto"
                />
              </div>
              <p className="text-sm text-black/60">Ana Gaby, age 11</p>
            </div>
            <div className="text-center">
              <div className="rounded-2xl overflow-hidden mb-3">
                <Image
                  src="/celeste-final.jpeg"
                  alt="Testimonial from Celeste"
                  width={400}
                  height={300}
                  className="w-full h-auto"
                />
              </div>
              <p className="text-sm text-black/60">Celeste, age 8</p>
            </div>
            <div className="text-center">
              <div className="rounded-2xl overflow-hidden mb-3">
                <Image
                  src="/mari-final.jpeg"
                  alt="Testimonial from Mari"
                  width={400}
                  height={300}
                  className="w-full h-auto"
                />
              </div>
              <p className="text-sm text-black/60">Mari, age 9</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-8 md:py-10 bg-[#B2F7EF]/5">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl text-black mb-8">
            How does it work?
          </h2>
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-[#B2F7EF]">
              <h3 className="text-xl text-black mb-2">1. Free introductory call</h3>
              <p className="text-black/70">
                A free 30-minute online chat to get to know each other, hear what's going on for you, and see whether art as therapy is the right fit.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#B2F7EF]">
              <h3 className="text-xl text-black mb-2">2. A plan tailored to you</h3>
              <p className="text-black/70">
                Together we put together a plan based on where you are in life, your goals and your specific needs.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#B2F7EF]">
              <h3 className="text-xl text-black mb-2">3. Regular sessions</h3>
              <p className="text-black/70">
                50-minute sessions designed just for you, where art-based practices help you express, explore and work through what you're going through, at your own pace.
              </p>
            </div>
          </div>
        </div>
      </section>


{/* CTA */}
      <section className="py-8 md:py-10 bg-[#B2F7EF]/5">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl text-black mb-4">
            Ready to begin?
          </h2>
          <p className="text-black/70 mb-8">
            Book your free first session and discover how art can
            help you along the way.
          </p>
          <a
            href={siteConfig.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#B2F7EF] text-black px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#B2F7EF]/80 transition-all inline-block"
          >
            Book your free session
          </a>
        </div>
      </section>
    </>
  )
}
