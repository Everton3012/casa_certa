---
name: casacerta-design-system
description: Identidade visual própria dark-first do Casa Certa (Obsidian Blueprint, Terracotta Copper e Blueprint Teal) com Tailwind CSS v4, tipografia tripla, superfícies e alternância de tema.
---

# Casa Certa — Design System & Identidade Visual Própria

A identidade do **Casa Certa** traduz **arquitetura contemporânea, ofício técnico e precisão contratual** — afastando-se tanto de marketplaces genéricos de freelancers (roxo/azul) quanto de classificados informais (azul/amarelo gritante) ou dashboards SaaS genéricos (verde neon).

## 1. Paleta Proprietária (Tokens em `src/app/globals.css`)

| Papel | Token | Hex | Uso |
|---|---|---|---|
| **Fundo Dark (Principal)** | `obsidian-950` | `#0B0D11` | Canvas principal da aplicação |
| **Card Dark** | `obsidian-900` | `#12151C` | Cards, painéis e formulários |
| **Superfície Elevada Dark** | `obsidian-850` | `#181C26` | Áreas internas, previews e hover states |
| **Borda Dark** | `obsidian-800` | `#232936` | Divisórias e contornos sutis |
| **Fundo Light (Alternativo)** | `stone-50` | `#F7F5F2` | Alabastro/calcário quente no tema claro |
| **Borda Light** | `stone-200` | `#E4DFD5` | Contornos quentes no tema claro |
| **Marca Primária (Cobre Terracota)** | `copper-600` / `copper-500` / `copper-400` | `#C25818` / `#D96B27` / `#F08A4B` | CTAs principais, marca, destaques de ação e calor residencial |
| **Acento Técnico (Blueprint Teal)** | `blueprint-600` / `blueprint-500` / `blueprint-400` | `#0F766E` / `#14B8A6` / `#2DD4BF` | Selos verificados, progresso de contrato, badges de empresa/técnico |

## 2. Tipografia

- **Display / Títulos (`font-display`)**: `Plus Jakarta Sans` — geométrica, firme e arquitetônica (`tracking-tight`).
- **Corpo (`font-sans`)**: `Inter` — alta legibilidade em textos longos e formulários.
- **Dados Técnicos (`font-mono`)**: `JetBrains Mono` — valores monetários (`R$ 1.250,00`), prazos, CNPJs e códigos de convite.

## 3. Regras de Aplicação

- **Dark-first obrigatório**: toda tela deve ser concebida primeiro sobre `bg-obsidian-950` e `bg-obsidian-900`, sempre oferecendo contraparte clara sobre `bg-stone-50` / `bg-white`.
- Utilize os primitivos centralizados em `src/components/ui/styles.ts` (`ui.card`, `ui.btnPrimary`, `ui.btnSecondary`, `ui.badge*`, `ui.input`, `ui.alert*`).
- Mantenha a marca geométrica SVG no Header (moldura de casa/esquadro em Cobre Terracota) e nunca volte a usar pontos genéricos ou paletas verdes padrão de template.
