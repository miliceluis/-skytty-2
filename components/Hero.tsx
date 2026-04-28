'use client'

import { useEffect, useRef } from 'react'
import Image from "next/image";

interface Stat {
  num: string
  label: string
}

const stats: Stat[] = [
  { num: '15+', label: 'Clientes Corporativos' },
  { num: '2', label: 'Áreas de Actuação' },
  { num: '100%', label: 'Foco em Resultados' },
]

export default function Hero(): React.ReactElement {
  const titleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = titleRef.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(40px)'
    const timer = setTimeout(() => {
      el.style.transition = 'opacity 1s ease, transform 1s ease'
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
    }, 300)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ backgroundImage: "url('/bghero.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(rgba(232,0,14,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(232,0,14,0.4) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Red diagonal block */}
      <div
        className="absolute right-0 top-0 w-[45%] h-full bg-sky-red hidden lg:block"
        style={{ clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0% 100%)' }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'repeating-linear-gradient(-45deg, transparent, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 11px)',
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border-2 border-white opacity-20 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-white opacity-30 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30">
          <div  >


              <Image src="/Vector.png" alt="Skytty Logo" width={100} height={40} className="object-contain" />


          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16">
        <div ref={titleRef} className="max-w-2xl">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="w-8 h-0.5 bg-sky-red" />
            <span className="font-sans text-sky-red text-sm font-semibold tracking-[0.3em] uppercase">
              Empresa Moçambicana
            </span>
          </div>

          <h1 className="font-display text-white leading-none mb-6">
            <span className="block text-6xl md:text-8xl lg:text-9xl">MRO &</span>
            <span className="block text-6xl md:text-8xl lg:text-9xl text-sky-red">TECNOLOGIA</span>
            <span className="block text-6xl md:text-8xl lg:text-9xl">EM MZ</span>
          </h1>

          <p className="font-body text-white text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
            Soluções integradas de Manutenção, Reparação, Operações e Tecnologia para corporações
            que buscam maior eficiência e modernização.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#servicos"
              className="group bg-sky-red text-white font-sans font-semibold text-sm px-8 py-4 tracking-wider uppercase hover:bg-red-700 transition-all duration-300 flex items-center gap-3"
            >
              Os Nossos Serviços
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#sobre"
              className="border border-white text-white font-sans font-semibold text-sm px-8 py-4 tracking-wider uppercase hover:bg-white hover:text-sky-dark transition-all duration-300"
            >
              Sobre Nós
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-lg border-t border-white border-opacity-20 pt-10">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-display text-sky-red text-4xl">{s.num}</div>
              <div className="font-body text-white text-xs uppercase tracking-wider mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white opacity-50">
        <span className="font-body text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-0.5 h-10 bg-white animate-pulse" />
      </div>
    </section>
  )
}
