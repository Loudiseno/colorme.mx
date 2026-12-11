const testimonials = [
  {
    quote:
      'Llegué en un momento de mucho dolor tras una pérdida inesperada. En cada sesión sentí espacio, escucha y contención. El arte me permitió expresar lo que no podía decir con palabras.',
    name: 'Laura Sánchez',
    role: 'Finanzas',
  },
  {
    quote:
      'Lourdes es una guerrera que aprendió del dolor y cómo enfrentarlo. Ha sido mi compañera y guía en el camino de mi proceso de cáncer. Todo ha sido más llevadero y agradezco profundamente tenerla en mi vida.',
    name: 'Isabel Rodríguez',
    role: 'Maestra y terapeuta familiar',
  },
  {
    quote:
      'No sabía qué esperar del arte como terapia, pero fue liberador. Pude conectar conmigo de una forma que no había experimentado antes.',
    name: 'David Juárez',
    role: 'Emprendedor',
  },
]

const testimonialsEn = [
  {
    quote:
      'I came to Lou in a lot of pain after an unexpected loss. In every session I felt space, a listening ear and real support. Art let me express what I couldn’t put into words.',
    name: 'Laura Sánchez',
    role: 'Finance',
  },
  {
    quote:
      'Lourdes is a warrior who learned from pain and how to face it. She has been my companion and guide throughout my cancer journey. Everything has felt more bearable, and I’m deeply grateful to have her in my life.',
    name: 'Isabel Rodríguez',
    role: 'Teacher and family therapist',
  },
  {
    quote:
      'I didn’t know what to expect from art as therapy, but it was freeing. I connected with myself in a way I had never experienced before.',
    name: 'David Juárez',
    role: 'Entrepreneur',
  },
]

export default function Testimonials({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const isEn = lang === 'en'
  const items = isEn ? testimonialsEn : testimonials
  return (
    <section className="py-8 md:py-10 bg-[#B2F7EF]/5">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl text-black mb-3">
            {isEn ? 'Testimonials' : 'Testimonios'}
          </h2>
          <p className="text-black/70">{isEn ? 'In the words of people I’ve worked with' : 'Lo que dicen quienes han vivido el proceso'}</p>
        </div>

        {/* Testimonial cards grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((testimonial, index) => (
            <article
              key={index}
              className="bg-white rounded-2xl p-6 border border-[#B2F7EF] hover:border-black transition-all flex flex-col"
            >
              {/* Quote mark */}
              <span className="text-[#B2F7EF] text-6xl leading-none mb-2">
                "
              </span>

              {/* Quote text */}
              <blockquote className="text-lg text-black leading-relaxed flex-grow mb-6">
                {testimonial.quote}
              </blockquote>

              {/* Author */}
              <cite className="not-italic border-t border-[#B2F7EF] pt-4">
                <span className="block font-medium text-black">
                  {testimonial.name}
                </span>
                <span className="block text-black/60 text-sm mt-0.5">
                  {testimonial.role}
                </span>
              </cite>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
