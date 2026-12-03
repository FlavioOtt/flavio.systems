# flavio.systems

Portfólio do Flavio Ott em React + Vite.

## Rodar

```bash
cp .env.example .env.local   # coloque seu e-mail de contato em VITE_CONTACT_EMAIL
npm install
npm run dev                  # http://localhost:5173
```

## Publicar com Docker

No servidor, dentro da pasta do projeto:

```bash
cp .env.example .env          # preencha VITE_CONTACT_EMAIL (e SITE_PORT, se quiser)
```

**Opção A: o servidor já tem um proxy** (Nginx, Traefik, Nginx Proxy Manager, Cloudflare Tunnel).
Suba só o site e aponte o proxy para `http://localhost:8080`:

```bash
docker compose up -d --build
```

**Opção B: servidor limpo, sem proxy.** Com o DNS de `flavio.systems` e `www` apontando para o
IP do servidor e as portas 80 e 443 livres, o Caddy emite o certificado HTTPS sozinho:

```bash
docker compose --profile https up -d --build
```

Para atualizar depois de mudar o código: `docker compose up -d --build` (com `--profile https` na opção B).
O e-mail é embutido no build, então mudar o `.env` também exige `--build`.

## Onde mexer

- `src/data/site.js`: telefone, WhatsApp, LinkedIn, cidade e menu.
- `src/components/*.jsx`: uma seção por arquivo (Hero, Services, Products, OrderSystem, About, Contact).
- `src/components/BrokenWall.jsx`: o buraco na parede. Use em qualquer seção:
  `import src from './MinhaSecao.jsx?raw'` e `<BrokenWall source={src} file="MinhaSecao.jsx" seed={3} />`.
  O `seed` muda o formato da rachadura.
- `src/styles.css`: cores no topo (`--purple`, `--bg` etc.).
