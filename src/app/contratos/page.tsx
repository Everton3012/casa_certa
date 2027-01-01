"use client";

import { FormEvent, Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Building2,
  CheckCircle2,
  ClipboardList,
  Star,
  User,
  Users,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { companiesApi, contractsApi, ApiClientError } from "@/lib/api";
import {
  badgeContractStatus,
  formatCurrencyBRL,
  labelAssignmentStatus,
  labelContractStatus,
  labelProviderType,
  labelRole,
} from "@/lib/labels";
import {
  CompanyMembershipResponse,
  ContractAssignmentResponse,
  ContractHistoryResponse,
  ContractResponse,
  ReviewResponse,
} from "@/types/api";
import { ui } from "@/components/ui/styles";

interface EnrichedContract {
  contract: ContractResponse;
  isCustomer: boolean;
  isIndividualProvider: boolean;
  companyId: string | null;
}

const PROGRESS_STEPS = [
  { key: "ACTIVE", label: "Ativo" },
  { key: "IN_PROGRESS", label: "Em andamento" },
  { key: "COMPLETED", label: "Concluído" },
] as const;

function getProgressIndex(status?: string): number {
  switch (status) {
    case "ACTIVE":
    case "PENDING":
      return 0;
    case "IN_PROGRESS":
      return 1;
    case "COMPLETED":
      return 2;
    default:
      return -1;
  }
}

function ContractProgressBar({ status }: { status?: string }) {
  if (status === "CANCELLED") {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
        Contrato cancelado
      </div>
    );
  }

  const currentIdx = getProgressIndex(status);

  return (
    <div className="w-full py-2">
      <div className="flex items-center justify-between gap-2">
        {PROGRESS_STEPS.map((step, idx) => {
          const done = currentIdx >= idx;
          const active = currentIdx === idx;
          return (
            <div key={step.key} className="flex flex-1 items-center">
              <div className="flex flex-col items-center gap-1 min-w-[76px]">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-bold transition-colors ${
                    done
                      ? active
                        ? "bg-copper-600 text-white ring-4 ring-copper-500/25"
                        : "bg-blueprint-600 text-white dark:bg-blueprint-500 dark:text-obsidian-950"
                      : "bg-stone-200 text-zinc-500 dark:bg-obsidian-800 dark:text-zinc-500"
                  }`}
                >
                  {done && !active ? <CheckCircle2 size={14} /> : idx + 1}
                </span>
                <span
                  className={`text-xs font-medium ${
                    done ? "text-zinc-950 dark:text-zinc-100" : "text-zinc-400 dark:text-zinc-500"
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {idx < PROGRESS_STEPS.length - 1 && (
                <div
                  className={`mx-1 h-1 flex-1 rounded-full ${
                    currentIdx > idx ? "bg-blueprint-500" : "bg-stone-200 dark:bg-obsidian-800"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ContratosContent() {
  const searchParams = useSearchParams();
  const initialSelected = searchParams.get("selected");

  const { isAuthenticated, user, individualProfile, memberships } = useAuth();
  const [items, setItems] = useState<EnrichedContract[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(initialSelected);

  const [assignments, setAssignments] = useState<ContractAssignmentResponse[]>([]);
  const [history, setHistory] = useState<ContractHistoryResponse[]>([]);
  const [review, setReview] = useState<ReviewResponse | null>(null);
  const [companyMembers, setCompanyMembers] = useState<CompanyMembershipResponse[]>(
    []
  );

  const [newStatus, setNewStatus] = useState<
    "IN_PROGRESS" | "COMPLETED" | "CANCELLED"
  >("IN_PROGRESS");
  const [statusNotes, setStatusNotes] = useState("");
  const [assignMembershipId, setAssignMembershipId] = useState("");

  const [rating, setRating] = useState("5");
  const [comment, setComment] = useState("");
  const [targetEmployeeId, setTargetEmployeeId] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const activeCompanyMemberships = useMemo(
    () => memberships.filter((m) => m.status === "ACTIVE"),
    [memberships]
  );

  const loadContracts = useCallback(async () => {
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const map = new Map<string, EnrichedContract>();

      const upsert = (
        c: ContractResponse,
        role: Partial<Pick<EnrichedContract, "isCustomer" | "isIndividualProvider" | "companyId">>
      ) => {
        const existing = map.get(c.id);
        if (existing) {
          existing.isCustomer = existing.isCustomer || Boolean(role.isCustomer);
          existing.isIndividualProvider =
            existing.isIndividualProvider || Boolean(role.isIndividualProvider);
          existing.companyId = existing.companyId || role.companyId || null;
          return;
        }
        map.set(c.id, {
          contract: c,
          isCustomer: Boolean(role.isCustomer),
          isIndividualProvider: Boolean(role.isIndividualProvider),
          companyId: role.companyId || c.companyId || null,
        });
      };

      const promises: Promise<void>[] = [];

      if (user?.hasCustomerProfile) {
        promises.push(
          contractsApi
            .listMine()
            .then((list) => list.forEach((c) => upsert(c, { isCustomer: true })))
            .catch(() => {})
        );
      }

      if (individualProfile) {
        promises.push(
          contractsApi
            .listMyIndividual()
            .then((list) =>
              list.forEach((c) => upsert(c, { isIndividualProvider: true }))
            )
            .catch(() => {})
        );
      }

      for (const m of activeCompanyMemberships) {
        promises.push(
          contractsApi
            .listByCompany(m.companyId)
            .then((list) =>
              list.forEach((c) => upsert(c, { companyId: m.companyId }))
            )
            .catch(() => {})
        );
      }

      await Promise.all(promises);
      setItems(Array.from(map.values()));
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, user?.hasCustomerProfile, individualProfile, activeCompanyMemberships]);

  useEffect(() => {
    loadContracts();
  }, [loadContracts]);

  const selectedEntry = useMemo(
    () => items.find((i) => i.contract.id === selectedId) || null,
    [items, selectedId]
  );

  const loadDetails = useCallback(
    async (contractId: string, entry?: EnrichedContract | null) => {
      setSelectedId(contractId);
      setError(null);
      setFeedback(null);
      setDetailsLoading(true);
      try {
        const companyIdForMembers =
          entry?.companyId || entry?.contract.companyId || null;

        const [a, h, r, members] = await Promise.all([
          contractsApi.listAssignments(contractId).catch(() => []),
          contractsApi.listHistory(contractId).catch(() => []),
          contractsApi.getReview(contractId).catch(() => null),
          companyIdForMembers
            ? companiesApi
                .listMemberships(companyIdForMembers)
                .then((list) =>
                  Array.isArray(list)
                    ? list.filter((m) => m.status === "ACTIVE")
                    : []
                )
                .catch(() => [])
            : Promise.resolve([] as CompanyMembershipResponse[]),
        ]);

        setAssignments(Array.isArray(a) ? a : []);
        setHistory(Array.isArray(h) ? h : []);
        setReview(r);
        setCompanyMembers(members);
      } finally {
        setDetailsLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    if (initialSelected && items.length > 0) {
      const found = items.find((i) => i.contract.id === initialSelected);
      if (found) {
        loadDetails(found.contract.id, found);
      }
    }
  }, [initialSelected, items, loadDetails]);

  const handleUpdateStatus = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedEntry) return;
    setError(null);
    setFeedback(null);
    try {
      await contractsApi.updateStatus(selectedEntry.contract.id, {
        status: newStatus,
        notes: statusNotes || undefined,
      });
      setStatusNotes("");
      setFeedback("Status da contratação atualizado com sucesso!");
      await loadContracts();
      await loadDetails(selectedEntry.contract.id, selectedEntry);
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : "Não foi possível atualizar o status."
      );
    }
  };

  const handleAssign = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedEntry || !assignMembershipId) return;
    setError(null);
    setFeedback(null);
    try {
      await contractsApi.assignEmployee(selectedEntry.contract.id, {
        membershipId: assignMembershipId,
      });
      setAssignMembershipId("");
      setFeedback("Funcionário atribuído ao contrato com sucesso!");
      await loadDetails(selectedEntry.contract.id, selectedEntry);
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : "Não foi possível atribuir o funcionário."
      );
    }
  };

  const handleReview = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedEntry) return;
    setError(null);
    setFeedback(null);
    try {
      await contractsApi.createReview(selectedEntry.contract.id, {
        evaluatedProviderId: targetEmployeeId
          ? null
          : selectedEntry.contract.providerId,
        evaluatedEmployeeMembershipId: targetEmployeeId || null,
        rating: Number(rating),
        comment: comment || undefined,
      });
      setComment("");
      setFeedback("Avaliação registrada com sucesso!");
      await loadDetails(selectedEntry.contract.id, selectedEntry);
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : "Não foi possível enviar a avaliação."
      );
    }
  };

  if (!isAuthenticated) {
    return (
      <main className={ui.page}>
        <div className={ui.card}>
          <h1 className={ui.title}>Contratações</h1>
          <p className={`${ui.subtitle} mb-4`}>
            Entre na sua conta para acompanhar seus contratos como cliente,
            profissional autônomo ou empresa.
          </p>
          <Link href="/login" className={ui.btnPrimary}>
            Entrar
          </Link>
        </div>
      </main>
    );
  }

  const isProviderSide = Boolean(
    selectedEntry &&
      (selectedEntry.isIndividualProvider || selectedEntry.companyId)
  );
  const canAssignEmployees = Boolean(
    selectedEntry &&
      selectedEntry.companyId &&
      selectedEntry.contract.providerType !== "INDIVIDUAL"
  );

  return (
    <main className={ui.page}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className={ui.title}>Contratações</h1>
          <p className={ui.subtitle}>
            Acompanhe o andamento dos serviços contratados como cliente,
            profissional autônomo ou empresa.
          </p>
        </div>
        <Link href="/solicitacoes" className={ui.btnSecondary}>
          Ver solicitações
        </Link>
      </div>

      {error && <div className={ui.alertError}>{error}</div>}
      {feedback && <div className={ui.alertSuccess}>{feedback}</div>}

      {loading ? (
        <div className={ui.card}>
          <p className="text-sm text-gray-600">Carregando contratações...</p>
        </div>
      ) : items.length === 0 ? (
        <div className={`${ui.card} py-10 text-center`}>
          <ClipboardList size={32} className="mx-auto mb-2 text-gray-400" />
          <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            Nenhuma contratação encontrada.
          </p>
          <p className="mt-1 text-sm text-gray-600">
            Quando uma proposta for aceita, o contrato aparecerá aqui.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Link href="/solicitacoes" className={ui.btnPrimary}>
              Explorar solicitações
            </Link>
            <Link href="/prestadores" className={ui.btnSecondary}>
              Buscar prestadores
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-4">
          {items.map((entry) => {
            const c = entry.contract;
            const isSelected = selectedId === c.id;
            return (
              <article
                key={c.id}
                className={`rounded-2xl border p-5 shadow-xs transition-all ${
                  isSelected
                    ? "border-copper-500 bg-white ring-1 ring-copper-500 dark:border-copper-500 dark:bg-obsidian-900"
                    : "border-stone-200 bg-white dark:border-obsidian-800 dark:bg-obsidian-900"
                }`}
              >
                <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold text-zinc-950 dark:text-zinc-50">
                      {c.serviceRequestTitle || "Serviço contratado"}
                    </h2>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-600 dark:text-zinc-400">
                      {c.customerName && (
                        <span className="inline-flex items-center gap-1">
                          <User size={13} className="text-zinc-400" />
                          Cliente: <strong className="text-zinc-800 dark:text-zinc-200">{c.customerName}</strong>
                        </span>
                      )}
                      {c.providerName && (
                        <span className="inline-flex items-center gap-1">
                          {c.providerType === "COMPANY" ? (
                            <Building2 size={13} className="text-zinc-400" />
                          ) : (
                            <User size={13} className="text-zinc-400" />
                          )}
                          Prestador:{" "}
                          <strong className="text-zinc-800 dark:text-zinc-200">{c.providerName}</strong>{" "}
                          ({labelProviderType(c.providerType)})
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-sm font-bold text-copper-600 dark:text-copper-400">
                      {formatCurrencyBRL(c.agreedAmount)}
                    </span>
                    <span className={badgeContractStatus(c.status)}>
                      {labelContractStatus(c.status)}
                    </span>
                  </div>
                </div>

                <ContractProgressBar status={c.status} />

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {entry.isCustomer && (
                      <span className={ui.badge}>Minha contratação</span>
                    )}
                    {entry.isIndividualProvider && (
                      <span className={ui.badge}>Atuação autônoma</span>
                    )}
                    {entry.companyId && (
                      <span className={ui.badge}>Contrato empresarial</span>
                    )}
                  </div>
                  <button
                    type="button"
                    className={ui.btnSecondary}
                    onClick={() => loadDetails(c.id, entry)}
                  >
                    {isSelected ? "Atualizar detalhes" : "Ver detalhes"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {selectedEntry && (
        <section className={`${ui.card} mt-6 space-y-6`}>
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-200 pb-4 dark:border-obsidian-800">
            <div>
              <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                {selectedEntry.contract.serviceRequestTitle || "Detalhes da contratação"}
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Valor acordado:{" "}
                <strong className="font-mono text-copper-600 dark:text-copper-400">
                  {formatCurrencyBRL(selectedEntry.contract.agreedAmount)}
                </strong>
                {selectedEntry.contract.providerName
                  ? ` • Prestador: ${selectedEntry.contract.providerName}`
                  : ""}
              </p>
            </div>
            <span className={badgeContractStatus(selectedEntry.contract.status)}>
              {labelContractStatus(selectedEntry.contract.status)}
            </span>
          </div>

          {detailsLoading && (
            <p className="text-sm text-gray-500">Carregando detalhes...</p>
          )}

          {/* AVALIAÇÃO EM DESTAQUE QUANDO CONCLUÍDO */}
          {review ? (
            <div className="rounded-xl border border-blueprint-500/30 bg-blueprint-500/10 p-5 dark:border-blueprint-400/30 dark:bg-blueprint-500/15">
              <div className="flex items-center gap-2 font-semibold text-blueprint-700 dark:text-blueprint-300">
                <Star size={18} className="fill-copper-400 text-copper-400" />
                <span>Avaliação registrada — Nota {review.rating}/5</span>
              </div>
              {review.comment && (
                <p className="mt-2 text-sm text-zinc-800 dark:text-zinc-200">&ldquo;{review.comment}&rdquo;</p>
              )}
            </div>
          ) : (
            selectedEntry.contract.status === "COMPLETED" &&
            selectedEntry.isCustomer && (
              <form
                onSubmit={handleReview}
                className="space-y-4 rounded-xl border-2 border-copper-500/45 bg-copper-500/10 p-5 dark:border-copper-400/40 dark:bg-copper-500/10"
              >
                <div className="flex items-center gap-2">
                  <Star size={20} className="fill-copper-400 text-copper-400" />
                  <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                    Avaliar Contratação Concluída
                  </h3>
                </div>
                <p className="text-sm text-zinc-700 dark:text-zinc-300">
                  Conte como foi sua experiência. Você pode avaliar{" "}
                  <strong>
                    {selectedEntry.contract.providerName ||
                      labelProviderType(selectedEntry.contract.providerType)}
                  </strong>{" "}
                  ou um funcionário participante.
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className={ui.label}>Nota (1 a 5)</label>
                    <input
                      type="number"
                      min={1}
                      max={5}
                      required
                      className={ui.input}
                      value={rating}
                      onChange={(e) => setRating(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={ui.label}>Quem você deseja avaliar?</label>
                    <select
                      className={ui.input}
                      value={targetEmployeeId}
                      onChange={(e) => setTargetEmployeeId(e.target.value)}
                    >
                      <option value="">
                        {selectedEntry.contract.providerName ||
                          labelProviderType(selectedEntry.contract.providerType)}
                      </option>
                      {assignments.map((a) => (
                        <option key={a.id} value={a.membershipId}>
                          {a.employeeName || "Funcionário participante"}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className={ui.label}>Comentário (opcional)</label>
                  <textarea
                    className={ui.textarea}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Compartilhe como foi a qualidade do serviço e o atendimento."
                  />
                </div>
                <button type="submit" className={ui.btnPrimary}>
                  Enviar avaliação
                </button>
              </form>
            )
          )}

          {/* AÇÕES EXCLUSIVAS DO PRESTADOR / EMPRESA */}
          {isProviderSide &&
            selectedEntry.contract.status !== "COMPLETED" &&
            selectedEntry.contract.status !== "CANCELLED" && (
              <div className="space-y-6 rounded-xl border border-stone-200 bg-stone-50 p-5 dark:border-obsidian-800 dark:bg-obsidian-950/70">
                <form className="space-y-4" onSubmit={handleUpdateStatus}>
                  <h3 className={ui.sectionTitle}>Atualizar Execução</h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className={ui.label}>Novo status</label>
                      <select
                        className={ui.input}
                        value={newStatus}
                        onChange={(e) =>
                          setNewStatus(
                            e.target.value as
                              | "IN_PROGRESS"
                              | "COMPLETED"
                              | "CANCELLED"
                          )
                        }
                      >
                        <option value="IN_PROGRESS">Em andamento</option>
                        <option value="COMPLETED">Concluído</option>
                        <option value="CANCELLED">Cancelado</option>
                      </select>
                    </div>
                    <div>
                      <label className={ui.label}>Observações</label>
                      <input
                        className={ui.input}
                        value={statusNotes}
                        onChange={(e) => setStatusNotes(e.target.value)}
                        placeholder="Ex.: Serviço finalizado e testado."
                      />
                    </div>
                  </div>
                  <button type="submit" className={ui.btnPrimary}>
                    Salvar andamento
                  </button>
                </form>

                {canAssignEmployees && (
                  <form
                    className="space-y-3 border-t border-stone-200 pt-5 dark:border-obsidian-800"
                    onSubmit={handleAssign}
                  >
                    <div className="flex items-center gap-2">
                      <Users size={16} className="text-copper-500 dark:text-copper-400" />
                      <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                        Atribuir Funcionário
                      </h3>
                    </div>
                    {companyMembers.length === 0 ? (
                      <p className="text-xs text-gray-500">
                        Nenhum funcionário ativo disponível para seleção nesta
                        empresa.
                      </p>
                    ) : (
                      <div className="flex flex-wrap items-end gap-3">
                        <div className="min-w-[260px] flex-1">
                          <label className={ui.label}>
                            Selecione o funcionário
                          </label>
                          <select
                            required
                            className={ui.input}
                            value={assignMembershipId}
                            onChange={(e) =>
                              setAssignMembershipId(e.target.value)
                            }
                          >
                            <option value="">Escolha um funcionário...</option>
                            {companyMembers.map((m) => {
                              const mId = m.membershipId || m.id || "";
                              const displayName =
                                m.userFullName || m.userEmail || "Membro da equipe";
                              return (
                                <option key={mId} value={mId}>
                                  {displayName} — {labelRole(m.roleCode)}
                                </option>
                              );
                            })}
                          </select>
                        </div>
                        <button type="submit" className={ui.btnSecondary}>
                          Atribuir
                        </button>
                      </div>
                    )}
                  </form>
                )}
              </div>
            )}

          {assignments.length > 0 && (
            <div className="space-y-2 border-t border-stone-200 pt-4 dark:border-obsidian-800">
              <h3 className={ui.sectionTitle}>Funcionários Atribuídos</h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {assignments.map((a) => (
                  <div
                    key={a.id}
                    className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-sm dark:border-obsidian-800 dark:bg-obsidian-950/70"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                        {a.employeeName || "Funcionário da equipe"}
                      </span>
                      <span className={ui.badge}>
                        {labelAssignmentStatus(a.status)}
                      </span>
                    </div>
                    {a.replacementReason && (
                      <p className="mt-1 text-xs text-gray-500">
                        Motivo: {a.replacementReason}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {history.length > 0 && (
            <div className="space-y-2 border-t border-stone-200 pt-4 dark:border-obsidian-800">
              <h3 className={ui.sectionTitle}>Histórico do Contrato</h3>
              <div className="space-y-1.5">
                {history.map((h) => (
                  <p key={h.id} className="text-xs text-gray-600">
                    <strong className="text-gray-800">
                      {h.previousStatus
                        ? `${labelContractStatus(h.previousStatus)} → `
                        : ""}
                      {labelContractStatus(h.newStatus || h.eventType || h.action)}
                    </strong>
                    {h.notes ? ` — ${h.notes}` : ""}
                  </p>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </main>
  );
}

export default function ContratosPage() {
  return (
    <Suspense
      fallback={
        <main className={ui.page}>
          <p className="text-sm text-gray-600">Carregando contratações...</p>
        </main>
      }
    >
      <ContratosContent />
    </Suspense>
  );
}
