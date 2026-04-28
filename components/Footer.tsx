import React from 'react'
import Image from "next/image";
interface FooterLink {
  label: string
  href: string
}

const navLinks: FooterLink[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Clientes', href: '#clientes' },
  { label: 'Contacto', href: '#contacto' },
]

const services: string[] = [
  'MRO',
  'Soluções Tecnológicas',
  'Consultoria Técnica',
  'Gestão de Inventário',
  'Infraestrutura IT',
]

export default function Footer(): React.ReactElement {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-sky-dark border-t border-white border-opacity-10">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
                <Image src="/logov.png" alt="Skytty Logo" width={50} height={20} className="object-contain" />
              <span className="font-display text-white text-2xl tracking-widest">SKYTTY LDA</span>
            </div>
            <p className="font-body text-gray-400 text-sm leading-relaxed max-w-sm">
              Empresa moçambicana especializada em soluções integradas de MRO e Tecnologia. Parceiro
              estratégico das principais corporações em Moçambique.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div className="font-sans font-semibold text-white text-xs tracking-[0.3em] uppercase mb-4">
              Navegação
            </div>
            <div className="space-y-2">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="block font-body text-gray-400 hover:text-sky-red text-sm transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <div className="font-sans font-semibold text-white text-xs tracking-[0.3em] uppercase mb-4">
              Serviços
            </div>
            <div className="space-y-2">
              {services.map((s) => (
                <div key={s} className="font-body text-gray-400 text-sm">
                  {s}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white border-opacity-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-gray-500 text-xs">
            © {year} Skytty Lda. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-sky-red" />
            <span className="font-body text-gray-500 text-xs">Maputo, Moçambique</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
