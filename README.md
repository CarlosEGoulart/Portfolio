# Portfolio — Carlos Goulart

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Laravel](https://img.shields.io/badge/Laravel-13-FF2D20?logo=laravel&logoColor=white)](https://laravel.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

Portfólio pessoal de **Carlos Eduardo Goulart Oliveira** — Desenvolvedor Júnior · Backend e Full Stack.
Estagiário de Sistemas e Aplicações de TI na **Millpar** e estudante do 5º período de
Tecnologia em Sistemas para Internet na **UTFPR Guarapuava**.

- 🌐 Site: [carlosgoulart.stream](https://carlosgoulart.stream)
- 💼 LinkedIn: [carlosegoulart](https://www.linkedin.com/in/carlosegoulart)
- 🐙 GitHub: [CarlosEGoulart](https://github.com/CarlosEGoulart)
- 📄 [Currículo (PDF)](public/CV_Carlos_Eduardo_Goulart.pdf)

---

## O que tem aqui

Um site de uma página com vitrine de projetos, cases de estudo, blog e formulário de
contato que entrega e-mail de verdade — mais um painel administrativo para publicar posts.

| Seção | Descrição |
| --- | --- |
| Hero | Posicionamento (júnior, backend e full stack), links sociais e atalho para os projetos |
| Sobre | Perfil, formação, interests e nível de inglês |
| Ferramentas | Ticker com as stacks usadas no dia a dia |
| Projetos em Destaque | Cards com stack, repositórios e demo de cada projeto |
| Case de estudo | Página dedicada por projeto, com o contexto e a arquitetura |
| Blog | Artigos publicados via API, com renderização de Markdown e highlight de código |
| Contato | Formulário que envia e-mail para a caixa do dono + link para o currículo em PDF |

Projetos em destaque hoje: **GOSKI** (rede social em produção, web em Laravel + mobile em
React Native, moderação e recomendação via Google Cloud Vision), `macro-to-pr` e `goulart-sdd`.

## Stack

| Camada | Tecnologias |
| --- | --- |
| Frontend | React 19, TypeScript, Vite 7, Tailwind CSS 4, Framer Motion, React Router 7, React Markdown |
| Backend | Laravel 13, PHP 8.3+, Blade, Eloquent, SQLite |
| Infra | Docker, Docker Compose, PHP-FPM, Nginx, GitHub Actions |

## Arquitetura

O repositório tem duas partes que conversam no mesmo domínio:

```
carlosgoulart.stream
├── /                 SPA em React (servido estático pelo Nginx a partir de dist/)
├── /api/posts        API do Laravel — lista e detail dos posts do blog
├── /api/contact      Formulário de contato — valida e envia o e-mail
├── /admin/*          Painel administrativo (login + CRUD de posts)
└── /up               Health check
```

- O SPA é buildado no CI e servido como arquivos estáticos.
- A API e o admin são atendidos pelo PHP-FPM dentro do container Docker `app`.
- O banco é SQLite, com migrations do Laravel.
- O deploy é automatizado: push em `main` → CI (Pint + testes + build) → CD na VPS.

## Estrutura

```
.
├── src/                     # SPA (React + TypeScript)
│   ├── components/          # ui/ (primitivas) e sections/ (seções da home)
│   ├── constants/           # projetos e links de navegação
│   ├── pages/               # Home, Blog, BlogPost, Project, NotFound
│   ├── assets/icons/        # ícones das ferramentas
│   └── lib/                 # utilitários
├── backend/                 # API + painel (Laravel)
│   ├── app/                 # controllers, requests, Mail, models
│   ├── resources/views/     # blades do admin e do e-mail
│   ├── routes/              # api.php e web.php
│   ├── tests/               # testes Pest/PHPUnit (feature)
│   └── config/              # configuração (inclui portfolio.php)
├── deploy/                  # scripts de provisionamento e vhost do Nginx
├── docker/                  # Dockerfile do app
├── public/                  # assets estáticos servidos pelo Vite (ex.: currículo em PDF)
└── .github/workflows/       # CI, CD, bootstrap e diagnóstico
```

## Rodando localmente

### 1. Frontend

```bash
npm install
npm run dev
```

A SPA sobe em `http://localhost:5173` e faz proxy de `/api` para o backend
(ajustável em `VITE_API_TARGET`).

### 2. Backend

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
touch database/database.sqlite
php artisan migrate
php artisan serve --port=8082
```

O painel fica em `http://localhost:8082/admin/login`
(as credenciais vêm de `ADMIN_EMAIL` e `ADMIN_PASSWORD` no `.env`).

## Variáveis de ambiente

### Frontend — `.env` na raiz

| Variável | Padrão | Para quê |
| --- | --- | --- |
| `VITE_API_TARGET` | `http://127.0.0.1:8082` | Endereço do backend usado pelo proxy do Vite em desenvolvimento |

### Backend — `backend/.env`

| Variável | Para quê |
| --- | --- |
| `APP_KEY` | Gerado por `php artisan key:generate` (obrigatório) |
| `APP_URL` | URL pública da aplicação |
| `DB_*` | Conexão do banco (SQLite por padrão) |
| `SESSION_DRIVER`, `CACHE_STORE`, `QUEUE_CONNECTION` | `database` por padrão |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Credenciais do painel administrativo |
| `FRONTEND_URL` | Origem liberada no CORS da API |
| `MAIL_*` | Envio de e-mail do formulário de contato (ver abaixo) |

### E-mail do formulário de contato

Em desenvolvimento o mailer é `log`: a mensagem é gravada em
`backend/storage/logs/laravel.log` e você confere o conteúdo sem precisar de servidor SMTP.

```dotenv
MAIL_MAILER=log
MAIL_FROM_ADDRESS="goulart193@gmail.com"
MAIL_FROM_NAME="Carlos Goulart"
MAIL_TO_ADDRESS="goulart193@gmail.com"
```

Para envio real em produção, troque o mailer e preencha as credenciais do provedor:

```dotenv
MAIL_MAILER=smtp
MAIL_SCHEME=tls
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME="goulart193@gmail.com"
MAIL_PASSWORD="senha-de-app-de-16-digitos"
MAIL_FROM_ADDRESS="goulart193@gmail.com"
MAIL_FROM_NAME="Carlos Goulart"
MAIL_TO_ADDRESS="goulart193@gmail.com"
```

No Gmail, a senha de app fica em **Conta do Google → Segurança → Verificação em duas etapas →
Senhas de app**. Em qualquer outro provedor, são os mesmos campos com o host e a porta
correspondentes (Brevo, Resend e Postmark também funcionam).

O mailer `failover` (SMTP com queda para `log`) é uma boa opção intermediária: se o SMTP
estiver fora do ar, o formulário continua respondendo e a mensagem fica no log em vez de sumir.

## API

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/api/posts` | Posts publicados (com capa, slug e data) |
| `GET` | `/api/posts/{slug}` | Post completo por slug |
| `POST` | `/api/contact` | Envia a mensagem do formulário por e-mail |
| `GET` | `/up` | Health check |

`POST /api/contact` aceita `name`, `email`, `subject` (opcional) e `message`, valida o payload,
limita o volume por IP (`throttle:5,1`) e ignora envios de bots (campo isca `website`).

## Qualidade

```bash
# Frontend
npm run lint
npm run build

# Backend
cd backend
vendor/bin/pint
php artisan test
```

## Licença

Código sob MIT. Os textos, o design e as imagens são de autoria própria.
