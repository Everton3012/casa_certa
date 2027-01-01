---
name: casacerta-performance-seo
description: Boas práticas de Core Web Vitals, otimização de fontes e imagens, redução de bundle client-side e SEO técnico no Next.js 16 para o Casa Certa.
---

# Casa Certa — Performance e SEO

Use esta skill ao otimizar páginas públicas, landing page, catálogo de prestadores e carregamento de recursos.

## 1. Fontes e Layout Shift (CLS)

- Carregue fontes Google exclusivamente via `next/font/google` com `display: "swap"` e CSS variables (`--font-jakarta`, `--font-inter`, `--font-jetbrains`).
- Toda imagem com `fill` deve estar dentro de um contêiner com `aspect-*` ou altura fixa para evitar layout shift (`CLS = 0`).

## 2. Bundle Client-Side e Waterfalls

- Mantenha a landing page (`/`), `Hero`, `Services` e `Footer` como **Server Components**.
- Em páginas client-side, dispare requisições independentes em paralelo com `Promise.all` (ex.: categorias + listagem, ou `users/me` + `providers/individual/me` + `companies/me/memberships`).
- Evite dependências pesadas redundantes (não reintroduza `react-icons`, `swiper`, `firebase` ou `sass`).

## 3. SEO Técnico

- Configure `metadataBase` em `src/app/layout.tsx` e forneça `title`, `description`, `openGraph` e `twitter` em português (`pt_BR`).
- Mantenha apenas **um `<h1>`** por página com hierarquia semântica correta (`h1 → h2 → h3`).
- Use `rel="noopener noreferrer"` em todo link externo (`target="_blank"`).
