export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  stack: string[]
  language: string
  repository: string
  homepage?: string
  featured: boolean
  stars: number
  forks: number
  updatedAt: string
  caseStudy?: boolean
}

export const projects: Project[] = [
  {
    id: 'goski-laravel',
    title: 'GOSKI-Laravel',
    description:
      'Backend da plataforma GOSKI — galeria e gerenciamento de colecionáveis digitais construído com Laravel e PHP.',
    longDescription:
      'API RESTful robusta para gerenciamento de colecionáveis, autenticação de usuários, upload de mídia e integração com frontend mobile. Desenvolvido com foco em performance, segurança e escalabilidade.',
    stack: ['PHP', 'Laravel', 'MySQL', 'REST API', 'Docker'],
    language: 'PHP',
    repository: 'https://github.com/GOSKI-Gallery/GOSKI-Laravel',
    homepage: undefined,
    featured: true,
    stars: 1,
    forks: 0,
    updatedAt: '2026-10-23',
    caseStudy: true,
  },
  {
    id: 'goski-mobile',
    title: 'GOSKI-Mobile',
    description:
      'Aplicativo mobile da plataforma GOSKI, desenvolvido com TypeScript e React Native/Expo.',
    longDescription:
      'App mobile para navegação e gerenciamento de colecionáveis digitais. Interface responsiva, autenticação, sincronização com a API Laravel e experiência fluida em iOS e Android.',
    stack: ['TypeScript', 'React Native', 'Expo', 'Axios', 'AsyncStorage'],
    language: 'TypeScript',
    repository: 'https://github.com/GOSKI-Gallery/GOSKI-Mobile',
    homepage: undefined,
    featured: true,
    stars: 1,
    forks: 0,
    updatedAt: '2026-10-24',
    caseStudy: true,
  },
  {
    id: 'macro-to-pr',
    title: 'macro-to-pr',
    description:
      'Plataforma de orquestração assistida por IA para transformar demandas de desenvolvimento em tarefas revisáveis e Pull Requests.',
    longDescription:
      'Sistema que utiliza IA para converter requisitos de desenvolvimento em tarefas estruturadas, com fluxo de revisão independente e governança humana. Foco em automação de processos de engenharia de software.',
    stack: ['TypeScript', 'Node.js', 'OpenAI API', 'GitHub API', 'TDD'],
    language: 'TypeScript',
    repository: 'https://github.com/CarlosEGoulart/macro-to-pr',
    homepage: undefined,
    featured: true,
    stars: 0,
    forks: 0,
    updatedAt: '2026-11-18',
    caseStudy: true,
  },
  {
    id: 'goulart-sdd',
    title: 'goulart-sdd',
    description:
      'Workflow de desenvolvimento orientado por especificações (Spec-Driven Development) com TDD, reviews independentes e governança human-in-the-loop.',
    longDescription:
      'Metodologia e ferramentas para SDD baseada em OpenSpec, incluindo TDD, revisões independentes e governança com participação humana. Demonstrando maturidade em práticas de engenharia de software.',
    stack: ['OpenSpec', 'TDD', 'Git', 'Code Review', 'Governança'],
    language: 'Documentação',
    repository: 'https://github.com/CarlosEGoulart/goulart-sdd',
    homepage: undefined,
    featured: true,
    stars: 0,
    forks: 0,
    updatedAt: '2026-09-18',
    caseStudy: true,
  },
  {
    id: 'aiclip',
    title: 'AiClip',
    description: 'Projeto recente desenvolvido em PHP.',
    longDescription:
      'Projeto de automação e integração desenvolvido em PHP, focado em soluções práticas para problemas do dia a dia.',
    stack: ['PHP', 'HTML', 'CSS', 'JavaScript'],
    language: 'PHP',
    repository: 'https://github.com/CarlosEGoulart/AiClip',
    homepage: undefined,
    featured: true,
    stars: 0,
    forks: 0,
    updatedAt: '2026-11-24',
    caseStudy: false,
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
export const secondaryProjects = projects.filter((p) => !p.featured)
