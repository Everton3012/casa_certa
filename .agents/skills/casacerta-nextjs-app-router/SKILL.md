---
name: casacerta-nextjs-app-router
description: Boas práticas de Next.js 16 (Turbopack, App Router), React 19, Server vs Client Components, Suspense para useSearchParams e otimização de imagens e metadata.
---

# Casa Certa — Next.js 16 App Router

Use esta skill ao criar rotas, layouts, componentes ou configurar o build Next.js 16 deste repositório.

## 1. Server vs Client Components

- Mantenha páginas e componentes estáticos como **Server Components** sempre que possível (`src/app/page.tsx`, `Hero`, `Footer`, `Container`).
- Adicione `"use client"` apenas quando precisar de hooks (`useState`, `useEffect`, `useContext`, `useRouter`, `useSearchParams`) ou interatividade do navegador.

## 2. `useSearchParams()` e Prerenderização Estática

- No Next.js 16, qualquer componente Client que usa `useSearchParams()` deve ser envolvido em `<Suspense fallback={...}>` na página para permitir geração estática sem erro de build.

## 3. Metadata e SEO

- `metadataBase` deve estar configurado em `src/app/layout.tsx` usando `process.env.NEXT_PUBLIC_URL || "http://localhost:3000"`.
- Defina títulos concisos por rota e mantenha `lang="pt-BR"`.

## 4. Imagens e Configuração

- Configure domínios externos em `next.config.ts` (`images.remotePatterns`).
- Sempre forneça `alt` descritivo e `sizes` adequado em `<Image fill />`.

## 5. Verificação de Build

- Antes de concluir mudanças estruturais, rode sempre:
  ```bash
  npm run typecheck
  npm run build
  ```
