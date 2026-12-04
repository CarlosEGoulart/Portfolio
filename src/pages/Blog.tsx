import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from '../components/ui/Link'
import { SectionTitle } from '../components/ui/SectionTitle'
import { formatDate } from '../lib/utils'

interface Post {
  id: number
  title: string
  slug: string
  excerpt: string | null
  cover_image: string | null
  published_at: string
}

export function Blog() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function fetchPosts() {
      try {
        const res = await fetch('/api/posts')
        if (!res.ok) throw new Error('Erro ao carregar posts')
        const data = await res.json()
        if (!cancelled) {
          setPosts(data.data || [])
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

    fetchPosts()
    return () => { cancelled = true }
  }, [])

  if (loading) {
    return (
      <div className="bg-zinc-950 min-h-screen flex flex-col">
        <div className="max-w-3xl mx-auto px-6 py-24 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin h-12 w-12 border-4 border-blue-600/30 border-t-blue-600 rounded-full mx-auto mb-4" />
            <p className="text-zinc-400">Carregando posts...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-zinc-950 min-h-screen flex flex-col">
        <div className="max-w-3xl mx-auto px-6 py-24 text-center">
          <SectionTitle
            title="Blog indisponível"
            subtitle={
              error.includes('Failed to fetch')
                ? 'O backend do blog (Laravel) não está rodando localmente. Acesse o domínio em produção ou inicie o Laravel com `php artisan serve`.'
                : error
            }
          />
          <Link to="/" className="text-blue-400 hover:text-blue-300 mt-4 inline-block">
            Voltar ao início
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-zinc-950 min-h-screen flex flex-col">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="mb-12">
          <SectionTitle title="Blog" subtitle="Artigos, aprendizados e reflexões sobre desenvolvimento de software." />
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-textSecondary">Nenhum post publicado ainda.</p>
            <p className="text-textMuted text-sm mt-2">
              Volte em breve para conferir novos conteúdos.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <motion.div
                key={post.id}
                whileHover={{ y: -6 }}
                className="Card hover"
              >
                {post.cover_image && (
                  <img
                    src={post.cover_image}
                    alt={post.title}
                    className="w-full h-48 object-cover rounded-lg mb-4 border border-zinc-800"
                  />
                )}
                <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2">
                  <time>{formatDate(post.published_at)}</time>
                </div>
                <h3 className="text-xl font-bold text-text mb-2">{post.title}</h3>
                <p className="text-textSecondary text-sm line-clamp-3 mb-4">
                  {post.excerpt || 'Sem resumo disponível.'}
                </p>
                <Link
                  to={`/blog/${post.slug}`}
                  className="text-sm font-medium text-blue-400 hover:text-blue-300 flex items-center gap-1"
                >
                  Ler artigo <span>→</span>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
