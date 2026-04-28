'use client'

import React, { useEffect, useRef, RefObject, ReactNode } from 'react'

interface Valor {
  title: string
  desc: string
  icon: ReactNode
}

const valores: Valor[] = [
  {
    title: 'Inovação',
    desc: 'Busca contínua de tecnologias e soluções avançadas para superar as expectativas dos nossos clientes.',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="6" stroke="currentColor" strokeWidth="2" />
        <path d="M16 2v4M16 26v4M2 16h4M26 16h4M6.34 6.34l2.83 2.83M22.83 22.83l2.83 2.83M22.83 9.17l2.83-2.83M6.34 25.66l2.83-2.83" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Comprometimento',
    desc: 'Entregamos resultados de qualidade, cumprindo com os nossos compromissos e prazos.',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
        <path d="M4 8h6v6H4zM13 8h6v6h-6zM22 8h6v6h-6zM4 19h6v6H4zM13 19h6v6h-6zM22 19h6v6h-6z" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M7 11l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Sustentabilidade',
    desc: 'Priorizamos práticas que respeitem o meio ambiente e as comunidades onde operamos.',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
        <path d="M16 4C16 4 6 10 6 18a10 10 0 0020 0C26 10 16 4 16 4z" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M16 18V28M10 22l6-4 6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Excelência',
    desc: 'Mantemos um padrão de qualidade elevado em todos os serviços e soluções que entregamos.',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
        <path d="M16 3l3.09 6.26L26 10.27l-5 4.87 1.18 6.88L16 19l-6.18 3.12L11 15.14 6 10.27l6.91-1.01L16 3z" stroke="currentColor" strokeWidth="2" fill="none" strokeLinejoin="round" />
      </svg>
    ),
  },
]

export default function Valores(): React.ReactElement {
  const ref0 = useRef<HTMLDivElement>(null)
  const ref1 = useRef<HTMLDivElement>(null)
  const ref2 = useRef<HTMLDivElement>(null)
  const ref3 = useRef<HTMLDivElement>(null)
  const refs: RefObject<HTMLDivElement | null>[] = [ref0, ref1, ref2, ref3]

  useEffect(() => {
    const observers = refs.map((ref, i) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 120)
          }
        },
        { threshold: 0.2 }
      )
      if (ref.current) observer.observe(ref.current)
      return observer
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [])

  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-0.5 bg-sky-red" />
            <span className="font-sans text-sky-red text-sm font-semibold tracking-[0.3em] uppercase">Nossa Cultura</span>
            <div className="w-12 h-0.5 bg-sky-red" />
          </div>
          <h2 className="font-display text-sky-dark text-5xl md:text-6xl">
            VALORES <span className="text-sky-red">FUNDAMENTAIS</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0">
          {valores.map((v, i) => (
            <div
              key={v.title}
              ref={refs[i]}
              className={`reveal group p-8 border border-gray-100 cursor-default hover:bg-sky-red hover:border-sky-red transition-all duration-300 ${
                i % 2 === 0 ? 'bg-white' : 'bg-gray-50'
              }`}
            >
              <div className="text-sky-red group-hover:text-white transition-colors mb-6">{v.icon}</div>
              <h3 className="font-display text-sky-dark group-hover:text-white text-2xl tracking-wider mb-3 transition-colors">
                {v.title.toUpperCase()}
              </h3>
              <p className="font-body text-gray-500 group-hover:text-red-100 text-sm leading-relaxed transition-colors">
                {v.desc}
              </p>
              <div className="mt-6 w-8 h-0.5 bg-sky-red group-hover:bg-white transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
