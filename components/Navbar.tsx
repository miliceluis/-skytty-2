'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

interface NavLink {
  label: string
  href: string
}

const links: NavLink[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Clientes', href: '#clientes' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar(): React.ReactElement {
  const [scrolled, setScrolled] = useState<boolean>(false)
  const [menuOpen, setMenuOpen] = useState<boolean>(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center">
          <Image src="/logov.png" alt="Skytty Logo" width={50} height={20} className="object-contain" />
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`nav-link font-sans font-semibold text-sm tracking-wider uppercase transition-colors ${
                scrolled
                  ? 'text-sky-dark hover:text-sky-red'
                  : 'text-white hover:text-red-300'
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contacto"
            className="ml-4 bg-sky-red text-white font-sans font-semibold text-sm px-5 py-2.5 tracking-wider uppercase hover:bg-red-700 transition-colors"
          >
            Fale Connosco
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          aria-label="Abrir menu"
          className={`md:hidden flex flex-col gap-1.5 ${
            scrolled ? 'text-sky-dark' : 'text-white'
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className={`block w-6 h-0.5 bg-current transition-all ${
              menuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-current transition-all ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-current transition-all ${
              menuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-4 font-sans font-semibold text-sm tracking-wider uppercase text-sky-dark hover:text-sky-red hover:bg-red-50 transition-colors border-b border-gray-100"
            >
              {l.label}
            </a>
          ))}
          <div className="p-4">
            <a
              href="#contacto"
              className="block text-center bg-sky-red text-white font-sans font-semibold text-sm px-5 py-3 tracking-wider uppercase"
            >
              Fale Connosco
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
