"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Briefcase, Building2, CheckCircle2, MapPin, Pencil, Tag, User, XCircle } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import {
  proposalsApi,
  serviceRequestsApi,
  ApiClientError,
} from "@/lib/api";
import {
  badgeProposalStatus,
  badgeServiceRequestStatus,
  formatCurrencyBRL,
  labelProposalStatus,
  labelProviderType,
  labelRole,
  labelServiceRequestStatus,
} from "@/lib/labels";
import { ProposalResponse, ServiceRequestResponse } from "@/types/api";
import { ui } from "@/components/ui/styles";

export default function SolicitacaoDetalhePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const requestId = params.id;
  const { user, individualProfile, memberships, isAuthenticated } = useAuth();

  const [request, setRequest] = useState<ServiceRequestResponse | null>(null);
  const [proposals, setProposals] = useState<ProposalResponse[]>([]);
  const [isOwner, setIsOwner] = useState(false);
  const [loading, setLoading] = useState(true);

  // Edição do cliente
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editCity, setEditCity] = useState("");
  const [editState, setEditState] = useState("");
  const [editNeighborhood, setEditNeighborhood] = useState("");
  const [editAddressLine, setEditAddressLine] = useState("");

  // Proposta do prestador
  const [amount, setAmount] = useState("");
  const [estimatedDays, setEstimatedDays] = useState("1");
  const [proposalDesc, setProposalDesc] = useState("");
  const [companyId, setCompanyId] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<string | null>(null);

  const activeMemberships = memberships.filter((m) => m.status === "ACTIVE");

  const loadData = useCallback(async () => {
    if (!requestId || !isAuthenticated) {
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const detail = await serviceRequestsApi.getById(requestId);
      setRequest(detail);
      setEditTitle(detail.title);
      setEditDescription(detail.description);
      setEditCity(detail.city);
      setEditState(detail.state);
      setEditNeighborhood(detail.neighborhood || "");
      setEditAddressLine(detail.addressLine || "");

      const minePromise = user?.hasCustomerProfile
        ? serviceRequestsApi.listMine().catch(() => [])
        : Promise.resolve([]);

      const [mineList, proposalResult] = await Promise.all([
        minePromise,
        proposalsApi
          .listByRequest(requestId)
          .then((list) => ({ ok: true as const, list }))
          .catch(() => ({ ok: false as const, list: [] as ProposalResponse[] })),
      ]);

      const ownsRequest =
        proposalResult.ok || mineList.some((item) => item.id === requestId);
      setIsOwner(ownsRequest);
      setProposals(Array.isArray(proposalResult.list) ? proposalResult.list : []);
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : "Não foi possível carregar a solicitação."
      );
    } finally {
      setLoading(false);
    }
  }, [requestId, isAuthenticated, user?.hasCustomerProfile]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSaveEdit = async (e: FormEvent) => {
    e.preventDefault();
    if (!request) return;
    setError(null);
    setFieldErrors({});
    setFeedback(null);
    try {
      await serviceRequestsApi.update(requestId, {
        categoryId: request.categoryId,
        specialtyId: request.specialtyId ?? null,
        title: editTitle,
        description: editDescription,
        city: editCity,
        state: editState.toUpperCase(),
        neighborhood: editNeighborhood || undefined,
        addressLine: editAddressLine || undefined,
      });
      setIsEditing(false);
      setFeedback("Solicitação atualizada com sucesso!");
      await loadData();
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message);
        setFieldErrors(err.fieldErrors || {});
      } else {
        setError("Não foi possível atualizar a solicitação.");
      }
    }
  };

  const handleSendProposal = async (e: FormEvent, asCompany: boolean) => {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setFeedback(null);
    const payload = {
      amount: Number(amount),
      description: proposalDesc,
      estimatedDays: Number(estimatedDays),
    };
    try {
      if (asCompany) {
        await proposalsApi.createCompany(requestId, companyId, payload);
      } else {
        await proposalsApi.createIndividual(requestId, payload);
      }
      setAmount("");
      setProposalDesc("");
      setFeedback("Proposta enviada com sucesso!");
      await loadData();
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message);
        setFieldErrors(err.fieldErrors || {});
      } else {
        setError("Não foi possível enviar a proposta.");
      }
    }
  };

  const handleAccept = async (proposalId: string) => {
    setError(null);
    try {
      const accepted = await proposalsApi.accept(proposalId);
      const target = accepted?.contractId
        ? `/contratos?selected=${encodeURIComponent(accepted.contractId)}`
        : "/contratos";
      router.push(target);
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : "Não foi possível aceitar a proposta."
      );
    }
  };

  const handleReject = async (proposalId: string) => {
    setError(null);
    try {
      await proposalsApi.reject(proposalId, {});
      setFeedback("Proposta recusada.");
      await loadData();
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : "Não foi possível recusar a proposta."
      );
    }
  };

  const handleCancel = async () => {
    setError(null);
    try {
      await serviceRequestsApi.cancel(requestId, {});
      setFeedback("Solicitação cancelada.");
      await loadData();
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : "Não foi possível cancelar a solicitação."
      );
    }
  };

  if (!isAuthenticated) {
    return (
      <main className={ui.page}>
        <div className={ui.card}>
          <h1 className={ui.title}>Detalhes da solicitação</h1>
          <p className={`${ui.subtitle} mb-4`}>
            Entre na sua conta para visualizar detalhes e propostas.
          </p>
          <Link href="/login" className={ui.btnPrimary}>
            Entrar
          </Link>
        </div>
      </main>
    );
  }

  const canAcceptProposals =
    request?.status === "OPEN" || request?.status === "RECEIVING_PROPOSALS";

  const canEdit = isOwner && request?.status === "OPEN";
  const canCancel = isOwner && canAcceptProposals;
  const canSendAsProvider =
    !isOwner &&
    canAcceptProposals &&
    (Boolean(individualProfile) || activeMemberships.length > 0);

  return (
    <main className={ui.page}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link href="/solicitacoes" className={ui.btnSecondary}>
          Voltar para solicitações
        </Link>
      </div>

      {error && <div className={ui.alertError}>{error}</div>}
      {feedback && <div className={ui.alertSuccess}>{feedback}</div>}

      {loading ? (
        <div className={ui.card}>
          <p className="text-sm text-gray-600">Carregando solicitação...</p>
        </div>
      ) : request ? (
        <div className="space-y-6">
          <section className={ui.card}>
            <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
              <div>
                <h1 className={ui.title}>{request.title}</h1>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  {request.categoryName && (
                    <span className={`${ui.badge} gap-1`}>
                      <Tag size={12} />
                      {request.categoryName}
                    </span>
                  )}
                  {request.specialtyName && (
                    <span className={ui.badge}>{request.specialtyName}</span>
                  )}
                </div>
              </div>
              <span className={badgeServiceRequestStatus(request.status)}>
                {labelServiceRequestStatus(request.status)}
              </span>
            </div>

            <p className="mb-3 text-sm text-gray-700 leading-relaxed">
              {request.description}
            </p>
            <p className="inline-flex items-center gap-1 text-xs text-gray-500">
              <MapPin size={13} className="text-gray-400" />
              {request.city} - {request.state}
              {request.neighborhood ? ` • ${request.neighborhood}` : ""}
              {request.addressLine ? ` • ${request.addressLine}` : ""}
            </p>
          </section>

          {/* BLOCO DO CLIENTE */}
          {isOwner && (
            <section className="space-y-5 rounded-2xl border border-blueprint-500/30 bg-blueprint-500/5 p-5 dark:border-blueprint-400/25 dark:bg-blueprint-500/10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <User size={18} className="text-blueprint-600 dark:text-blueprint-400" />
                  <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                    Ações do Cliente
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {canEdit && (
                    <button
                      type="button"
                      className={`${ui.btnSecondary} gap-1.5`}
                      onClick={() => setIsEditing((prev) => !prev)}
                    >
                      <Pencil size={14} />
                      {isEditing ? "Fechar edição" : "Editar solicitação"}
                    </button>
                  )}
                  {canCancel && (
                    <button
                      type="button"
                      className={`${ui.btnDanger} gap-1.5`}
                      onClick={handleCancel}
                    >
                      <XCircle size={14} />
                      Cancelar solicitação
                    </button>
                  )}
                </div>
              </div>

              {isEditing && (
                <form
                  onSubmit={handleSaveEdit}
                  className="space-y-3 rounded-xl border border-stone-200 bg-white p-4 dark:border-obsidian-800 dark:bg-obsidian-900"
                >
                  <div>
                    <label className={ui.label}>Título</label>
                    <input
                      required
                      className={ui.input}
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                    />
                    {fieldErrors.title && (
                      <span className={ui.fieldError}>{fieldErrors.title}</span>
                    )}
                  </div>
                  <div>
                    <label className={ui.label}>Descrição</label>
                    <textarea
                      required
                      className={ui.textarea}
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className={ui.label}>Cidade</label>
                      <input
                        required
                        className={ui.input}
                        value={editCity}
                        onChange={(e) => setEditCity(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className={ui.label}>UF</label>
                      <input
                        required
                        maxLength={2}
                        className={ui.input}
                        value={editState}
                        onChange={(e) => setEditState(e.target.value.toUpperCase())}
                      />
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className={ui.label}>Bairro</label>
                      <input
                        className={ui.input}
                        value={editNeighborhood}
                        onChange={(e) => setEditNeighborhood(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className={ui.label}>Endereço</label>
                      <input
                        className={ui.input}
                        value={editAddressLine}
                        onChange={(e) => setEditAddressLine(e.target.value)}
                      />
                    </div>
                  </div>
                  <button type="submit" className={ui.btnPrimary}>
                    Salvar alterações
                  </button>
                </form>
              )}

              <div>
                <h3 className={ui.sectionTitle}>
                  Propostas Recebidas ({proposals.length})
                </h3>
                {proposals.length === 0 ? (
                  <div className={`${ui.card} text-center py-6`}>
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      Nenhuma proposta recebida ainda.
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Assim que prestadores enviarem orçamentos, você poderá
                      compará-los e aceitar o melhor por aqui.
                    </p>
                  </div>
                ) : (
                  <div className="grid gap-3 md:grid-cols-2">
                    {proposals.map((p) => (
                      <article key={p.id} className={ui.listItem}>
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-1.5 font-semibold text-zinc-950 dark:text-zinc-50">
                              {p.providerType === "COMPANY" ? (
                                <Building2 size={15} className="text-gray-500" />
                              ) : (
                                <User size={15} className="text-gray-500" />
                              )}
                              <span>
                                {p.providerName || labelProviderType(p.providerType)}
                              </span>
                            </div>
                            <span className="text-xs text-gray-500">
                              {labelProviderType(p.providerType)}
                            </span>
                          </div>
                          <span className={badgeProposalStatus(p.status)}>
                            {labelProposalStatus(p.status)}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-baseline gap-3 pt-1">
                          <span className="font-mono text-lg font-bold text-copper-600 dark:text-copper-400">
                            {formatCurrencyBRL(p.amount)}
                          </span>
                          <span className="text-xs text-gray-600">
                            Prazo: {p.estimatedDays}{" "}
                            {p.estimatedDays === 1 ? "dia" : "dias"}
                          </span>
                        </div>

                        <p className="text-sm text-zinc-700 dark:text-zinc-300">{p.description}</p>

                        {p.status === "PENDING" && (
                          <div className="flex flex-wrap gap-2 pt-2">
                            <button
                              type="button"
                              className={`${ui.btnPrimary} gap-1.5`}
                              onClick={() => handleAccept(p.id)}
                            >
                              <CheckCircle2 size={15} />
                              Aceitar proposta
                            </button>
                            <button
                              type="button"
                              className={ui.btnDanger}
                              onClick={() => handleReject(p.id)}
                            >
                              Recusar
                            </button>
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </section>
          )}

          {/* BLOCO DO PRESTADOR */}
          {canSendAsProvider && (
            <section className="space-y-4 rounded-2xl border border-copper-500/30 bg-copper-500/5 p-5 dark:border-copper-400/25 dark:bg-copper-500/10">
              <div className="flex items-center gap-2">
                <Briefcase size={18} className="text-copper-600 dark:text-copper-400" />
                <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                  Ações do Prestador
                </h2>
              </div>

              <div className="space-y-4 rounded-xl border border-stone-200 bg-white p-5 dark:border-obsidian-800 dark:bg-obsidian-900">
                <h3 className={ui.sectionTitle}>Enviar Proposta</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className={ui.label}>Valor (R$)</label>
                    <input
                      type="number"
                      step="0.01"
                      min="0.01"
                      required
                      className={ui.input}
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="250.00"
                    />
                    {fieldErrors.amount && (
                      <span className={ui.fieldError}>{fieldErrors.amount}</span>
                    )}
                  </div>
                  <div>
                    <label className={ui.label}>Prazo estimado (dias)</label>
                    <input
                      type="number"
                      min="1"
                      required
                      className={ui.input}
                      value={estimatedDays}
                      onChange={(e) => setEstimatedDays(e.target.value)}
                    />
                    {fieldErrors.estimatedDays && (
                      <span className={ui.fieldError}>
                        {fieldErrors.estimatedDays}
                      </span>
                    )}
                  </div>
                </div>
                <div>
                  <label className={ui.label}>Descrição da proposta</label>
                  <textarea
                    required
                    className={ui.textarea}
                    value={proposalDesc}
                    onChange={(e) => setProposalDesc(e.target.value)}
                    placeholder="Inclui mão de obra e teste completo."
                  />
                  {fieldErrors.description && (
                    <span className={ui.fieldError}>
                      {fieldErrors.description}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {individualProfile && (
                    <button
                      type="button"
                      className={ui.btnPrimary}
                      onClick={(e) => handleSendProposal(e, false)}
                    >
                      Enviar como profissional autônomo
                    </button>
                  )}

                  {activeMemberships.length > 0 && (
                    <>
                      <select
                        value={companyId}
                        onChange={(e) => setCompanyId(e.target.value)}
                        className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-obsidian-700 dark:bg-obsidian-950 dark:text-zinc-100"
                      >
                        <option value="">Selecionar empresa...</option>
                        {activeMemberships.map((m) => (
                          <option key={m.companyId} value={m.companyId}>
                            {m.tradeName || m.legalName || m.companyName || "Empresa"} (
                            {labelRole(m.roleCode)})
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        className={ui.btnSecondary}
                        disabled={!companyId}
                        onClick={(e) => handleSendProposal(e, true)}
                      >
                        Enviar pela empresa
                      </button>
                    </>
                  )}
                </div>
              </div>
            </section>
          )}
        </div>
      ) : (
        <div className={ui.card}>
          <p className="text-sm text-gray-600">Solicitação não encontrada.</p>
        </div>
      )}
    </main>
  );
}
