---
name: casacerta-accessibility-forms
description: Padrões de acessibilidade (a11y), contraste no tema escuro, navegação por teclado, labels semânticos e validação acessível de formulários no Casa Certa.
---

# Casa Certa — Acessibilidade e Formulários

Use esta skill ao construir ou revisar formulários, botões, modais, menus e componentes interativos.

## 1. Labels e Associação Semântica

- Todo `<input>`, `<select>` e `<textarea>` deve ter um `<label>` visível associado via `htmlFor`/`id` ou envolvendo claramente o campo.
- Botões apenas com ícone (ex.: alternância de tema, menu mobile) exigem `aria-label` descritivo em português.

## 2. Foco e Teclado

- Nunca remova `outline` sem fornecer `focus-visible:ring-2 focus-visible:ring-emerald-500`.
- Garanta ordem lógica de tabulação e contraste mínimo WCAG AA (principalmente em texto secundário no tema escuro: use no mínimo `text-zinc-400` sobre `bg-zinc-900`/`bg-zinc-950`).

## 3. Validação e Feedback de Erro

- Exiba erros globais da API com `ui.alertError` (`role="alert"` quando aplicável).
- Mapeie `ApiClientError.fieldErrors` diretamente abaixo de cada campo usando `ui.fieldError`.
- Desabilite o botão de envio durante requisições assíncronas (`disabled={submitting}`) e altere o texto para indicar progresso (ex.: `"Salvando..."`, `"Publicando..."`).
