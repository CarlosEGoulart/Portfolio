import { Hero } from '../components/sections/Hero'
import { About } from '../components/sections/About'
import { ToolsTicker } from '../components/sections/ToolsTicker'
import { Projects } from '../components/sections/Projects'
import { Contact } from '../components/sections/Contact'
import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

export function Home() {
  const containerRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

  // Rola até a seção alvo quando o hash muda (ex: /#projects)
  useEffect(() => {
    if (!location.hash) return

    const anchor = decodeURIComponent(location.hash.slice(1))
    if (!anchor) return

    // Pequeno atraso para garantir que a seção esteja montada no DOM
    const timer = setTimeout(() => {
      const element = document.getElementById(anchor)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }, 50)

    return () => clearTimeout(timer)
  }, [location.hash])

  return (
    <div
      ref={containerRef}
      className="bg-zinc-950 text-text min-h-screen selection:bg-blue-600/30 selection:text-white"
    >
      <Hero />
      <About />
      <ToolsTicker />
      <Projects />
      <Contact />
    </div>
  )
}
