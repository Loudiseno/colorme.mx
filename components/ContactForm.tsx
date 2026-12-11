'use client'

import { useState, FormEvent } from 'react'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

const copy = {
  es: {
    sent: '¡Mensaje enviado!',
    reply: 'Te responderé lo antes posible.',
    another: 'Enviar otro mensaje',
    error: 'Hubo un error. Por favor intenta de nuevo.',
    firstName: 'Nombre *',
    lastName: 'Apellidos',
    email: 'Correo electrónico *',
    supportQ: '¿Qué tipo de acompañamiento buscas? *',
    support: { 'Arte como terapia': 'Arte como terapia', 'Tanatología': 'Tanatología', 'Ambas': 'Ambas' } as Record<string, string>,
    sessionQ: '¿Qué tipo de sesión te gustaría? *',
    select: 'Selecciona una opción',
    individual: 'Individual',
    group: 'Grupal',
    workshop: 'Taller',
    modeQ: '¿Cómo preferirías realizar tu sesión?',
    inPerson: 'Presencial*',
    inPersonNote: '*Las sesiones presenciales se agendan según disponibilidad y localización.',
    availability: '¿Qué días y horarios tienes disponibles?',
    message: 'Mensaje (opcional)',
    sending: 'Enviando...',
    send: 'Enviar mensaje',
  },
  en: {
    sent: 'Message sent!',
    reply: 'I’ll get back to you as soon as I can.',
    another: 'Send another message',
    error: 'Something went wrong. Please try again.',
    firstName: 'First name *',
    lastName: 'Last name',
    email: 'Email *',
    supportQ: 'What kind of support are you looking for? *',
    support: { 'Arte como terapia': 'Art as therapy', 'Tanatología': 'Grief counseling', 'Ambas': 'Both' } as Record<string, string>,
    sessionQ: 'What type of session would you like? *',
    select: 'Choose an option',
    individual: 'Individual',
    group: 'Group',
    workshop: 'Workshop',
    modeQ: 'How would you prefer to meet?',
    inPerson: 'In person*',
    inPersonNote: '*In-person sessions depend on availability and location.',
    availability: 'Which days and times work for you?',
    message: 'Message (optional)',
    sending: 'Sending...',
    send: 'Send message',
  },
}

export default function ContactForm({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const t = copy[lang]
  const [status, setStatus] = useState<FormStatus>('idle')
  const [formData, setFormData] = useState({
    nombre: '',
    apellidos: '',
    email: '',
    tipoAcompanamiento: '',
    tipoSesion: '',
    modalidad: '',
    disponibilidad: '',
    mensaje: '',
  })

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('submitting')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setStatus('success')
        setFormData({
          nombre: '',
          apellidos: '',
          email: '',
          tipoAcompanamiento: '',
          tipoSesion: '',
          modalidad: '',
          disponibilidad: '',
          mensaje: '',
        })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="text-center py-12 bg-frost/50 rounded-3xl">
        <div className="w-16 h-16 rounded-full bg-teal-glow/30 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="text-teal" size={32} />
        </div>
        <h3 className="font-display text-2xl text-ink mb-2">{t.sent}</h3>
        <p className="text-charcoal/70">{t.reply}</p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-6 text-teal hover:text-teal-dark transition-colors font-medium"
        >
          {t.another}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {status === 'error' && (
        <div className="flex items-center gap-3 p-4 bg-coral/10 border border-coral/20 rounded-xl text-coral">
          <AlertCircle size={20} />
          <span>{t.error}</span>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <div className="relative">
          <input
            type="text"
            id="nombre"
            required
            value={formData.nombre}
            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            className="form-input-full peer"
            placeholder=" "
          />
          <label
            htmlFor="nombre"
            className="absolute left-4 top-3 text-slate/70 transition-all duration-200 pointer-events-none
                       peer-focus:-top-2 peer-focus:left-3 peer-focus:text-xs peer-focus:text-teal peer-focus:bg-canvas peer-focus:px-1
                       peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-canvas peer-[:not(:placeholder-shown)]:px-1"
          >
            {t.firstName}
          </label>
        </div>
        <div className="relative">
          <input
            type="text"
            id="apellidos"
            value={formData.apellidos}
            onChange={(e) => setFormData({ ...formData, apellidos: e.target.value })}
            className="form-input-full peer"
            placeholder=" "
          />
          <label
            htmlFor="apellidos"
            className="absolute left-4 top-3 text-slate/70 transition-all duration-200 pointer-events-none
                       peer-focus:-top-2 peer-focus:left-3 peer-focus:text-xs peer-focus:text-teal peer-focus:bg-canvas peer-focus:px-1
                       peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-canvas peer-[:not(:placeholder-shown)]:px-1"
          >
            {t.lastName}
          </label>
        </div>
      </div>

      <div className="relative">
        <input
          type="email"
          id="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="form-input-full peer"
          placeholder=" "
        />
        <label
          htmlFor="email"
          className="absolute left-4 top-3 text-slate/70 transition-all duration-200 pointer-events-none
                     peer-focus:-top-2 peer-focus:left-3 peer-focus:text-xs peer-focus:text-teal peer-focus:bg-canvas peer-focus:px-1
                     peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-canvas peer-[:not(:placeholder-shown)]:px-1"
        >
          {t.email}
        </label>
      </div>

      <div>
        <label className="block text-sm font-bold text-charcoal mb-3">
          {t.supportQ}
        </label>
        <div className="flex flex-wrap gap-3">
          {['Arte como terapia', 'Tanatología', 'Ambas'].map((option) => (
            <label
              key={option}
              className={`flex items-center gap-2 px-4 py-2 rounded-full cursor-pointer transition-all duration-300 border ${
                formData.tipoAcompanamiento === option
                  ? 'bg-[#B2F7EF] text-black border-[#5ECFC0] font-semibold'
                  : 'bg-mist/50 text-charcoal border-gray-300 hover:bg-[#5ECFC0]/30 hover:border-[#5ECFC0]'
              }`}
            >
              <input
                type="radio"
                name="tipoAcompanamiento"
                value={option}
                checked={formData.tipoAcompanamiento === option}
                onChange={(e) => setFormData({ ...formData, tipoAcompanamiento: e.target.value })}
                className="sr-only"
                required
              />
              <span className="text-sm font-medium">{t.support[option]}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="tipoSesion" className="block text-sm font-bold text-charcoal mb-3">
          {t.sessionQ}
        </label>
        <select
          id="tipoSesion"
          required
          value={formData.tipoSesion}
          onChange={(e) => setFormData({ ...formData, tipoSesion: e.target.value })}
          className="form-input-full appearance-none cursor-pointer"
        >
          <option value="">{t.select}</option>
          <option value="individual">{t.individual}</option>
          <option value="grupal">{t.group}</option>
          <option value="taller">{t.workshop}</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-bold text-charcoal mb-3">
          {t.modeQ}
        </label>
        <div className="flex flex-wrap gap-3">
          {['Online', 'Presencial*'].map((option) => (
            <label
              key={option}
              className={`flex items-center gap-2 px-4 py-2 rounded-full cursor-pointer transition-all duration-300 border ${
                formData.modalidad === option || (option === 'Presencial*' && formData.modalidad === 'Presencial')
                  ? 'bg-[#B2F7EF] text-black border-[#5ECFC0] font-semibold'
                  : 'bg-mist/50 text-charcoal border-gray-300 hover:bg-[#5ECFC0]/30 hover:border-[#5ECFC0]'
              }`}
            >
              <input
                type="radio"
                name="modalidad"
                value={option === 'Presencial*' ? 'Presencial' : option}
                checked={formData.modalidad === option || (option === 'Presencial*' && formData.modalidad === 'Presencial')}
                onChange={(e) => setFormData({ ...formData, modalidad: e.target.value })}
                className="sr-only"
              />
              <span className="text-sm font-medium">{option === 'Presencial*' ? t.inPerson : option}</span>
            </label>
          ))}
        </div>
        <p className="text-xs text-slate mt-2">
          {t.inPersonNote}
        </p>
      </div>

      <div className="relative">
        <input
          type="text"
          id="disponibilidad"
          value={formData.disponibilidad}
          onChange={(e) => setFormData({ ...formData, disponibilidad: e.target.value })}
          className="form-input-full peer"
          placeholder=" "
        />
        <label
          htmlFor="disponibilidad"
          className="absolute left-4 top-3 text-slate/70 transition-all duration-200 pointer-events-none
                     peer-focus:-top-2 peer-focus:left-3 peer-focus:text-xs peer-focus:text-teal peer-focus:bg-canvas peer-focus:px-1
                     peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-canvas peer-[:not(:placeholder-shown)]:px-1"
        >
          {t.availability}
        </label>
      </div>

      <div className="relative">
        <textarea
          id="mensaje"
          rows={4}
          value={formData.mensaje}
          onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
          className="form-input-full peer resize-none"
          placeholder=" "
        />
        <label
          htmlFor="mensaje"
          className="absolute left-4 top-3 text-slate/70 transition-all duration-200 pointer-events-none
                     peer-focus:-top-2 peer-focus:left-3 peer-focus:text-xs peer-focus:text-teal peer-focus:bg-canvas peer-focus:px-1
                     peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-canvas peer-[:not(:placeholder-shown)]:px-1"
        >
          {t.message}
        </label>
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="btn-primary inline-block w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed text-center"
      >
        {status === 'submitting' ? t.sending : t.send}
      </button>
    </form>
  )
}
