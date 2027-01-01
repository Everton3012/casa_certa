---
name: casacerta-responsive-layouts
description: Padrões de layout responsivo mobile-first, grids bento, cards comparativos e navegação adaptativa para o Casa Certa (360px a 1440px+).
---

# Casa Certa — Layouts Responsivos

Use esta skill ao estruturar grades, cabeçalhos, cards de catálogo, comparadores de propostas e painéis administrativos.

## 1. Breakpoints e Contêineres

- Páginas internas utilizam `max-w-6xl` (`ui.page`) com `px-4 sm:px-6 lg:px-8` e `pt-24` para compensar o Header fixo de `h-16`.
- Landing page utiliza `max-w-7xl` via `Container` para respiração editorial.

## 2. Densidade e Comparação Visual

- **Cards de Proposta**: em desktop (`md:grid-cols-2`), posicione propostas lado a lado destacando valor em `font-mono`, prazo em dias, nome e tipo do prestador (`Empresa` vs `Profissional autônomo`).
- **Barras de Filtro**: colapse para 1 coluna no mobile e expanda para grid horizontal (`md:grid-cols-2 lg:grid-cols-5`) no desktop.
- **Barras de Progresso de Contrato**: mantenha etapas legíveis mesmo em telas estreitas (`min-w-[72px]`) sem causar scroll horizontal na página.

## 3. Navegação Mobile

- Header alterna para menu colapsável abaixo de `md` (`768px`), mantendo o botão de tema acessível fora do drawer para alternância imediata.
