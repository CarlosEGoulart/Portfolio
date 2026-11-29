import { Hero } from '../components/sections/Hero'
import { About } from '../components/sections/About'
import { ToolsTicker } from '../components/sections/ToolsTicker'
import { Projects } from '../components/sections/Projects'
import { Contact } from '../components/sections/Contact'

export function Home() {
  return (
    <div className="bg-zinc-950 text-text min-h-screen selection:bg-blue-600/30 selection:text-white">
      <Hero />
      <About />
      <ToolsTicker />
      <Projects />
      <Contact />
    </div>
  )
}
