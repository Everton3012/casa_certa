---
name: casacerta-state-forms
description: Padrões de gerenciamento de formulários, validação client + server, formatação de CNPJ/telefone/UF/moeda e sincronização de filtros no Casa Certa.
---

# Casa Certa — Estado, Formulários e Validação

Use esta skill ao criar ou evoluir formulários de cadastro, solicitação, proposta, empresa, convite ou filtros de busca.

## 1. Contrato de Validação em Duas Camadas

1. **Validação nativa/HTML5 + normalização leve** no cliente:
   - `state` (UF): sempre limitar a 2 caracteres e converter com `.toUpperCase()`.
   - Valores monetários (`amount`): `type="number"`, `step="0.01"`, `min="0.01"`.
   - Notas (`rating`): inteiro entre `1` e `5`.
   - Slugs de categoria: normalizar removendo acentos e caracteres especiais.
2. **Validação autoritativa do backend (`ApiError`)**:
   - Exibir `err.message` no topo do formulário e mapear `err.fieldErrors[campo]` abaixo de cada input.

## 2. Proteção Contra Duplo Envio

- Mantenha estado `submitting` em todo `onSubmit`, desabilitando o botão e indicando progresso (`"Enviando..."`, `"Salvando..."`).
- Limpe erros anteriores no início de cada tentativa de envio.

## 3. Filtros e Estado na URL

- Sempre ofereça ação `"Limpar filtros"` quando qualquer filtro estiver ativo.
- Suporte query params úteis para deep-linking (ex.: `/solicitacoes?tab=new`, `/contratos?selected=<contractId>`) sempre envolvendo `useSearchParams()` em `<Suspense>`.
