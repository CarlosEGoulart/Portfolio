import { Hero } from '../components/sections/Hero'
import { About } from '../components/sections/About'
import { ToolsTicker } from '../components/sections/ToolsTicker'
import { Projects } from '../components/sections/Projects'
import { Contact } from '../components/sections/Contact'
import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

export function Home() {
  const location = useLocation()
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scrollTo = (location.state as { scrollTo?: string })?.scrollTo
    if (scrollTo) {
      const element = document.querySelector(`#${scrollTo}`)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [location])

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
