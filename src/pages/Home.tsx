import { Hero } from '../components/sections/Hero'
import { About } from '../components/sections/About'
import { Skills } from '../components/sections/Skills'
import { Projects } from '../components/sections/Projects'
import { Contact } from '../components/sections/Contact'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'

export function Home() {
  return (
    <div className="bg-zinc-950 text-text min-h-screen selection:bg-blue-600/30 selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  )
}
