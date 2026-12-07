import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Home } from './pages/Home'
import { Blog } from './pages/Blog'
import { Project } from './pages/Project'
import { NotFound } from './pages/NotFound'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'

// Code-split: o parser de Markdown e o highlight só são carregados ao abrir um artigo
const BlogPost = lazy(() =>
  import('./pages/BlogPost').then((m) => ({ default: m.BlogPost })),
)

function RouteFallback() {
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

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/projects/:id" element={<Project />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Footer />
    </BrowserRouter>
  )
}
