import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Link } from '../components/ui/Link'
import { Card } from '../components/ui/Card'
import { SectionTitle } from '../components/ui/SectionTitle'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { formatDate } from '../lib/utils'

interface Post {
  id: number
  title: string
  slug: string
  excerpt: string | null
  content: string
  cover_image: string | null
  published_at: string
}

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function fetchPost() {
      if (!slug) return
      try {
        const res = await fetch(`/api/posts/${slug}`)
        if (!res.ok) {
          if (res.status === 404) throw new Error('Post não encontrado')
          throw new Error('Erro ao carregar post')
        }
        const data = await res.json()
        if (!cancelled) {
          setPost(data.data || null)
          setError(null)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Erro desconhecido')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchPost()
    return () => { cancelled = true }
  }, [slug])

  if (loading) {
    return (
      <div className="bg-zinc-950 min-h-screen flex flex-col">
        <Navbar />
        <div className="max-w-3xl mx-auto px-6 py-24 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin h-12 w-12 border-4 border-blue-600/30 border-t-blue-600 rounded-full mx-auto mb-4" />
            <p className="text-zinc-400">Carregando artigo...</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="bg-zinc-950 min-h-screen flex flex-col">
        <Navbar />
        <div className="max-w-3xl mx-auto px-6 py-24 text-center">
          <SectionTitle title="Artigo não encontrado" subtitle={error || 'Este post não existe ou não está publicado.'} />
          <Link to="/blog" className="text-blue-400 hover:text-blue-300">
            Voltar ao blog
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="bg-zinc-950 min-h-screen flex flex-col">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {post.cover_image && (
            <img
              src={post.cover_image}
              alt={post.title}
              className="w-full h-64 object-cover rounded-xl mb-6 border border-zinc-800 shadow-lg"
            />
          )}
          <time className="inline-block px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900 text-xs text-zinc-400 mb-4">
            {formatDate(post.published_at)}
          </time>
          <h1 className="text-4xl md:text-5xl font-bold text-text mb-6 leading-tight">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="text-xl text-textSecondary mb-8 italic">{post.excerpt}</p>
          )}

          <Card>
            <div className="prose prose-invert prose-lg max-w-none text-textSecondary">
              {post.content.split('\n\n').map((paragraph, i) => (
                <p key={i} className="mb-4 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </Card>

          <div className="mt-12 flex items-center justify-between">
            <Link to="/blog" className="text-blue-400 hover:text-blue-300 text-sm font-medium flex items-center gap-2">
              ← Voltar ao blog
            </Link>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  )
}
