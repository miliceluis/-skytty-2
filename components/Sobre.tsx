'use client'

import { useEffect, useRef, RefObject } from 'react'

function useReveal(): RefObject<HTMLDivElement | null> {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) entry.target.classList.add('visible')
      },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return ref
}

interface WorkCard {
  title: string
  desc: string
}

const workCards: WorkCard[] = [
  { title: 'Colaborativa', desc: 'Abordagem personalizada com cada cliente' },
  { title: 'Ágil', desc: 'Metodologias flexíveis e adaptativas' },
  { title: 'Excelência', desc: 'Foco permanente na qualidade' },
]

const valueChips: string[] = ['Inovação', 'Comprometimento', 'Sustentabilidade', 'Excelência']

export default function Sobre(): React.ReactElement {
  const ref1 = useReveal()
  const ref2 = useReveal()
  const ref3 = useReveal()

  return (
    <section id="sobre" className="py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-0.5 bg-sky-red" />
          <span className="font-sans text-sky-red text-sm font-semibold tracking-[0.3em] uppercase">
            Sobre a Empresa
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div ref={ref1} className="reveal">
            <h2 className="font-display text-sky-dark text-5xl md:text-6xl leading-none mb-8">
              QUEM<br />
              <span className="text-sky-red">SOMOS</span>
            </h2>
            <p className="font-body text-gray-600 text-lg leading-relaxed mb-6">
              A <strong className="text-sky-dark">Skytty</strong> é uma empresa moçambicana
              especializada em soluções integradas de MRO (Manutenção, Reparação e Operações) e
              Tecnologia, focada em apoiar corporações a alcançar maior eficiência, fiabilidade
              operacional e modernização dos seus processos.
            </p>
            <p className="font-body text-gray-600 text-lg leading-relaxed mb-10">
              Temos o orgulho de trabalhar com empresas de diferentes segmentos e portes, atendendo
              desde pequenas startups até grandes corporações. A nossa carteira de clientes é um
              reflexo da confiança e qualidade dos serviços que entregamos.
            </p>
            <div className="flex flex-wrap gap-3">
              {valueChips.map((v) => (
                <span
                  key={v}
                  className="border border-sky-red text-sky-red font-sans text-xs font-semibold tracking-wider uppercase px-4 py-2"
                >
                  {v}
                </span>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="space-y-6">
            <div ref={ref2} className="reveal" style={{ transitionDelay: '0.1s' }}>
              <div className="border-l-4 border-sky-red pl-6 py-2">
                <div className="font-display text-sky-red text-2xl tracking-widest mb-3">VISÃO</div>
                <p className="font-body text-gray-600 leading-relaxed">
                  Ser a principal referência em soluções de MRO e Tecnologia em Moçambique e na
                  região, oferecendo serviços de alta qualidade, tecnologias de ponta e um
                  atendimento orientado para resultados.
                </p>
              </div>
            </div>

            <div
              ref={ref3}
              className="reveal bg-sky-dark p-8"
              style={{ transitionDelay: '0.2s' }}
            >
              <div className="font-display text-sky-red text-2xl tracking-widest mb-3">MISSÃO</div>
              <p className="font-body text-gray-300 leading-relaxed">
                Contribuir decisivamente para a modernização e eficiência das organizações ao
                fornecer soluções robustas, seguras e inovadoras — transformando desafios
                operacionais em oportunidades.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {workCards.map((item) => (
                <div key={item.title} className="bg-red-50 p-4 border-t-2 border-sky-red">
                  <div className="font-sans font-bold text-sky-dark text-sm mb-1">{item.title}</div>
                  <div className="font-body text-gray-500 text-xs leading-relaxed">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
