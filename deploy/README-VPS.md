# Guia de Deploy na VPS

## Pré-requisitos na VPS

- Acesso root/sudo
- Domínio `carlosgoulart.stream` apontando para o IP da VPS
- Nginx instalado
- PHP 8.2+ + Composer
- Node.js 20+ + npm
- MySQL 8.0+
- Certbot (Let's Encrypt)

## 1. Preparar o servidor

```bash
# Atualizar sistema
sudo apt update && sudo apt upgrade -y

# Instalar Nginx
sudo apt install nginx -y

# Instalar PHP 8.2 e extensões
sudo apt install php8.2 php8.2-fpm php8.2-mysql php8.2-xml php8.2-mbstring php8.2-curl php8.2-zip php8.2-gd php8.2-sqlite3 -y

# Instalar Composer
curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer

# Instalar Node.js 20+
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install nodejs -y

# Instalar MySQL
sudo apt install mysql-server -y

# Instalar Certbot
sudo apt install certbot python3-certbot-nginx -y
```

## 2. Criar banco de dados

```bash
sudo mysql -u root
```

```sql
CREATE DATABASE portfolio_blog CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'portfolio'@'localhost' IDENTIFIED BY 'SUA_SENHA_FORTE';
GRANT ALL PRIVILEGES ON portfolio_blog.* TO 'portfolio'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

## 3. Clonar o repositório

```bash
sudo mkdir -p /var/www/carlosgoulart.stream
sudo chown $USER:$USER /var/www/carlosgoulart.stream
cd /var/www/carlosgoulart.stream
git clone https://github.com/CarlosEGoulart/Portfolio.git .
git checkout main
```

## 4. Configurar variáveis de ambiente

### Backend (.env)
```bash
cd backend
cp .env.example .env
```

Edite `backend/.env` com:
- `APP_URL=https://carlosgoulart.stream`
- `DB_DATABASE=portfolio_blog`
- `DB_USERNAME=portfolio`
- `DB_PASSWORD=SUA_SENHA_FORTE`
- `ADMIN_EMAIL=seu-email@carlosgoulart.stream`
- `ADMIN_PASSWORD=SUA_SENHA_ADMIN`
- `FRONTEND_URL=https://carlosgoulart.stream`

### Frontend (variáveis de build)
Crie um arquivo `.env` na raiz se precisar de variáveis de build do Vite.

## 5. Configurar Nginx

```bash
sudo cp deploy/nginx.conf /etc/nginx/sites-available/carlosgoulart.stream
sudo ln -s /etc/nginx/sites-available/carlosgoulart.stream /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx
```

## 6. SSL com Let's Encrypt

```bash
sudo certbot --nginx -d carlosgoulart.stream -d www.carlosgoulart.stream
```

## 7. Primeiro deploy

```bash
chmod +x deploy/deploy.sh
./deploy.sh
```

## 8. Criar o primeiro post no blog

1. Acesse `https://carlosgoulart.stream/admin/login`
2. Faça login com as credenciais definidas em `ADMIN_EMAIL` e `ADMIN_PASSWORD`
3. Crie seu primeiro post
4. O post estará disponível em `https://carlosgoulart.stream/blog`

## Estrutura de pastas na VPS

```
/var/www/carlosgoulart.stream/
├── frontend/dist/          # Build do React (servido pelo Nginx)
├── backend/                # Laravel API
│   ├── public/             # Entry point da API
│   ├── storage/            # Uploads, logs, cache
│   └── .env                # Variáveis de ambiente
├── deploy/                 # Scripts de deploy
└── node_modules/           # Dependências do frontend
```

## URLs

| Caminho | Serviço |
|---------|---------|
| `/` | Frontend React (Portfolio) |
| `/blog` | Lista de posts (React + API Laravel) |
| `/blog/:slug` | Detalhe do post (React + API Laravel) |
| `/api/posts` | API REST (Laravel) |
| `/admin` | Painel administrativo (Laravel) |
| `/admin/login` | Login do admin |
