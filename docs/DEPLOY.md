# Deploy e operação

Runbook da produção: como o Portfolio está publicado em `carlosgoulart.stream`,
como o CI/CD funciona e o que fazer quando algo quebra.

## Arquitetura

Duas stacks independentes na mesma VPS (`137.131.211.156`). O Portfolio **não
encosta** no GOSKI.

```
Internet ──Cloudflare──► Nginx do host (80/443)
                            ├── carlosgoulart.stream      → Portfolio
                            │     ├── /            dist/            (SPA, estático)
                            │     ├── /api /admin /up  → FastCGI ──► 127.0.0.1:9001
                            │     └── /storage      backend/storage/app/public
                            └── goski.carlosgoulart.stream → GOSKI (container próprio, :8000)

Docker (projeto "portfolio"): só o serviço `app` (php:8.4-fpm-alpine)
  └─ 127.0.0.1:9001  PHP-FPM
  └─ bind mounts: backend/.env, backend/storage, backend/database
```

O Nginx do host fala FastCGI direto com o PHP-FPM do container — não há um
container Nginx intermediário. A porta `8001` é **interna** (loopback) e
serve de porta de gate para o CI/CD.

| Caminho                    | Conteúdo                                   |
| -------------------------- | ------------------------------------------ |
| `/var/www/html/Portfolio`  | checkout do repo (dono: `carlos`)          |
| `.../backend/.env`         | configuração de produção (modo `600`)      |
| `.../backend/storage/`     | SQLite + uploads (bind mount do container)  |
| `.../dist/`                | build do SPA (gitignored, gerado na VPS)   |
| `.../data/backups/`        | últimos 10 backups do SQLite               |

O banco é **SQLite** em `backend/storage/database.sqlite`.

## Secrets e variables (GitHub)

| Tipo      | Nome            | Uso                                                   |
| --------- | --------------- | ----------------------------------------------------- |
| secret    | `VPS_HOST`      | IP/host da VPS                                        |
| secret    | `VPS_PORT`      | porta SSH                                             |
| secret    | `VPS_USER`      | usuário SSH (`carlos`)                                |
| secret    | `VPS_SSH_KEY`   | chave privada da CI (**sem passphrase**)              |
| secret    | `VPS_HOST_KEY`  | fingerprint **ECDSA** do host (ver armadilha abaixo)  |
| secret    | `ADMIN_EMAIL`   | e-mail do admin                                       |
| secret    | `ADMIN_PASSWORD`| senha do admin (mín. 8 chars)                         |
| variable  | `DEPLOY_PATH`   | `/var/www/html/Portfolio`                             |
| variable  | `DOMAIN`        | `carlosgoulart.stream`                                |
| variable  | `APP_PORT`      | `8001` (porta interna de gate)                        |

## Workflows

| Workflow   | Quando dispara                    | O que faz                                        |
| ---------- | --------------------------------- | ------------------------------------------------- |
| `ci.yml`   | push/PR em `main`                 | Pint + testes do backend; type-check + build do SPA |
| `deploy.yml` | CI verde no `main` ou manual     | `git pull`, build do SPA, backup do SQLite, recreate do container, gates |
| `bootstrap.yml` | manual                        | provisionamento inicial (idempotente)             |
| `diagnose.yml` | manual                         | diagnóstico **somente-leitura**                   |

`deploy.yml` usa `workflow_run`, então **nada é publicado sem o CI verde**.
`concurrency: deploy-production` serializa os deploys (um por vez).

Disparo manual:

```bash
gh workflow run diagnose.yml  --repo CarlosEGoulart/Portfolio
gh workflow run bootstrap.yml --repo CarlosEGoulart/Portfolio
gh workflow run deploy.yml    --repo CarlosEGoulart/Portfolio
```

## Como a CI executa na VPS

A chave `portfolio-ci` é uma **chave de comando forçado**: o `authorized_keys`
dela aponta para `/usr/local/bin/portfolio-deploy`. Isso significa que o corpo
do `script:` do `ssh-action` **não é executado como shell** — o `drone-ssh`
envia o script como *comando SSH* (`SSH_ORIGINAL_COMMAND`) e o forced command
despacha:

- `bootstrap` → `deploy/bootstrap.sh`
- `diagnose` → `deploy/diagnose.sh`
- qualquer outro conteúdo → `deploy/deploy.sh`

As linhas `export NOME='valor'` que viajam no comando são lidas por um parser
com **allowlist** e **sem `eval`**. O corpo do script é ignorado de propósito:
o token (`deploy`/`bootstrap`/`diagnose`) é só o despacho.

## Provisionamento da VPS (comandos que exigem `sudo`)

```bash
# diretório do projeto (o /var/www/html é do root)
sudo mkdir -p /var/www/html/Portfolio && sudo chown carlos:carlos /var/www/html/Portfolio

# forced command + auxiliar root do Nginx
sudo install -m 755 deploy/nginx/portfolio-nginx.sh /usr/local/bin/portfolio-nginx

# sudoers (validar ANTES de instalar)
cat > /tmp/sudoers-portfolio <<'EOF'
carlos ALL=(root) NOPASSWD: /usr/sbin/nginx, /usr/bin/systemctl reload nginx, /usr/bin/systemctl restart nginx, /usr/local/bin/portfolio-nginx
EOF
sudo visudo -cf /tmp/sudoers-portfolio && sudo install -m 440 /tmp/sudoers-portfolio /etc/sudoers.d/portfolio-nginx
```

O `portfolio-nginx` é o auxiliar root (NOPASSWD restrito) que faz as escritas
em `/etc/nginx`: backup do vhost do GOSKI, `sed` de `carlosgoulart.stream` →
`goski.carlosgoulart.stream`, instalação do vhost do Portfolio + symlink em
`sites-enabled`, `nginx -t`, reload e **rollback**.

## Rollback

Se os gates do `bootstrap` falharem, o vhost volta sozinho para o estado
anterior (GOSKI no apex) e o Portfolio sai do ar:

```bash
sudo -n /usr/local/bin/portfolio-nginx rollback
sudo -n nginx -t && sudo -n systemctl reload nginx
```

O backup do vhost do GOSKI fica em
`/etc/nginx/sites-available/carlosgoulart.stream.bak.<timestamp>`.

## Armadilhas já encontradas

Estas custaram tempo e voltaram a aparecer em toda instalação nova:

1. **Fingerprint do host: use a ECDSA.** O `drone-ssh`/`easyssh` (motor do
   `ssh-action`) negocia a host key **ECDSA** do sshd; o `ssh` CLI do runner
   escolheria a ed25519. Com a fingerprint errada o run falha com
   `ssh: host key fingerprint mismatch`. As três chaves do host:
   ```bash
   ssh-keyscan -t ed25519,rsa,ecdsa <host> | ssh-keygen -lf -
   ```
2. **`sites-enabled` é o que o nginx lê.** Instalar o conf em
   `sites-available` sem criar o symlink em `sites-enabled` deixa o vhost
   inativo — a porta `8001` nunca escuta e todos os gates falham.
3. **Não declare `ipv6only=on` no vhost do Portfolio.** O vhost do GOSKI
   (gerenciado pelo Certbot) já declara essa opção para o mesmo socket e o
   nginx aborta com `duplicate listen options for [::]:443` quando os dois
   vhosts ficam ativos.
4. **A chave da CI precisa estar sem passphrase.** Com passphrase, o cliente
   oferece a pública, o servidor aceita e a assinatura falha →
   `Permission denied (publickey)`.
5. **`/var/www/html` é do root.** O clone do repositório precisa de um
   diretório gravável pelo `carlos`.

## Operação

```bash
# logs do container
cd /var/www/html/Portfolio && docker compose logs -f app

# estado do container
docker compose ps

# rodar um comando no PHP
docker compose exec app php artisan about

# diagnóstico completo (do runner, via CI)
gh workflow run diagnose.yml --repo CarlosEGoulart/Portfolio
```

### Rotacionar a senha do admin

O admin autentica contra `ADMIN_EMAIL`/`ADMIN_PASSWORD` do `.env` (não é um
usuário na tabela `users`).

```bash
# 1) novo secret (sem imprimir)
openssl rand -base64 48 | tr -dc 'A-Za-z0-9' | head -c 28 | gh secret set ADMIN_PASSWORD --repo CarlosEGoulart/Portfolio
# 2) regerar o .env na VPS com a nova senha
gh workflow run bootstrap.yml --repo CarlosEGoulart/Portfolio
```

O `APP_KEY` é preservado entre execuções do bootstrap (as sessões do admin
continuam válidas).
