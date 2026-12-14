import { motion } from 'framer-motion'
import { SectionTitle } from '../../components/ui/SectionTitle'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import carlosImg from '../../assets/carlos.png'

export function About() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 })

  return (
    <section id="about" className="py-24 bg-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <SectionTitle
              title="Sobre Mim"
              subtitle="Desenvolvedor apaixonado por criar soluções que resolvem problemas reais."
            />

            <div className="space-y-4">
              <p className="text-textSecondary leading-relaxed">
                Estudante de Sistemas para Internet na <strong> UTFPR</strong> e estagiário na
                <strong> Millpar</strong>, com grande interesse em desenvolvimento Backend.
                Meu inglês é intermediário-avançado (B2).
              </p>
              <p className="text-textSecondary leading-relaxed">
                Atualmente focado em construção de projetos utilizando <strong> Laravel</strong>,
                desenvolvimento mobile com <strong> React Native</strong>, banco de dados
                <strong> PostgreSQL</strong> e aprimorando resolução de problemas com
                <strong> TypeScript</strong>.
              </p>
              <p className="text-textSecondary leading-relaxed">
                Acredito em código limpo, documentação sólida e práticas de engenharia de
                software que fazem a diferença a longo prazo.
              </p>
            </div>

            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com/CarlosEGoulart"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-700 bg-zinc-950/50 text-zinc-300 hover:text-blue-400 hover:border-blue-500/50 transition-colors text-sm font-medium"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/carlosegoulart"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-700 bg-zinc-950/50 text-zinc-300 hover:text-blue-400 hover:border-blue-500/50 transition-colors text-sm font-medium"
              >
                LinkedIn
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-blue-600/20 rounded-full blur-3xl animate-pulse" />
              <div className="relative w-full h-full rounded-full border border-zinc-800 bg-gradient-to-br from-zinc-900 to-zinc-950 overflow-hidden shadow-2xl">
                <img
                  src={carlosImg}
                  alt="Carlos Goulart"
                  className="w-full h-full object-cover hover:grayscale transition-all duration-500"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
