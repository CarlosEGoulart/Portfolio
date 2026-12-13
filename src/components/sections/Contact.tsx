import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { SectionTitle } from '../../components/ui/SectionTitle'
import { Mail, MapPin, FileText, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { Button } from '../../components/ui/Button'

interface ContactForm {
  name: string
  email: string
  subject: string
  message: string
  website: string
}

const emptyForm: ContactForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
}

type Status = 'idle' | 'sending' | 'success' | 'error'

export function Contact() {
  const [form, setForm] = useState<ContactForm>(emptyForm)
  const [status, setStatus] = useState<Status>('idle')
  const [feedback, setFeedback] = useState('')

  function updateField(field: keyof ContactForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setStatus('sending')
    setFeedback('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
      })

      const payload = await response.json().catch(() => null)

      if (!response.ok) {
        const fields = payload?.errors
          ? Object.values(payload.errors).flat().join(' ')
          : null
        throw new Error(
          fields ??
            (response.status >= 500
              ? 'Não foi possível enviar a mensagem agora. Tente novamente mais tarde ou fale comigo por e-mail.'
              : 'Não foi possível enviar a mensagem. Tente novamente.'),
        )
      }

      setStatus('success')
      setFeedback(payload?.message ?? 'Mensagem enviada. Obrigado!')
      setForm(emptyForm)
    } catch (error) {
      setStatus('error')
      setFeedback(
        error instanceof Error
          ? error.message
          : 'Não foi possível enviar a mensagem. Tente novamente.',
      )
    }
  }

  const inputClass =
    'w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-text focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-60'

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

            <div className="flex flex-wrap gap-4 pt-4">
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
              <a
                href="/CV_Carlos_Eduardo_Goulart.pdf"
                download="CV_Carlos_Eduardo_Goulart.pdf"
                className="flex items-center gap-2 px-5 py-3 rounded-lg border border-zinc-700 bg-zinc-950/50 text-zinc-300 hover:text-blue-400 hover:border-blue-500/50 transition-colors text-sm font-medium"
              >
                <FileText className="w-4 h-4" />
                Baixar currículo (PDF)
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

            <form className="space-y-5" onSubmit={handleSubmit} noValidate>
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-text mb-1">
                  Nome
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  minLength={2}
                  maxLength={100}
                  value={form.name}
                  onChange={(event) => updateField('name', event.target.value)}
                  className={inputClass}
                  placeholder="Seu nome"
                  disabled={status === 'sending'}
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-text mb-1">
                  E-mail
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  maxLength={255}
                  value={form.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  className={inputClass}
                  placeholder="seu@email.com"
                  disabled={status === 'sending'}
                />
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-text mb-1">
                  Assunto
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  maxLength={150}
                  value={form.subject}
                  onChange={(event) => updateField('subject', event.target.value)}
                  className={inputClass}
                  placeholder="Assunto da mensagem"
                  disabled={status === 'sending'}
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-text mb-1">
                  Mensagem
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  maxLength={3000}
                  value={form.message}
                  onChange={(event) => updateField('message', event.target.value)}
                  className={inputClass}
                  placeholder="Escreva sua mensagem aqui..."
                  disabled={status === 'sending'}
                ></textarea>
              </div>

              {/* Campo isca: invisível para humanos, preenchido por bots. */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(event) => updateField('website', event.target.value)}
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  'Enviar Mensagem'
                )}
              </Button>

              {status === 'success' && feedback && (
                <p
                  role="status"
                  className="flex items-start gap-2 text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-3"
                >
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                  {feedback}
                </p>
              )}

              {status === 'error' && feedback && (
                <p
                  role="alert"
                  className="flex items-start gap-2 text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg p-3"
                >
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  {feedback}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
