'use client'

interface Cliente {
  name: string
  color: string
}

const clientes: Cliente[] = [
  { name: 'Vodacom', color: '#E60000' },
  { name: 'EDM', color: '#FF6B00' },
  { name: 'HCB', color: '#007AC3' },
  { name: 'Access Bank', color: '#E8000E' },
  { name: 'Kenmare Resources', color: '#1D3557' },
  { name: 'DP World', color: '#00A651' },
  { name: 'CEAR', color: '#2E8B57' },
  { name: 'CDM', color: '#C41230' },
  { name: 'CLN', color: '#F5A623' },
  { name: 'Nacala Logistics', color: '#F5A623' },
  { name: 'CTRG', color: '#005BAA' },
  { name: 'Saipem', color: '#003DA5' },
  { name: 'DN', color: '#00A651' },
  { name: 'FUNAE', color: '#F5A623' },
  { name: 'Aeroportos de Moçambique', color: '#1D3557' },
]

function ClientBadge({ name, color }: Cliente): React.ReactElement {
  return (
    <div className="flex-shrink-0 mx-6 flex items-center justify-center h-16 px-6 border border-gray-100 bg-white min-w-[160px] hover:border-sky-red transition-colors group cursor-default">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
        <span className="font-sans font-semibold text-gray-500 group-hover:text-sky-dark text-sm tracking-wider transition-colors whitespace-nowrap">
          {name}
        </span>
      </div>
    </div>
  )
}

export default function Clientes(): React.ReactElement {
  const doubled: Cliente[] = [...clientes, ...clientes]

  return (
    <section id="clientes" className="py-28 bg-sky-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-0.5 bg-sky-red" />
          <span className="font-sans text-sky-red text-sm font-semibold tracking-[0.3em] uppercase">
            Parceiros de Confiança
          </span>
        </div>
        <div className="flex flex-col lg:flex-row lg:items-end gap-8">
          <h2 className="font-display text-white text-5xl md:text-6xl leading-none">
            OS NOSSOS<br />
            <span className="text-sky-red">CLIENTES</span>
          </h2>
          <p className="font-body text-gray-400 text-lg leading-relaxed max-w-lg lg:mb-2">
            Trabalhamos com líderes de mercado em Moçambique e na região, das telecomunicações à
            energia, logística e indústria.
          </p>
        </div>
      </div>

      {/* Marquee */}
      <div className="ticker-wrapper py-4 border-y border-white border-opacity-10">
        <div className="ticker-content flex">
          {doubled.map((c, i) => (
            <ClientBadge key={`${c.name}-${i}`} name={c.name} color={c.color} />
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 mt-16">
        <div className="grid grid-cols-3 md:grid-cols-5 gap-px bg-white bg-opacity-10">
          {clientes.map((c) => (
            <div
              key={c.name}
              className="bg-sky-dark hover:bg-gray-900 transition-colors p-6 flex flex-col items-center justify-center gap-2 group"
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: `${c.color}22`,
                  border: `1.5px solid ${c.color}55`,
                }}
              >
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: c.color }} />
              </div>
              <span className="font-body text-gray-400 group-hover:text-white text-xs text-center tracking-wide transition-colors">
                {c.name}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-16 border-l-4 border-sky-red pl-8 max-w-2xl">
          <p className="font-body text-gray-300 text-xl italic leading-relaxed">
            &quot;A nossa carteira de clientes é um reflexo da confiança e qualidade dos serviços
            que entregamos.&quot;
          </p>
          <div className="mt-4 font-sans text-sky-red text-sm font-semibold tracking-wider uppercase">
            — Skytty Lda
          </div>
        </div>
      </div>
    </section>
  )
}
