---
name: casacerta-frontend-ux
description: Padrões de UX em português, tradução de enums/status, prevenção de UUIDs crus, feedback de erro, loading e empty states para o frontend Casa Certa.
---

# Casa Certa — Padrões de UX (Frontend)

Use esta skill sempre que criar ou alterar páginas, componentes ou formulários no frontend Next.js do **Casa Certa**.

## 1. Idioma e Tradução de Enums / Status

**Nunca exiba enums ou códigos internos em inglês** para o usuário final. Utilize sempre os helpers centralizados em `src/lib/labels.ts`.

### Solicitações de Serviço (`ServiceRequestStatus`)
- `OPEN` → `"Aberta"`
- `RECEIVING_PROPOSALS` → `"Recebendo propostas"`
- `CONTRACTED` → `"Contratada"`
- `CANCELLED` → `"Cancelada"`

### Propostas (`ProposalStatus`)
- `PENDING` → `"Pendente"`
- `ACCEPTED` → `"Aceita"`
- `REJECTED` → `"Recusada"`
- `AUTO_REJECTED` → `"Encerrada"`
- `WITHDRAWN` → `"Retirada"`

### Contratos (`ContractStatus`)
- `ACTIVE` / `PENDING` → `"Ativo"`
- `IN_PROGRESS` → `"Em andamento"`
- `COMPLETED` → `"Concluído"`
- `CANCELLED` → `"Cancelado"`

### Atribuições e Vínculos
- `ACTIVE` → `"Ativo"`
- `INACTIVE` → `"Inativo"`
- `TERMINATED` → `"Encerrado"`
- `REPLACED` → `"Substituído"`
- `REMOVED` → `"Removido"`

### Tipo de Prestador (`ProviderType`) e Cargos (`RoleCode`)
- `INDIVIDUAL` → `"Profissional autônomo"`
- `COMPANY` → `"Empresa"`
- `OWNER` → `"Proprietário"`
- `ADMIN` → `"Administrador"`
- `SUPERVISOR` → `"Supervisor"`
- `EMPLOYEE` → `"Funcionário"`

## 2. Proibição de UUIDs Crus na Interface

- **Nunca** exiba IDs/UUIDs técnicos em títulos, textos, fallbacks ou `<option>` de formulários.
- Sempre exiba nomes humanos vindos da API (`providerName`, `customerName`, `employeeName`, `tradeName`, `legalName`, `serviceRequestTitle`, `categoryName`, `specialtyName`).
- Em campos de seleção de funcionário (`membershipId`), utilize `<select>` preenchido com `GET /companies/{companyId}/memberships`, exibindo `Nome — Cargo`.

## 3. Feedback de Erros (`ApiError`)

- Sempre trate erros com `instanceof ApiClientError`.
- Exiba `error.message` em um alerta visível (`ui.alertError`).
- Quando `error.fieldErrors` existir, exiba cada mensagem logo abaixo do campo correspondente (`ui.fieldError`).

## 4. Estados de Loading e Empty State

- Toda tela que carrega dados assíncronos deve mostrar um estado de carregamento claro em português (ex.: `"Carregando solicitações..."`).
- Listas vazias devem apresentar um **empty state** amigável explicando a ausência de dados e oferecendo um **CTA** claro (ex.: `"Publicar solicitação"`, `"Limpar filtros"`, `"Ver solicitações abertas"`).
- Formate valores monetários em `pt-BR` (`R$ 1.250,00`) e datas legíveis quando exibidas.
