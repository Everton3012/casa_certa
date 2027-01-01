---
name: casacerta-testing-qa
description: Checklist de QA e verificação ponta a ponta para o frontend Casa Certa cobrindo build, tipagem, tema dark/light, catálogo, autenticação e fluxos multi-perfil.
---

# Casa Certa — QA e Verificação

Use esta skill antes de entregar novas funcionalidades ou refatorações relevantes.

## 1. Validações Técnicas Obrigatórias

- `npm run typecheck` (`tsc --noEmit`) deve terminar com **0 erros**.
- `npm run build` (Next.js 16 Turbopack) deve gerar todas as rotas sem erros ou warnings de `metadataBase`/`Suspense`.
- Se dependências foram alteradas, confira `npm audit` (meta: 0 vulnerabilidades).

## 2. Checklist Funcional

- **Tema Dark-First**: primeiro carregamento abre em tema escuro sem flash branco; alternar para claro e recarregar mantém a preferência.
- **Catálogo (`/categories` e `/specialties`)**: quando a API retorna `[]`, a UI exibe mensagem informativa clara e link para `/admin` se `platformRole === "PLATFORM_ADMIN"`.
- **Autenticação**: cadastro, login, logout e refresh automático em `401`.
- **Cliente**: publica/edita/cancela solicitação própria, compara propostas com nome e tipo do prestador, aceita e redireciona para `/contratos?selected=<contractId>`.
- **Profissional Avulso**: cria perfil, vincula especialidades, envia proposta `INDIVIDUAL` e acompanha contratos em `/contracts/individual/mine`.
- **Empresa**: cria empresa, convida membro, altera cargos, define override `GRANT`/`REVOKE`, envia proposta com `tradeName` e atribui funcionários via `<select>` sem UUIDs crus.
- **Avaliação**: exibida em destaque apenas quando `status === "COMPLETED"` para o cliente.
