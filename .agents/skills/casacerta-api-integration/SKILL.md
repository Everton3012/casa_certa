---
name: casacerta-api-integration
description: Padrões de integração com a API REST Casa Certa (/api/v1), renovação automática de JWT, tipagem OpenAPI e separação das visões Cliente, Profissional Avulso e Empresa.
---

# Casa Certa — Integração com a API

Use esta skill sempre que consumir endpoints da **Casa Certa API (`/api/v1`)**, adicionar tipos ou criar fluxos que envolvam permissões e múltiplas personas.

## 1. Camada de Rede Centralizada (`src/lib/api/`)

- **Nunca** faça `fetch` direto para a API dentro de páginas ou componentes React.
- Utilize exclusivamente os módulos exportados por `src/lib/api` (`authApi`, `usersApi`, `providersApi`, `companiesApi`, `catalogApi`, `serviceRequestsApi`, `proposalsApi`, `contractsApi`, `notificationsApi`).
- A URL base vem de `NEXT_PUBLIC_API_URL` (padrão `http://localhost:8080/api/v1`).

## 2. Autenticação JWT e Rotação de Refresh Token

- `src/lib/api/client.ts` injeta `Authorization: Bearer <accessToken>` automaticamente quando `auth !== false`.
- Em respostas `401 Unauthorized` (fora de `/auth/login`, `/auth/register`, `/auth/refresh`), o cliente executa **uma única chamada single-flight** a `POST /auth/refresh`, salva o novo par `{ accessToken, refreshToken }` e repete a requisição original.
- Se a renovação falhar, os tokens são limpos e os listeners (`onAuthCleared`) resetam o `AuthContext`.

## 3. Tipos Alinhados ao OpenAPI (`/v3/api-docs`)

- Mantenha todos os contratos HTTP em `src/types/api.ts`.
- Campos essenciais retornados pelo backend para evitar UUIDs na UI:
  - `ServiceRequestResponse`: `categoryName`, `specialtyName`, `proposalCount`.
  - `ProposalResponse`: `providerName`, `providerType`, `contractId` (retornado por `POST /proposals/{id}/accept`).
  - `CompanyMembershipResponse`: `tradeName`, `legalName`, `userFullName`, `roleCode`.
  - `ContractResponse`: `serviceRequestTitle`, `customerName`, `providerName`, `providerType`.
  - `ContractAssignmentResponse`: `employeeName`.
- Ao aceitar uma proposta (`POST /proposals/{id}/accept`), redirecione diretamente para `/contratos?selected=<contractId>`.

## 4. Separação das Três Visões de Negócio

Uma mesma conta (`users`) pode atuar simultaneamente em três papéis. Separe claramente a UI e as ações de cada visão:

1. **Cliente** (`user.hasCustomerProfile`):
   - Publica, edita e cancela suas próprias solicitações (`GET /service-requests/mine`).
   - Compara e aceita/recusa propostas recebidas (`GET /service-requests/{id}/proposals`).
   - Acompanha seus contratos (`GET /contracts/mine`) e avalia quando `status === "COMPLETED"`.
   - **Nunca** exibe ações de execução ou atribuição de funcionário para o cliente puro.
2. **Profissional Avulso** (`individualProfile !== null`):
   - Envia propostas como `INDIVIDUAL` (`POST /service-requests/{id}/proposals/individual`).
   - Acompanha seus contratos (`GET /contracts/individual/mine`) e atualiza o status da execução.
3. **Empresa** (`memberships` com `status === "ACTIVE"`):
   - Envia propostas pela empresa (`POST /service-requests/{id}/proposals/company/{companyId}`) identificando-a pelo `tradeName`.
   - Lista contratos da empresa (`GET /companies/{companyId}/contracts`), atribui funcionários via `<select>` (`GET /companies/{companyId}/memberships`) e atualiza a execução.
