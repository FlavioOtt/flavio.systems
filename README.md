# flavio.systems

Portfólio do Flavio Ott em React + Vite.

## Rodar

```bash
cp .env.example .env.local   # coloque seu e-mail de contato em VITE_CONTACT_EMAIL
npm install
npm run dev                  # http://localhost:5173
```

## Publicar no Dokploy

1. Crie um serviço **Compose** apontando para este repositório (arquivo `docker-compose.yml`).
2. Aba **Environment**: `VITE_CONTACT_EMAIL=seu-email`.
3. Aba **Domains**: adicione `flavio.systems`, serviço `site`, porta **80**, path `/`,
   HTTPS ligado com certificado Let's Encrypt. Repita para `www.flavio.systems` se quiser.
4. Clique em **Deploy** de novo. No Compose, o domínio só passa a valer depois de um novo deploy.

O DNS de `flavio.systems` precisa apontar (registro A) para o IP do servidor do Dokploy.

## Onde mexer

- `src/data/site.js`: telefone, WhatsApp, LinkedIn, cidade e menu.
- `src/components/*.jsx`: uma seção por arquivo (Hero, Services, Products, OrderSystem, About, Contact).
- `src/components/BrokenWall.jsx`: o buraco na parede. Use em qualquer seção:
  `import src from './MinhaSecao.jsx?raw'` e `<BrokenWall source={src} file="MinhaSecao.jsx" seed={3} />`.
  O `seed` muda o formato da rachadura.
- `src/styles.css`: cores no topo (`--purple`, `--bg` etc.).
