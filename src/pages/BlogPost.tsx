import { useState, useEffect, type ComponentPropsWithoutRef } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import { highlightLanguages, highlightSubset } from '../lib/highlight'
import { Link } from '../components/ui/Link'
import { Card } from '../components/ui/Card'
import { SectionTitle } from '../components/ui/SectionTitle'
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

/** Abre links externos em nova aba com atributos seguros */
function ExternalLink({ href, children, ...props }: ComponentPropsWithoutRef<'a'>) {
  const isExternal = href?.startsWith('http')
  if (!isExternal) {
    return <a href={href} {...props}>{children}</a>
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  )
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
        <div className="max-w-3xl mx-auto px-6 py-24 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin h-12 w-12 border-4 border-blue-600/30 border-t-blue-600 rounded-full mx-auto mb-4" />
            <p className="text-zinc-400">Carregando artigo...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="bg-zinc-950 min-h-screen flex flex-col">
        <div className="max-w-3xl mx-auto px-6 py-24 text-center">
          <SectionTitle title="Artigo não encontrado" subtitle={error || 'Este post não existe ou não está publicado.'} />
          <Link to="/blog" className="text-blue-400 hover:text-blue-300">
            Voltar ao blog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-zinc-950 min-h-screen flex flex-col">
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
            <article className="prose prose-invert prose-zinc max-w-none prose-headings:text-text prose-p:text-textSecondary prose-a:text-blue-400 prose-a:hover:text-blue-300 prose-strong:text-text prose-code:text-blue-300 prose-code:before:content-none prose-code:after:content-none prose-pre:bg-zinc-900 prose-pre:border prose-pre:border-zinc-800 prose-table:border-zinc-800 prose-th:text-text prose-td:text-textSecondary prose-hr:border-zinc-800 prose-li:text-textSecondary">
              <Markdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[
                  [rehypeHighlight, { languages: highlightLanguages, subset: highlightSubset }],
                ]}
                components={{ a: ExternalLink }}
              >
                {post.content}
              </Markdown>
            </article>
          </Card>

          <div className="mt-12 flex items-center justify-between">
            <Link to="/blog" className="text-blue-400 hover:text-blue-300 text-sm font-medium flex items-center gap-2">
              ← Voltar ao blog
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
