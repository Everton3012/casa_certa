---
name: casacerta-security-auth
description: Padrões de segurança no frontend Casa Certa: gestão segura de JWT/refresh, guarda visual de RBAC, prevenção contra XSS e tratamento de 401/403.
---

# Casa Certa — Segurança e Autenticação no Frontend

Use esta skill ao trabalhar com login, sessões, rotas protegidas, RBAC empresarial e exibição de dados vindos da API.

## 1. Autorização Sempre Validada no Backend

- O frontend oculta ou separa blocos de UI por papel (`Cliente`, `Profissional Autônomo`, `Empresa`, `PLATFORM_ADMIN`) para melhorar a UX, mas **nunca** deve assumir que esconder um botão é garantia de segurança.
- Sempre trate `403 Forbidden` da API exibindo feedback claro sem quebrar a página.

## 2. Ciclo de Vida de Tokens

- `accessToken` e `refreshToken` são gerenciados exclusivamente por `src/lib/api/client.ts`.
- Em `401`, o refresh ocorre em **single-flight** (uma única chamada simultânea) para respeitar a rotação de `refreshToken` do backend.
- No logout (`POST /auth/logout`), os tokens locais são sempre removidos no bloco `finally`, mesmo se a requisição falhar.

## 3. Proteção Contra XSS e Injeções

- Nunca use `dangerouslySetInnerHTML` com conteúdo vindo da API ou digitado por usuários (permitido apenas para o script estático anti-flash de tema no `layout.tsx`).
- Valide/restrinja URLs externas de imagem e configure domínios permitidos em `next.config.ts`.
- Nunca exponha tokens, senhas ou segredos em logs de console ou URLs.
