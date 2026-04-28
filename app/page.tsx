import React from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Sobre from '@/components/Sobre'
import Servicos from '@/components/Servicos'
import Valores from '@/components/Valores'
import Clientes from '@/components/Clientes'
import Contacto from '@/components/Contacto'
import Footer from '@/components/Footer'

export default function Home(): React.ReactElement {
  return (
    <main>
      <Navbar />
      <Hero />
      <Sobre />
      <Servicos />
      <Valores />

      <Contacto />
      <Footer />
    </main>
  )
}
