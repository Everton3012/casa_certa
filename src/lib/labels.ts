import { ui } from "@/components/ui/styles";

const SERVICE_REQUEST_STATUS_LABELS: Record<string, string> = {
  OPEN: "Aberta",
  RECEIVING_PROPOSALS: "Recebendo propostas",
  CONTRACTED: "Contratada",
  CANCELLED: "Cancelada",
};

const PROPOSAL_STATUS_LABELS: Record<string, string> = {
  PENDING: "Pendente",
  ACCEPTED: "Aceita",
  REJECTED: "Recusada",
  AUTO_REJECTED: "Encerrada",
  WITHDRAWN: "Retirada",
};

const CONTRACT_STATUS_LABELS: Record<string, string> = {
  ACTIVE: "Ativo",
  PENDING: "Ativo",
  IN_PROGRESS: "Em andamento",
  COMPLETED: "Concluído",
  CANCELLED: "Cancelado",
};

const MEMBERSHIP_STATUS_LABELS: Record<string, string> = {
  ACTIVE: "Ativo",
  INACTIVE: "Inativo",
  TERMINATED: "Encerrado",
};

const ASSIGNMENT_STATUS_LABELS: Record<string, string> = {
  ACTIVE: "Ativo",
  REPLACED: "Substituído",
  REMOVED: "Removido",
};

const PROVIDER_TYPE_LABELS: Record<string, string> = {
  INDIVIDUAL: "Profissional autônomo",
  COMPANY: "Empresa",
};

const ROLE_LABELS: Record<string, string> = {
  OWNER: "Proprietário",
  ADMIN: "Administrador",
  SUPERVISOR: "Supervisor",
  EMPLOYEE: "Funcionário",
};

const APPROVAL_STATUS_LABELS: Record<string, string> = {
  PENDING: "Em análise",
  APPROVED: "Aprovada",
  REJECTED: "Recusada",
  SUSPENDED: "Suspensa",
};

export function labelServiceRequestStatus(status?: string | null): string {
  if (!status) return "Desconhecido";
  return SERVICE_REQUEST_STATUS_LABELS[status] || status;
}

export function badgeServiceRequestStatus(status?: string | null): string {
  switch (status) {
    case "OPEN":
    case "RECEIVING_PROPOSALS":
      return ui.badgeSuccess;
    case "CONTRACTED":
      return ui.badgeWarning;
    case "CANCELLED":
      return ui.badgeDanger;
    default:
      return ui.badge;
  }
}

export function labelProposalStatus(status?: string | null): string {
  if (!status) return "Desconhecido";
  return PROPOSAL_STATUS_LABELS[status] || status;
}

export function badgeProposalStatus(status?: string | null): string {
  switch (status) {
    case "ACCEPTED":
      return ui.badgeSuccess;
    case "PENDING":
      return ui.badgeWarning;
    case "REJECTED":
    case "AUTO_REJECTED":
    case "WITHDRAWN":
      return ui.badgeDanger;
    default:
      return ui.badge;
  }
}

export function labelContractStatus(status?: string | null): string {
  if (!status) return "Desconhecido";
  return CONTRACT_STATUS_LABELS[status] || status;
}

export function badgeContractStatus(status?: string | null): string {
  switch (status) {
    case "COMPLETED":
      return ui.badgeSuccess;
    case "ACTIVE":
    case "PENDING":
    case "IN_PROGRESS":
      return ui.badgeWarning;
    case "CANCELLED":
      return ui.badgeDanger;
    default:
      return ui.badge;
  }
}

export function labelMembershipStatus(status?: string | null): string {
  if (!status) return "Desconhecido";
  return MEMBERSHIP_STATUS_LABELS[status] || status;
}

export function labelAssignmentStatus(status?: string | null): string {
  if (!status) return "Desconhecido";
  return ASSIGNMENT_STATUS_LABELS[status] || status;
}

export function labelProviderType(type?: string | null): string {
  if (!type) return "Prestador";
  return PROVIDER_TYPE_LABELS[type] || "Prestador";
}

export function labelRole(role?: string | null): string {
  if (!role) return "Membro";
  return ROLE_LABELS[role] || role;
}

export function labelApprovalStatus(status?: string | null): string {
  if (!status) return "Em análise";
  return APPROVAL_STATUS_LABELS[status] || status;
}

export function formatCurrencyBRL(value?: number | null): string {
  if (value == null || Number.isNaN(Number(value))) return "R$ 0,00";
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number(value));
}

export function formatProposalCount(count?: number | null): string {
  const n = count ?? 0;
  return n === 1 ? "1 proposta" : `${n} propostas`;
}
