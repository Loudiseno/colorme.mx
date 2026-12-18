'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Calendar } from 'lucide-react'
import { siteConfig } from '@/lib/seo'
import RecognitionThumb from '@/components/RecognitionThumb'

export default function EnAboutPage() {
  return (
    <article className="pt-28 pb-6 md:pt-32 md:pb-8">
      <div className="max-w-4xl mx-auto px-6">
        {/* Hero Section */}
        <header className="mb-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="inline-block bg-[#B2F7EF] px-8 py-3 rounded-xl mb-6 relative">
                <div className="absolute inset-0 bg-[#B2F7EF] opacity-40 rounded-xl blur-sm"></div>
                <h1 className="text-4xl md:text-5xl text-black relative z-10">
                  Hi, I'm Lou
                </h1>
              </div>
              <p className="text-lg text-black leading-relaxed mb-4">
                <strong>Grief counselor and art-as-therapy facilitator, designer, artist and cancer survivor.</strong>
              </p>
              <p className="text-lg text-black/70 leading-relaxed">
                Creativity has always been my way of connecting with the world. My own losses led me to support others through change and transformation, whether by listening, through art, or a mix of both. My training draws on techniques from Mexico, Bali, Thailand, Malaysia, India and the United Kingdom.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <div className="bg-white rounded-3xl p-6 border border-[#B2F7EF]">
                <Image
                  src="/lourdes-perez-arteterapeuta-tanatologa-aficiones.webp"
                  alt="Lou — grief counselor, art-as-therapy facilitator, artist, photographer, designer, traveler and more"
                  width={500}
                  height={488}
                  priority
                  className="w-full h-auto rounded-2xl"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Story Section */}
        <section className="mb-16">
          <h2 className="text-3xl text-black mb-6 uppercase tracking-wide">My story</h2>
          <div className="prose prose-lg max-w-none text-black/70">
            <p>
              A few years ago, a cancer diagnosis turned my life upside down. Suddenly I was facing a deep, frightening uncertainty.
            </p>
            <p>
              During treatment, art, which had always been part of my life as a designer and artist, became a refuge. It gave me a language for what I couldn't put into words, a way to work through my emotions and find my way back to myself.
            </p>
            <p>
              As I recovered, I knew I wanted to dedicate myself to walking alongside others through their own journeys, by listening and through art. I'm also the author of <em>Indeleble</em> (available on Amazon in English and Spanish), a book about my experience with cancer and how it transformed me.
            </p>
          </div>
        </section>

        {/* Formation Section */}
        <section className="mb-16">
          <h2 className="text-3xl text-black mb-6 uppercase tracking-wide">My training</h2>
          <div className="prose prose-lg max-w-none text-black/70">
            <h3 className="text-black">Grief counseling</h3>
            <p>
              I trained as a grief counselor (thanatology) at Universidad Iberoamericana in Mexico City. This allows me to support people through loss, grief and coming face to face with death, with an approach that is both professional and deeply human.
            </p>

            <h3 className="text-black">Art as therapy</h3>
            <p>
              My training in this field spans several countries and approaches: an art-as-therapy facilitator course, a specialization in Expressive Arts for working with children, and studies in Bali, where I went deeper into practices such as Steiner's Mythical Creatures, wet-on-wet painting, expressive line work and the abstract family portrait, in a setting rooted in ancestral traditions of well-being.
            </p>

            <h3 className="text-black">Reiki</h3>
            <p>
              I was certified in Rishikesh, India, the world capital of yoga and meditation. This energy-healing practice allows me to offer more holistic support.
            </p>

            <h3 className="text-black">Graphic design, painting and photography</h3>
            <p>
              I have a degree in Graphic Design from Universidad Iberoamericana and later earned a diploma in Photographic Painting from CAC (Centro de Arte Contemporáneo). My work has been shown in solo and group exhibitions of art, photography and mixed-media photography.
            </p>

            <h3 className="text-black">Other studies and practices</h3>
            <p>
              Over the years I've studied different practices and approaches around the world, and brought what I learned into both my personal and professional life:
            </p>
            <ul>
              <li><strong>India</strong> — Traditional techniques and their connection to spirituality; mandala making.</li>
              <li><strong>Thailand</strong> — Meditative art and contemplative practices.</li>
              <li><strong>Malaysia</strong> — A blend of Asian artistic traditions, such as batik.</li>
              <li><strong>Bali</strong> — Balinese artistic traditions and their connection to emotion, plus breathwork (conscious breathing techniques to regulate emotions and release tension).</li>
              <li><strong>United Kingdom</strong> — The Science of Trauma &amp; the Body.</li>
              <li>
                <strong>Mexico</strong>
                <ul>
                  <li>Palliative care (Universidad Anáhuac).</li>
                  <li>Facing compassion fatigue and burnout (Elisabeth Kübler-Ross Foundation).</li>
                </ul>
              </li>
            </ul>
          </div>
        </section>

        {/* Talks & outreach */}
        <section className="mb-16">
          <h2 className="text-3xl text-black mb-6 uppercase tracking-wide">Talks, workshops and media</h2>
          <div className="prose prose-lg max-w-none text-black/70">
            <p>
              I regularly give talks, workshops and masterclasses, and join podcasts and conversations about art, emotions, grief, the human experience and other topics that invite us to connect, reflect and create.
            </p>
            <p>
              Talks and workshops:
            </p>
            <ul>
              <li><strong>Fundación Rebeca de Alba</strong>, 2026 — &laquo;La huella de mi 2026&raquo; (The Mark My 2026 Left)<br />Group art-as-therapy session for patients, families and caregivers to reflect on what the year brought and choose what to carry with them into the new one.
                <RecognitionThumb
                  src="/Reconocimiento_lahuellademi2026_RebecadeAlba.png"
                  alt="Certificate of recognition from Fundación de Alba to Lou Pérez Irigoyen for the session La huella de mi 2026, part of its Capacity Building Program"
                  caption="Recognition from Fundación Rebeca de Alba for taking part in its Capacity Building Program through the session «La huella de mi 2026», 2026."
                  width={2000}
                  height={1414}
                  openLabel="View Fundación Rebeca de Alba recognition full size"
                  closeLabel="Close"
                />
                <div className="not-prose ml-0 sm:ml-6 max-w-xl mb-4">
                  <p className="text-sm font-semibold text-black/70 mb-2">Testimonials</p>
                  <blockquote className="italic text-black/70 leading-relaxed mb-2">
                    &ldquo;My favorite topic was this last one, &lsquo;La huella de mi 2026.&rsquo; It made me feel more motivated and helped me think about how I want to feel next year.&rdquo;
                    <span className="block not-italic text-sm text-black/50 mt-1">— Cancer patient</span>
                  </blockquote>
                  <blockquote className="italic text-black/70 leading-relaxed mb-2">
                    &ldquo;Every session left something beautiful in me, but Friday’s, &lsquo;La huella de mi 2026,&rsquo; moved me deeply. I cried and cried during the session.&rdquo;
                    <span className="block not-italic text-sm text-black/50 mt-1">— Cancer patient</span>
                  </blockquote>
                </div>
              </li>
              <li><strong>FUCAM</strong>, 2026 — &laquo;Pintar Octubre&raquo; (Painting October)<br />Group art-as-therapy session for patients and their families during Breast Cancer Awareness Month.
                <RecognitionThumb
                  src="/reconocimiento_taller_Fucam.png"
                  alt="Certificate of recognition from FUCAM A.C. (Breast Cancer Foundation, Mexico) to Lou Pérez Irigoyen, founder of COLORME, for leading an online art therapy workshop for patients"
                  caption="Recognition from FUCAM A.C. for its online art therapy workshop for patients, 2026."
                  width={1820}
                  height={1394}
                  openLabel="View FUCAM recognition full size"
                  closeLabel="Close"
                />
              </li>
              <li><strong>FUNAET A.C.</strong>, 2025 — &laquo;Cerrando ciclos, abriendo caminos&raquo; (Closing chapters, opening new paths)<br />Grief counseling talk and group art-as-therapy session for patients and their families.</li>
              <li><strong>Oncoayuda A.C.</strong>, 2021 — Personal story and cancer awareness talk.</li>
              <li><strong>Toca Fest Week, Grupo Surman</strong>, 2021 — Personal story and cancer awareness talk.</li>
              <li><strong>UFC Gym México</strong>, 2019 — Personal story and cancer awareness talk.</li>
            </ul>
            <p>
              Masterclass:
            </p>
            <ul>
              <li>&laquo;El arte de habitar tu duelo&raquo; (The Art of Living With Your Grief), 2025&ndash;2026 — A space to understand and reflect on grief, combined with a hands-on art-as-therapy experience.</li>
            </ul>
            <p>
              Podcast episodes:
            </p>
            <ul>
              <li>&laquo;Duelos en Navidad y Año Nuevo&raquo; (Grief at Christmas and New Year&apos;s), 2026 — with El Buzón de Mamá.</li>
              <li>&laquo;La pérdida de un hijo&raquo; (Losing a Child), 2026.</li>
              <li>&laquo;Duelos invisibles&raquo; (Invisible Grief), 2026 — with El Buzón de Mamá.</li>
            </ul>
          </div>
        </section>

        {/* Previous Career Section */}
        <section className="mb-16">
          <h2 className="text-3xl text-black mb-6 uppercase tracking-wide">Professional background</h2>
          <div className="prose prose-lg max-w-none text-black/70">
            <p>
              Before dedicating myself to grief counseling and art as therapy, I built a successful career in the creative and business worlds as a graphic designer, professional photographer, brand director, and branding and communications specialist.
            </p>
            <p>
              I've worked with corporations such as Grupo Carso, media agencies, startups like Rappi and E1, and internationally recognized brands and agencies including Saks Fifth Avenue, WPP, Havas, IPG, Publicis, Kellogg's, Jose Cuervo, Unilever, Nestlé, Heineken, PepsiCo, Adidas, Oscar de la Renta, Lanvin, Cushnie et Ochs and Fashion's Night Out, among others.
            </p>
          </div>
        </section>

        {/* Book Section */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-0 items-stretch rounded-3xl overflow-hidden border border-[#B2F7EF]">
            <div className="bg-[#B2F7EF]/10 p-8 md:p-10 flex items-center">
              <div>
                <h2 className="text-3xl text-black mb-2"><strong>Indeleble</strong></h2>
                <p className="text-base text-black font-bold mb-6">
                  A true story of resilience and surviving cancer
                </p>
                <div className="space-y-4 leading-relaxed mb-8">
                  <p className="text-black/70">
                    You think you're invincible, until a diagnosis changes everything. When cancer shows up without warning, your dreams are put on hold and uncertainty takes over.
                  </p>
                  <p className="text-black/70">
                    But in the midst of the fear, something else emerges: the strength to face the unthinkable, and the ability to heal, not just the body but the soul.
                  </p>
                  <p className="text-black/70">
                    An honest story about life, personal transformation, and the beauty that survives even in chaos.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={siteConfig.book.amazonEs}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#B2F7EF] text-black px-5 py-2 rounded-full text-sm font-medium hover:bg-[#B2F7EF]/80 transition-all"
                  >
                    Spanish edition
                  </a>
                  <a
                    href={siteConfig.book.amazonEn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-black text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-black/90 transition-all"
                  >
                    English edition
                  </a>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 md:p-10 flex items-center justify-center">
              <div className="max-w-sm mx-auto">
                <Image
                  src="/libro-indeleble-cancer-resiliencia.webp"
                  alt="Indeleble — a book on resilience and surviving cancer by Lou"
                  width={400}
                  height={300}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center p-8 bg-white rounded-2xl border border-[#B2F7EF]">
          <h2 className="text-3xl text-black mb-4">
            Would you like some support?
          </h2>
          <p className="text-black/70 mb-8 max-w-xl mx-auto">
            If you're going through grief, loss or a big life change, I'm here to walk alongside you. The first session is free.
          </p>
          <Link
            href="/en#contact"
            className="bg-[#B2F7EF] text-black px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#B2F7EF]/80 transition-all inline-block"
          >
            Book your free first session
          </Link>
        </section>
      </div>
    </article>
  )
}
