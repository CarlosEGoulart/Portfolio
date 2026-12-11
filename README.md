# Description
  Esse projeto se trata de um portfolio pessoal, desenvolvido com a intenção de uso profissional
  e também para fins de estudo. Sinta-se a vontade para clonar o repositorio e alterar as informações, 
  podendo assim utilizar o portfolio para qualquer propósito.

## Tecnologies
  As tecnologias utilizadas para desenvolver o projeto são:

  * React: Uma biblioteca JavaScript para criar interfaces de usuário.
  * TypeScript: Um superconjunto de JavaScript que adiciona tipagem estática.
  * Vite: Um build tool que visa fornecer uma experiência de desenvolvimento mais rápida e enxuta para projetos web modernos.
  * Tailwind: Um framework CSS que nos permite criar layouts únicos e responsivos.
  * Laravel: Framework PHP que cuida da API, do painel administrativo e das sessions.
  * PHP-FPM: Servidor de FastCGI que roda o Laravel em um container (sem Nginx no container).
  * Docker & Docker Compose: Isola o backend em um único serviço e reproduz o ambiente de produção.
  * GitHub Actions: CI (testes e build) e CD (deploy na VPS) automatizados.

## Setup
  ### Clone
   ```bash
  git clone https://github.com/CarlosEGoulart/Portfolio
  ```
  ### Frontend
  ```bash
  npm install
  npm run dev
  ```
  ### Backend
  ```bash
  cd backend
  composer install
  cp .env.example .env
  php artisan key:generate
  php artisan migrate
  php artisan serve
  ```

## Producao
  O Portfolio roda em `carlosgoulart.stream` (SPA + API/admin em Laravel),
  com o GOSKI em `goski.carlosgoulart.stream` — stacks independentes na mesma
  VPS. O runbook de deploy, os secrets, os gates e os procedures de
  recuperação estão em [docs/DEPLOY.md](docs/DEPLOY.md).

## Contato
  * Email: goulart193@gmail.com
  * LinkedIn: https://www.linkedin.com/in/carlosegoulart
