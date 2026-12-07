import { motion } from 'framer-motion'
import { SectionTitle } from '../../components/ui/SectionTitle'
import { Mail, MapPin } from 'lucide-react'
import { Button } from '../../components/ui/Button'

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <SectionTitle
              title="Entre em Contato"
              subtitle="Disponível para novas oportunidades e colaborações."
            />

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-blue-400 mt-0.5" />
                <div>
                  <p className="font-medium text-text">E-mail</p>
                  <a
                    href="mailto:goulart193@gmail.com"
                    className="text-textSecondary hover:text-blue-400 transition-colors"
                  >
                    goulart193@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-blue-400 mt-0.5" />
                <div>
                  <p className="font-medium text-text">Localização</p>
                  <p className="text-textSecondary">Guarapuava, PR · Brasil</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com/CarlosEGoulart"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-lg border border-zinc-700 bg-zinc-950/50 text-zinc-300 hover:text-blue-400 hover:border-blue-500/50 transition-colors text-sm font-medium"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/carlosegoulart"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-lg border border-zinc-700 bg-zinc-950/50 text-zinc-300 hover:text-blue-400 hover:border-blue-500/50 transition-colors text-sm font-medium"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <motion.div
            whileHover={{ y: -4 }}
            className="Card p-8"
          >
            <SectionTitle
              title="Envie uma Mensagem"
              subtitle="Preencha o formulário abaixo e entrarei em contato o mais breve possível."
            />

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-text mb-1">
                  Nome
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Seu nome"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-1">
                  E-mail
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="seu@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-1">
                  Assunto
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Assunto da mensagem"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-1">
                  Mensagem
                </label>
                <textarea
                  rows={5}
                  required
                  className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Escreva sua mensagem aqui..."
                ></textarea>
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full">
                Enviar Mensagem
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
