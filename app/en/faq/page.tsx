'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ChevronDown } from 'lucide-react'
import { siteConfig } from '@/lib/seo'

// Espejo en inglés de la sección de preguntas frecuentes.
const faqs = [
  {
    question: 'What kind of sessions do you offer?',
    answer:
      'I offer individual sessions, group sessions and workshops in both grief counseling and art as therapy, tailored to what you need. All sessions are available online.',
  },
  {
    question: 'How long are the sessions?',
    answer:
      'The first session is a free 30-minute introductory call. Regular individual sessions are 50 minutes. For group sessions and workshops, the length depends on the group’s goals.',
  },
  {
    question: 'Do I have to choose between grief counseling and art as therapy?',
    answer:
      'Not necessarily. Some people prefer to work only with art, others prefer to talk, and often we combine both. We’ll decide together based on what you’re going through and what feels right for you.',
  },
  {
    question: 'Do I need to know how to draw?',
    answer:
      'No, you don’t need any artistic experience at all. In art as therapy, technique and how the finished piece looks don’t matter. It’s about expressing and exploring your emotions, not making "pretty" art. The focus is on what comes up during the process, not on the end result.',
  },
  {
    question: 'Can I combine these sessions with other therapies or medical treatment?',
    answer:
      'Yes, absolutely. These sessions are meant to complement other care, not replace it. Grief counseling and art as therapy can be a great support alongside any medical, psychological or spiritual path you’re already on.',
  },
  {
    question: 'How can I book a session?',
    answer:
      'You can book your free first session right from this page: the booking button takes you to a calendar where you can pick the time that works best for you. You can also reach me by email or WhatsApp.',
  },
  {
    question: 'Is this a clinical treatment? Will I get a diagnosis?',
    answer:
      'No. This is not medical treatment or a clinical intervention. It does not provide diagnoses and is not a substitute for psychological or psychiatric care. I don’t assess mental health disorders, run standardized psychological tests or prescribe medication.',
  },
]

export default function EnFaqPage() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <main lang="en" className="pt-28 pb-6 md:pt-32 md:pb-8">
      <div className="max-w-3xl mx-auto px-6">
        <Link
          href="/en"
          className="inline-flex items-center gap-2 text-black hover:text-black/70 transition-colors mb-8"
        >
          <ArrowLeft size={18} />
          Back to home
        </Link>

        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl text-black mb-4">Frequently asked questions</h1>
          <p className="text-black/70">
            Answers to the questions I get asked most about sessions.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={faq.question} className="border border-[#B2F7EF] rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 text-left px-6 py-4 hover:bg-[#B2F7EF]/10 transition-colors"
                aria-expanded={open === i}
              >
                <span className="text-black font-medium">{faq.question}</span>
                <ChevronDown
                  size={20}
                  className={`shrink-0 text-black/50 transition-transform duration-300 ${
                    open === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-black/70 leading-relaxed">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-black/70 mb-6">Still have a question? Let&apos;s talk.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={siteConfig.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#B2F7EF] text-black px-6 py-3 rounded-full text-sm font-medium hover:bg-[#B2F7EF]/80 transition-all"
            >
              Book your free first session
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="bg-white text-black border border-black/10 px-6 py-3 rounded-full text-sm font-medium hover:bg-[#B2F7EF]/20 transition-all"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
