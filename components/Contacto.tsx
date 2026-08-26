'use client'

import { useState, ChangeEvent, FormEvent } from 'react'

interface FormData {
  nome: string
  empresa: string
  email: string
  telefone: string
  mensagem: string
}

interface ContactInfo {
  label: string
  value: string
  href?: string
  icon: React.ReactElement
}

const contactInfos: ContactInfo[] = [
  {
    label: 'Telefone',
    value: '+258 858 981 053',
    href: 'tel:+258858981053',
    icon: (
      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
        />
      </svg>
    ),
  },
  {
    label: 'Email',
    value: 'info@skytty.co.mz',
    href: 'mailto:info@skytty.co.mz',
    icon: (
      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    label: 'Website',
    value: 'www.skytty.co.mz',
    href: 'https://www.skytty.com',
    icon: (
      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
        />
      </svg>
    ),
  },
  {
    label: 'Localização',
    value: 'Maputo, Moçambique',
    icon: (
      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
]

const initialForm: FormData = {
  nome: '',
  empresa: '',
  email: '',
  telefone: '',
  mensagem: '',
}

export default function Contacto(): React.ReactElement {
  const [form, setForm] = useState<FormData>(initialForm)
  const [sent, setSent] = useState<boolean>(false)

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault()
    // Integrate with email service in production
    setSent(true)
  }

  return (
    <section id="contacto" className="py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-0.5 bg-sky-red" />
              <span className="font-sans text-sky-red text-sm font-semibold tracking-[0.3em] uppercase">
                Fale Connosco
              </span>
            </div>
            <h2 className="font-display text-sky-dark text-5xl md:text-6xl leading-none mb-8">
              ENTRE EM<br />
              <span className="text-sky-red">CONTACTO</span>
            </h2>
            <p className="font-body text-gray-600 text-lg leading-relaxed mb-12 max-w-md">
              Pronto para modernizar as suas operações? Fale connosco e descubra como a Skytty pode
              ser o seu parceiro estratégico.
            </p>

            <div className="space-y-6">
              {contactInfos.map((info) => (
                <div key={info.label} className="flex items-start gap-5">
                  <div className="w-12 h-12 bg-sky-red flex items-center justify-center flex-shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <div className="font-sans font-semibold text-sky-dark text-sm tracking-wider uppercase mb-1">
                      {info.label}
                    </div>
                    {info.href ? (
                      <a
                        href={info.href}
                        target={info.href.startsWith('http') ? '_blank' : undefined}
                        rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="font-body text-gray-600 text-lg hover:text-sky-red transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="font-body text-gray-600 text-lg">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-gray-50 p-8 md:p-10 border border-gray-100">
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">
                <div className="w-16 h-16 bg-sky-red flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-display text-sky-dark text-3xl mb-3">MENSAGEM ENVIADA</h3>
                <p className="font-body text-gray-500">
                  Obrigado pelo contacto. A nossa equipa responderá em breve.
                </p>
                <button
                  onClick={() => { setForm(initialForm); setSent(false) }}
                  className="mt-6 text-sky-red font-sans text-sm font-semibold tracking-wider uppercase underline"
                >
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="font-display text-sky-dark text-2xl tracking-wider mb-6">
                  ENVIE UMA MENSAGEM
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-sans text-xs font-semibold text-gray-500 tracking-wider uppercase block mb-2">
                      Nome *
                    </label>
                    <input
                      type="text"
                      name="nome"
                      required
                      value={form.nome}
                      onChange={handleChange}
                      placeholder="O seu nome"
                      className="w-full border border-gray-200 bg-white px-4 py-3 font-body text-gray-900 text-sm focus:outline-none focus:border-sky-red transition-colors"
                    />
                  </div>
                  <div>
                    <label className="font-sans text-xs font-semibold text-gray-500 tracking-wider uppercase block mb-2">
                      Empresa
                    </label>
                    <input
                      type="text"
                      name="empresa"
                      value={form.empresa}
                      onChange={handleChange}
                      placeholder="Nome da empresa"
                      className="w-full border border-gray-200 bg-white px-4 py-3 font-body text-gray-900 text-sm focus:outline-none focus:border-sky-red transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-sans text-xs font-semibold text-gray-500 tracking-wider uppercase block mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="email@empresa.co.mz"
                    className="w-full border border-gray-200 bg-white px-4 py-3 font-body text-gray-900 text-sm focus:outline-none focus:border-sky-red transition-colors"
                  />
                </div>

                <div>
                  <label className="font-sans text-xs font-semibold text-gray-500 tracking-wider uppercase block mb-2">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    name="telefone"
                    value={form.telefone}
                    onChange={handleChange}
                    placeholder="+258 8XX XXX XXX"
                    className="w-full border border-gray-200 bg-white px-4 py-3 font-body text-gray-900 text-sm focus:outline-none focus:border-sky-red transition-colors"
                  />
                </div>

                <div>
                  <label className="font-sans text-xs font-semibold text-gray-500 tracking-wider uppercase block mb-2">
                    Mensagem *
                  </label>
                  <textarea
                    name="mensagem"
                    required
                    rows={4}
                    value={form.mensagem}
                    onChange={handleChange}
                    placeholder="Descreva o que precisa..."
                    className="w-full border border-gray-200 bg-white px-4 py-3 font-body text-gray-900 text-sm focus:outline-none focus:border-sky-red transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-sky-red text-white font-sans font-semibold text-sm py-4 tracking-wider uppercase hover:bg-red-700 transition-colors flex items-center justify-center gap-3 group"
                >
                  Enviar Mensagem
                  <svg
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
