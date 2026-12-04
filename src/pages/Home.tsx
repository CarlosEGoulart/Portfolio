import { Hero } from '../components/sections/Hero'
import { About } from '../components/sections/About'
import { ToolsTicker } from '../components/sections/ToolsTicker'
import { Projects } from '../components/sections/Projects'
import { Contact } from '../components/sections/Contact'
import { useEffect, useRef } from 'react'

export function Home() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scrollTo = sessionStorage.getItem('scrollTo')
    if (scrollTo) {
      sessionStorage.removeItem('scrollTo')
      const element = document.querySelector(`#${scrollTo}`)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [])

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
