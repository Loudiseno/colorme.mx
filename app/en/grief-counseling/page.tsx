import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Script from 'next/script'
import { Check } from 'lucide-react'
import { siteConfig, generateServiceSchema, generateBreadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Grief Counseling | Support Through Loss and Change',
  description:
    'Professional grief counseling for loss, bereavement and major life changes. Online sessions with a warm, compassionate approach to help you find meaning again.',
  keywords: [
    'grief counseling',
    'grief support',
    'grief therapy',
    'bereavement support',
    'coping with loss',
    'grief after death',
    'grief counselor',
    'online grief support',
    'meaning after loss',
    'processing grief',
    'compassionate grief care',
  ],
  alternates: {
    canonical: '/en/grief-counseling',
  },
  openGraph: {
    title: 'Grief Counseling | Support Through Loss',
    description:
      'Professional, compassionate support through grief and loss. Online sessions.',
    url: `${siteConfig.url}/en/grief-counseling`,
  },
}

const typesOfLoss = [
  {
    icon: '/icono-colorme-corazon-latido.webp',
    title: 'Relational',
    description: 'Losing an important relationship: the death of a loved one or a pet, a breakup, a divorce or family estrangement.',
  },
  {
    icon: '/icono-colorme-estrella.webp',
    title: 'Intrapersonal',
    description: 'Losing your sense of identity, meaning or purpose: an existential crisis, a change of career or role, a sense of failure, or plans and dreams that fell through.',
  },
  {
    icon: '/icono-colorme-esfera.webp',
    title: 'Material',
    description: 'Losing security or belongings: financial hardship, losing your job or your home, or objects with sentimental value.',
  },
  {
    icon: '/icono-colorme-rayo.webp',
    title: 'Health',
    description: 'Physical, mental or emotional changes: a diagnosis, chronic illness, disability, infertility, pregnancy or infant loss, or cognitive decline.',
  },
  {
    icon: '/icono-colorme-destellos.webp',
    title: 'Developmental',
    description: 'Life transitions: aging, retirement, an empty nest, the end of a chapter, a big move or relocating to another country.',
  },
  {
    icon: '/icono-colorme-sendero-de-estrellas.webp',
    title: 'Ambiguous',
    description: 'Losses with no clear ending, or that others don’t fully recognize: a missing person, leaving your home country, miscarriage, or relationships no one knew about.',
  },
]

const process = [
  {
    title: 'Active listening',
    description: 'A safe, supportive space where you can say what you feel freely, without judgment or pressure.',
  },
  {
    title: 'Emotional support',
    description: 'I’m with you through whatever comes up: sadness, anger, guilt, fear or confusion.',
  },
  {
    title: 'Making sense of the loss',
    description: 'Together, we look for meaning and ways to make the loss part of your story.',
  },
  {
    title: 'Practical tools',
    description: 'Practical resources to help you get through day-to-day life and take care of yourself along the way.',
  },
]

const sessionTypes = [
  { icon: '/columpio.webp', title: 'Individual sessions', description: 'One-on-one sessions shaped around your pace and your needs, with close, attentive support.' },
  { icon: '/corazon.webp', title: 'Group sessions', description: 'Safe spaces to create, share and heal together, around themes the group has in common.' },
  { icon: '/adolecente-hombre.webp', title: 'Workshops for organizations', description: 'Emotional well-being programs tailored to your team’s goals.' },
]

export default function GriefCounselingPage() {
  const serviceSchema = generateServiceSchema({
    name: 'Grief Counseling',
    description:
      'Professional support through loss, change and grief, helping you find meaning again with a warm, compassionate approach.',
    url: `${siteConfig.url}/en/grief-counseling`,
  })

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: siteConfig.url },
    { name: 'Grief Counseling', url: `${siteConfig.url}/en/grief-counseling` },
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
                  Grief Counseling
                </h1>
              </div>
              <p className="text-lg text-black leading-relaxed mb-4">
                <strong>Professional support through grief and loss</strong>
              </p>
              <div className="space-y-4 text-lg text-black/70 leading-relaxed mb-6">
                <p>
                  Emotional support through loss, grief and the end of life.
                </p>
                <p>
                  A safe space to express your pain, make room for your emotions and make sense of what you've been through.
                </p>
                <p>
                  It's not only about death. Grief counseling also helps with losses that are less visible: relationships that end, a diagnosis, the loss of a pet, a job or a chapter of your life.
                </p>
              </div>
              <div>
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
                src="/columpio.webp"
                alt="Grief counseling — support through loss"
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
          <p className="text-2xl md:text-3xl text-black leading-relaxed">
            &ldquo;Grief isn&apos;t just saying goodbye. It&apos;s letting go, transforming, and moving forward with love.&rdquo; — Lou
          </p>
        </div>
      </section>

      {/* Healing after a loss */}
      <section className="py-8 md:py-10 bg-[#B2F7EF]/5">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl text-black mb-8 text-center">
            What is grief counseling?
          </h2>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-4 text-lg text-black/70 leading-relaxed">
              <p>
                Grief is a natural response to loss. It's an emotional, physical and psychological process that helps us face what happened, work through it and adjust to a new reality.
              </p>
              <p>
                It doesn't follow a straight line or a set timeline; everyone experiences it differently. It can bring up all kinds of emotions (sadness, anger, confusion, guilt, even relief), and all of them are valid.
              </p>
              <p>
                Acknowledging what we feel is the first step toward turning pain into healing and emotional well-being.
              </p>
            </div>
            <div className="flex justify-center">
              <Image
                src="/2-2.webp"
                alt="Healing after a loss"
                width={600}
                height={450}
                className="w-full h-auto rounded-3xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Types of Loss */}
      <section className="py-8 md:py-10 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl text-black mb-4">
              Types of loss I can help you with
            </h2>
            <p className="text-black/70 max-w-2xl mx-auto">
              Grief isn't only about death. Many kinds of loss affect us emotionally, and all of them deserve to be acknowledged and supported.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {typesOfLoss.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-5 text-center border border-[#B2F7EF] hover:border-black transition-all"
              >
                <div className="w-24 h-24 mx-auto mb-4 relative">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    fill
                    className="object-contain"
                  />
                </div>
                <h3 className="text-lg text-black mb-2">{item.title}</h3>
                <p className="text-sm text-black/70 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How can grief counseling help */}
      <section className="py-8 md:py-10 bg-[#B2F7EF]/5">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl text-black mb-8">
            How can grief counseling help you?
          </h2>
          <div className="space-y-3 mb-8">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#B2F7EF] flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="text-black" size={14} />
              </div>
              <span className="text-black/80">It gives you a safe, supportive space to express what you feel, without judgment and at your own pace.</span>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#B2F7EF] flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="text-black" size={14} />
              </div>
              <span className="text-black/80">It helps you work through complicated or stuck emotions, so your pain can find a way out.</span>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#B2F7EF] flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="text-black" size={14} />
              </div>
              <span className="text-black/80">It encourages deep reflection and self-understanding during times of crisis or transition.</span>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#B2F7EF] flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="text-black" size={14} />
              </div>
              <span className="text-black/80">It validates your emotions and helps you understand that even the most contradictory feelings are normal.</span>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#B2F7EF] flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="text-black" size={14} />
              </div>
              <span className="text-black/80">It helps you adjust to a new reality, so everyday life can slowly find its rhythm again.</span>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#B2F7EF] flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="text-black" size={14} />
              </div>
              <span className="text-black/80">It honors what you lost, helping you make room for the absence in your life story and keep the bond alive in a new way.</span>
            </div>
          </div>
          <div className="text-center">
            <a
              href={siteConfig.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#B2F7EF] text-black px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#B2F7EF]/80 transition-all inline-block"
            >
              Book your session
            </a>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-8 md:py-10 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl text-black mb-8">
            What happens in a session?
          </h2>
          <div className="space-y-6">
            {process.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 border border-[#B2F7EF]">
                <h3 className="text-xl text-black mb-2 font-semibold">{item.title}</h3>
                <p className="text-black/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Session Types */}
      <section className="py-8 md:py-10 bg-[#B2F7EF]/5">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl text-black mb-10 text-center">
            Types of sessions
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {sessionTypes.map((type, index) => (
              <div key={index} className="text-center">
                <div className="w-32 h-32 mx-auto mb-4 relative">
                  <Image
                    src={type.icon}
                    alt={type.title}
                    fill
                    className="object-contain"
                  />
                </div>
                <h3 className="text-xl md:text-2xl text-black mb-3 font-semibold">{type.title}</h3>
                <p className="text-black/70 leading-relaxed">{type.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Combined approach */}
      <section className="py-8 md:py-10 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl text-black mb-6">
            Grief counseling and art as therapy: a combined approach
          </h2>
          <div className="space-y-4 text-black/70 leading-relaxed">
            <p>
              I often combine grief counseling with art as therapy for more complete support. Art can be a powerful way to express emotions that are hard to put into words.
            </p>
            <p>
              It's never required: some people prefer to just talk, while others find art comes more naturally. Together, we'll decide what works best for you.
            </p>
          </div>
          <div className="mt-6">
            <Link
              href="/en/art-as-therapy"
              className="text-black hover:text-black/70 transition-colors font-medium inline-flex items-center gap-2"
            >
              Learn more about art as therapy
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-8 md:py-10 bg-[#B2F7EF]/5">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl text-black mb-4">
            You don't have to go through this alone
          </h2>
          <p className="text-black/70 mb-8">
            The first step is the hardest. Book a free first session and let's talk about how I can help.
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
