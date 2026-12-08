# Grupo SJ — Plataforma

Link-in-bio oficial do Grupo SJ (somosgruposj.com.br) com painel administrativo.

## O que tem aqui

| Tela | Endereço | Arquivo principal |
| --- | --- | --- |
| Página de links, chatbot e captação de leads | `/` | `src/App.tsx` |
| Painel (métricas, leads, links, Central de Anúncios, prompts, usuários) | `/dashboard` ou `/admin` | `src/components/DashboardPortal.tsx` |
| Calculadora de impressão 3D | `/calculadora-3d` | `src/components/calculator3d/` |

## Estrutura

```
src/
  config/site.ts        e-mail do dono e domínio do site (fonte única)
  lib/router.ts         rotas, endereços aceitos e SEO de cada tela
  lib/seo.ts            aplica título, descrição e robots da tela atual
  lib/firebase.ts       projeto Firebase principal (link-bio-181ea)
  lib/centralFirebase.ts  projeto da Central de Anúncios (central-de-anuncios-b62ca)
  services/             acesso a dados (links, leads, cliques, produtos, prompts)
  components/           telas e componentes
functions/              Cloud Functions (aviso de novo lead, exportação CSV)
firestore.rules         regras do projeto principal (publicadas com firebase deploy)
firestore.central.rules / storage.central.rules
                        regras da Central (coladas manualmente no console)
```

## Comandos

Requer Node 22 e pnpm 10 (`.mise.toml` fixa as versões).

```bash
pnpm install      # instala dependências
pnpm dev          # servidor local
pnpm check        # tipos + testes + build (o mesmo que o GitHub roda)
pnpm test:watch   # testes em modo contínuo
```

Cloud Functions:

```bash
npm --prefix functions install && npm --prefix functions run build
firebase deploy --only firestore:rules,functions
```

## Trocar o e-mail do dono

O e-mail aparece em 5 lugares, porque regras e Functions não importam código do site:
`src/config/site.ts`, `functions/src/config.ts`, `firestore.rules`,
`firestore.central.rules` e `storage.central.rules`.

## Publicação

- **Site:** a Vercel publica a branch `main` e cria uma pré-visualização para cada pull request.
- **Verificação:** cada pull request roda tipos, testes e build (`.github/workflows/ci.yml`).
