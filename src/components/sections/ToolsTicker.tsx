import { motion } from 'framer-motion'

// Importando SVGs reais como texto (conteúdo do arquivo)
import PhpSvg from '../../assets/icons/php.svg?raw'
import LaravelSvg from '../../assets/icons/laravel.svg?raw'
import NodeJsSvg from '../../assets/icons/nodejs.svg?raw'
import PostgresSvg from '../../assets/icons/postgres.svg?raw'
import MySqlSvg from '../../assets/icons/mysql.svg?raw'
import TypeScriptSvg from '../../assets/icons/typescript.svg?raw'
import ReactSvg from '../../assets/icons/react.svg?raw'
import ReactNativeSvg from '../../assets/icons/reactnative.svg?raw'
import TailwindSvg from '../../assets/icons/tailwind.svg?raw'
import GitSvg from '../../assets/icons/git.svg?raw'
import DockerSvg from '../../assets/icons/docker.svg?raw'
import TddSvg from '../../assets/icons/tdd.svg?raw'
import OpencodeSvg from '../../assets/icons/opencode.svg?raw'
import HuggingFaceSvg from '../../assets/icons/huggingface.svg?raw'
import PlaywrightSvg from '../../assets/icons/playwright.svg?raw'

interface Tool {
  name: string
  color: string
  /** Ídice oficial da ferramenta. Ausente = chip só com texto. */
  svg?: string
}

const tools: Tool[] = [
  { name: 'PHP', color: '#777BB3', svg: PhpSvg },
  { name: 'Laravel', color: '#FF2D20', svg: LaravelSvg },
  { name: 'Node.js', color: '#339933', svg: NodeJsSvg },
  { name: 'PostgreSQL', color: '#336791', svg: PostgresSvg },
  { name: 'MySQL', color: '#00758F', svg: MySqlSvg },
  { name: 'TypeScript', color: '#3178C6', svg: TypeScriptSvg },
  { name: 'React', color: '#61DAFB', svg: ReactSvg },
  { name: 'React Native', color: '#61DAFB', svg: ReactNativeSvg },
  { name: 'Tailwind CSS', color: '#06B6D4', svg: TailwindSvg },
  { name: 'Git', color: '#F05032', svg: GitSvg },
  { name: 'Docker', color: '#0DB9ED', svg: DockerSvg },
  { name: 'TDD', color: '#FF6B6B', svg: TddSvg },
  // A OpenSpec só publica wordmark (640x80): a 20px ele vira um borrão
  // ilegível e parecia o ícone de outra ferramenta. O chip fica só com texto.
  { name: 'OpenSpec', color: '#4A90E2' },
  { name: 'Opencode', color: '#8B5CF6', svg: OpencodeSvg },
  { name: 'HuggingFace', color: '#FFD21E', svg: HuggingFaceSvg },
  { name: 'Playwright', color: '#201B2D', svg: PlaywrightSvg },
]

function ToolSvg({ svgContent, label }: { svgContent: string; label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      style={{
        width: '20px',
        height: '20px',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <span
        dangerouslySetInnerHTML={{
          __html: svgContent,
        }}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          overflow: 'visible',
        }}
      />
    </div>
  )
}

export function ToolsTicker() {
  return (
    <section id="tools" className="py-20 bg-zinc-950 border-y border-zinc-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-8">
          <span className="w-8 h-8 rounded-lg bg-blue-600/20 flex items-center justify-center">
            <span className="text-blue-400 text-xs">⚙</span>
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-text">Ferramentas</h2>
        </div>
        <p className="text-textSecondary text-sm mb-12 max-w-md">
          Tecnologias e ferramentas que utilizo no dia a dia como desenvolvedor.
        </p>

        {/* Linha 1 - rola para a esquerda */}
        <div className="relative group line-1">
          <div className="overflow-hidden">
            <div className="ticker-container flex gap-6 md:gap-8 pb-4">
              {tools.map((tool) => (
                <motion.div
                  key={tool.name}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-800 bg-zinc-900/50 text-zinc-300 text-xs font-medium whitespace-nowrap transition-all duration-200 group-hover:border-blue-500/30 group-hover:text-blue-400"
                >
                  {tool.svg && <ToolSvg svgContent={tool.svg} label={tool.name} />}
                  <span>{tool.name}</span>
                </motion.div>
              ))}
              {tools.map((tool) => (
                <motion.div
                  key={tool.name + '-2'}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-800 bg-zinc-900/50 text-zinc-300 text-xs font-medium whitespace-nowrap transition-all duration-200 group-hover:border-blue-500/30 group-hover:text-blue-400"
                >
                  {tool.svg && <ToolSvg svgContent={tool.svg} label={tool.name} />}
                  <span>{tool.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Linha 2 - rola para a direita (direção oposta) */}
        <div className="relative group line-2 mt-8">
          <div className="overflow-hidden">
            <div className="ticker-container-reverse flex gap-6 md:gap-8 pb-4">
              {tools.map((tool) => (
                <motion.div
                  key={tool.name + '-r1'}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-800 bg-zinc-900/50 text-zinc-300 text-xs font-medium whitespace-nowrap transition-all duration-200 group-hover:border-blue-500/30 group-hover:text-blue-400"
                >
                  {tool.svg && <ToolSvg svgContent={tool.svg} label={tool.name} />}
                  <span>{tool.name}</span>
                </motion.div>
              ))}
              {tools.map((tool) => (
                <motion.div
                  key={tool.name + '-r2'}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-800 bg-zinc-900/50 text-zinc-300 text-xs font-medium whitespace-nowrap transition-all duration-200 group-hover:border-blue-500/30 group-hover:text-blue-400"
                >
                  {tool.svg && <ToolSvg svgContent={tool.svg} label={tool.name} />}
                  <span>{tool.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <style>{`
          /* Linha 1 - roda para a esquerda */
          .ticker-container {
            display: flex;
            gap: 1.5rem;
            padding-bottom: 1rem;
            width: max-content;
            animation: ticker-left 25s linear infinite;
          }
          @keyframes ticker-left {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .line-1.group:hover .ticker-container {
            animation-play-state: paused;
          }

          /* Linha 2 - roda para a direita (direção oposta) */
          .ticker-container-reverse {
            display: flex;
            gap: 1.5rem;
            padding-bottom: 1rem;
            width: max-content;
            animation: ticker-right 20s linear infinite;
          }
          @keyframes ticker-right {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); }
          }
          .line-2.group:hover .ticker-container-reverse {
            animation-play-state: paused;
          }

          /* Forçar SVGs injetados a ocupar 100% do contêiner */
          .ticker-container svg,
          .ticker-container-reverse svg {
            width: 100% !important;
            height: 100% !important;
            display: block !important;
          }
        `}</style>
      </div>
    </section>
  )
}
