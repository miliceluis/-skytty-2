'use client'

import { useState } from 'react'

type Tab = 'mro' | 'tech'

const mroItems: string[] = [
    'Fornecimento de peças, consumíveis e materiais industriais',
    'Gestão de inventário e procurement estratégico',
    'Soluções de manutenção preventiva e corretiva',
    'Consultoria técnica e inspecções',
    'Ferramentas industriais, EPIs e equipamentos especializados',
    'Gestão de fornecedores e logística integrada',
]

const mroFornece: string[] = [
    'Bombas elétricas e hidráulicas',
    'Flow meters e peças para bombas',
    'Motores elétricos e material motor',
    'Material eléctrico de média e alta tensão',
    'Equipamento de soldadura industrial',
    'Discos de corte, brocas, rolamentos, válvulas',
    'Ferramentas, parafusos, porcas, anilhas',
    'Materiais e equipamentos de via',
    'Material de escritório e equipamento diverso',
]

const techItems: string[] = [
    'Implementação de sistemas de gestão (ERP, CMMS, inventário)',
    'Desenvolvimento de software e aplicações customizadas',
    'Monitorização remota e automação de processos',
    'Infraestruturas tecnológicas (redes, servidores, hardware)',
    'Segurança digital e soluções de backup',
    'Auditoria e otimização de processos com suporte tecnológico',
]

const techTags: string[] = ['ERP & CMMS', 'Automação', 'Cibersegurança', 'Infraestrutura IT']

function ServiceIcon({ type }: { type: Tab }): React.ReactElement {
    if (type === 'mro') {
        return (
            <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
                <rect x="5" y="15" width="30" height="20" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
                <path d="M12 15V10a8 8 0 0116 0v5" stroke="currentColor" strokeWidth="2" />
                <circle cx="20" cy="25" r="3" fill="currentColor" />
            </svg>
        )
    }
    return (
        <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
            <rect x="5" y="5" width="30" height="22" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
            <path d="M12 35h16M20 27v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M12 14h16M12 19h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
    )
}

const fadeInStyle: React.CSSProperties = {
    animation: 'tabFadeIn 0.3s ease forwards',
}

export default function Servicos(): React.ReactElement {
    const [active, setActive] = useState<Tab>('mro')

    return (
        <>
            <style>{`
        @keyframes tabFadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

            <section id="servicos" className="py-28 bg-gray-50 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-0.5 bg-sky-red" />
                        <span className="font-sans text-sky-red text-sm font-semibold tracking-[0.3em] uppercase">
              O Que Fazemos
            </span>
                    </div>
                    <h2 className="font-display text-sky-dark text-5xl md:text-6xl leading-none mb-12">
                        OS NOSSOS<br />
                        <span className="text-sky-red">SERVIÇOS</span>
                    </h2>

                    <div className="flex gap-0 mb-12 w-fit border border-gray-200 overflow-hidden">
                        {(['mro', 'tech'] as Tab[]).map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActive(tab)}
                                className={`font-sans font-semibold text-sm px-8 py-4 tracking-wider uppercase transition-all duration-300 flex items-center gap-3 ${
                                    active === tab
                                        ? 'bg-sky-red text-white'
                                        : 'bg-white text-gray-500 hover:text-sky-dark'
                                }`}
                            >
                                <ServiceIcon type={tab} />
                                {tab === 'mro' ? 'MRO' : 'Tecnologia'}
                            </button>
                        ))}
                    </div>

                    {/* key={active} no wrapper garante unmount/remount a cada troca de tab */}
                    <div key={active} style={fadeInStyle}>
                        {active === 'mro' ? (
                            <div className="grid lg:grid-cols-2 gap-12">
                                <div>
                                    <div className="font-display text-sky-dark text-3xl tracking-wider mb-6">
                                        MANUTENÇÃO, REPARAÇÃO<br />E OPERAÇÕES
                                    </div>
                                    <div className="space-y-3">
                                        {mroItems.map((item) => (
                                            <div key={item} className="flex items-start gap-3 py-3 border-b border-gray-100">
                                                <div className="mt-1 w-5 h-5 rounded-full bg-sky-red flex items-center justify-center flex-shrink-0">
                                                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                </div>
                                                <span className="font-body text-gray-700">{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-sky-dark p-8">
                                    <div className="font-display text-sky-red text-2xl tracking-widest mb-6">
                                        FORNECEMOS AINDA
                                    </div>
                                    <div className="grid grid-cols-1 gap-3">
                                        {mroFornece.map((item) => (
                                            <div key={item} className="flex items-start gap-3">
                                                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sky-red flex-shrink-0" />
                                                <span className="font-body text-gray-300 text-sm">{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="grid lg:grid-cols-2 gap-12">
                                <div>
                                    <div className="font-display text-sky-dark text-3xl tracking-wider mb-6">
                                        SOLUÇÕES<br />TECNOLÓGICAS
                                    </div>
                                    <div className="space-y-4">
                                        {techItems.map((item, i) => (
                                            <div
                                                key={item}
                                                className="flex items-start gap-4 p-4 bg-white border border-gray-100 hover:border-sky-red transition-colors"
                                            >
                                                <div className="w-8 h-8 bg-sky-red flex items-center justify-center flex-shrink-0 text-white font-display text-lg">
                                                    {i + 1}
                                                </div>
                                                <span className="font-body text-gray-700 leading-relaxed">{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="relative">
                                    <div className="bg-sky-red p-10 h-full flex flex-col justify-between">
                                        <div>
                                            <div className="font-display text-white text-4xl leading-none mb-6">
                                                INOVAÇÃO<br />TECNOLÓGICA
                                            </div>
                                            <p className="font-body text-red-100 leading-relaxed text-lg">
                                                Transformamos desafios operacionais em oportunidades através de tecnologias de
                                                ponta e metodologias ágeis.
                                            </p>
                                        </div>
                                        <div className="mt-10 space-y-4">
                                            {techTags.map((tag) => (
                                                <div key={tag} className="flex items-center gap-3">
                                                    <div className="w-2 h-2 bg-white rounded-full" />
                                                    <span className="font-sans font-semibold text-white text-sm tracking-wider uppercase">
                            {tag}
                          </span>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="absolute bottom-6 right-6 opacity-20 pointer-events-none">
                                            <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                                                <circle cx="60" cy="60" r="55" stroke="white" strokeWidth="2" />
                                                <circle cx="60" cy="60" r="35" stroke="white" strokeWidth="2" />
                                                <circle cx="60" cy="60" r="15" fill="white" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </>
    )
}