"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { companiesApi, ApiClientError } from "@/lib/api";
import {
  CompanyMembershipResponse,
  CompanyProfileResponse,
  OverrideEffect,
  PermissionCode,
  RoleCode,
} from "@/types/api";
import { ui } from "@/components/ui/styles";

const PERMISSION_CODES: PermissionCode[] = [
  "COMPANY_MANAGE",
  "EMPLOYEE_MANAGE",
  "PERMISSION_MANAGE",
  "PROPOSAL_SEND",
  "PROPOSAL_MANAGE",
  "CONTRACT_ASSIGN",
  "CONTRACT_VIEW",
  "EXECUTION_UPDATE",
];

const ROLES: RoleCode[] = ["OWNER", "ADMIN", "SUPERVISOR", "EMPLOYEE"];

export default function EmpresaDetalhePage() {
  const params = useParams<{ id: string }>();
  const companyId = params.id;
  const { isAuthenticated } = useAuth();

  const [company, setCompany] = useState<CompanyProfileResponse | null>(null);
  const [members, setMembers] = useState<CompanyMembershipResponse[]>([]);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<RoleCode>("EMPLOYEE");
  const [createdToken, setCreatedToken] = useState<string | null>(null);

  const [overrideMembershipId, setOverrideMembershipId] = useState("");
  const [overridePermission, setOverridePermission] =
    useState<PermissionCode>("PROPOSAL_SEND");
  const [overrideEffect, setOverrideEffect] = useState<OverrideEffect>("GRANT");

  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    if (!companyId || !isAuthenticated) return;
    try {
      const [comp, list] = await Promise.all([
        companiesApi.getById(companyId),
        companiesApi.listMemberships(companyId).catch(() => []),
      ]);
      setCompany(comp);
      setMembers(list);
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : "Erro ao carregar empresa."
      );
    }
  }, [companyId, isAuthenticated]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleInvite = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setCreatedToken(null);
    try {
      const inv = await companiesApi.createInvitation(companyId, {
        email: inviteEmail,
        roleCode: inviteRole,
      });
      setInviteEmail("");
      setCreatedToken(inv.token || null);
      setFeedback("Convite criado com sucesso!");
    } catch (err) {
      setError(
        err instanceof ApiClientError ? err.message : "Erro ao convidar."
      );
    }
  };

  const handleRoleChange = async (membershipId: string, roleCode: RoleCode) => {
    setError(null);
    try {
      await companiesApi.updateRole(companyId, membershipId, { roleCode });
      setFeedback("Cargo atualizado.");
      await loadData();
    } catch (err) {
      setError(
        err instanceof ApiClientError ? err.message : "Erro ao alterar cargo."
      );
    }
  };

  const handleTerminate = async (membershipId: string) => {
    setError(null);
    try {
      await companiesApi.terminateMembership(companyId, membershipId);
      setFeedback("Vínculo encerrado (histórico preservado).");
      await loadData();
    } catch (err) {
      setError(
        err instanceof ApiClientError ? err.message : "Erro ao encerrar vínculo."
      );
    }
  };

  const handleOverride = async (e: FormEvent) => {
    e.preventDefault();
    if (!overrideMembershipId) return;
    setError(null);
    try {
      await companiesApi.setPermissionOverride(companyId, overrideMembershipId, {
        permissionCode: overridePermission,
        effect: overrideEffect,
      });
      setFeedback("Override de permissão salvo.");
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : "Erro ao definir override."
      );
    }
  };

  return (
    <main className={ui.page}>
      <div className="mb-5">
        <Link href="/empresas" className={ui.btnSecondary}>Voltar</Link>
      </div>

      {error && <div className={ui.alertError}>{error}</div>}
      {feedback && <div className={ui.alertSuccess}>{feedback}</div>}
      {createdToken && (
        <div className={ui.alertSuccess}>
          Token do convite: <code className="font-mono font-semibold">{createdToken}</code>
        </div>
      )}

      {company && (
        <section className={`${ui.card} mb-5`}>
          <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
            <h1 className={ui.title}>
              {company.tradeName || company.legalName}
            </h1>
            <span className={ui.badge}>{company.approvalStatus}</span>
          </div>
          <p className={ui.meta}>
            CNPJ: {company.cnpj} • {company.city} - {company.state}
          </p>
          {company.description && (
            <p className="mt-2 text-sm text-gray-700">{company.description}</p>
          )}
        </section>
      )}

      <section className={`${ui.card} mb-5`}>
        <h2 className={ui.sectionTitle}>Funcionários ({members.length})</h2>
        <div className="grid gap-3">
          {members.map((m) => {
            const mId = m.membershipId || m.id || "";
            return (
              <article key={mId} className={ui.listItem}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <strong className="text-sm text-zinc-950 dark:text-zinc-50">
                      {m.userFullName || m.userEmail || "Membro da equipe"}
                    </strong>
                    {m.userEmail && <p className={ui.meta}>{m.userEmail}</p>}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={ui.badge}>{m.status}</span>
                    {m.status === "ACTIVE" && mId && (
                      <>
                        <select
                          value={m.roleCode}
                          onChange={(e) =>
                            handleRoleChange(mId, e.target.value as RoleCode)
                          }
                          className="rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-900 dark:border-obsidian-700 dark:bg-obsidian-950 dark:text-zinc-100"
                        >
                          {ROLES.map((r) => (
                            <option key={r} value={r}>{r}</option>
                          ))}
                        </select>
                        <button
                          type="button"
                          className={ui.btnDanger}
                          onClick={() => handleTerminate(mId)}
                        >
                          Encerrar
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        <section className={ui.card}>
          <h2 className={ui.sectionTitle}>Convidar Funcionário</h2>
          <form className="space-y-4" onSubmit={handleInvite}>
            <div>
              <label className={ui.label}>E-mail</label>
              <input
                type="email"
                required
                className={ui.input}
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
              />
            </div>
            <div>
              <label className={ui.label}>Cargo inicial</label>
              <select
                className={ui.input}
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value as RoleCode)}
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
            <button type="submit" className={ui.btnPrimary}>
              Enviar convite
            </button>
          </form>
        </section>

        <section className={ui.card}>
          <h2 className={ui.sectionTitle}>Override de Permissão (RBAC)</h2>
          <form className="space-y-4" onSubmit={handleOverride}>
            <div>
              <label className={ui.label}>Funcionário</label>
              <select
                required
                className={ui.input}
                value={overrideMembershipId}
                onChange={(e) => setOverrideMembershipId(e.target.value)}
              >
                <option value="">Selecione...</option>
                {members
                  .filter((m) => m.status === "ACTIVE")
                  .map((m) => {
                    const mId = m.membershipId || m.id || "";
                    return (
                      <option key={mId} value={mId}>
                        {m.userFullName || m.userEmail || mId} ({m.roleCode})
                      </option>
                    );
                  })}
              </select>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={ui.label}>Permissão</label>
                <select
                  className={ui.input}
                  value={overridePermission}
                  onChange={(e) =>
                    setOverridePermission(e.target.value as PermissionCode)
                  }
                >
                  {PERMISSION_CODES.map((code) => (
                    <option key={code} value={code}>{code}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={ui.label}>Efeito</label>
                <select
                  className={ui.input}
                  value={overrideEffect}
                  onChange={(e) =>
                    setOverrideEffect(e.target.value as OverrideEffect)
                  }
                >
                  <option value="GRANT">GRANT (Conceder)</option>
                  <option value="REVOKE">REVOKE (Revogar)</option>
                </select>
              </div>
            </div>
            <button type="submit" className={ui.btnPrimary}>
              Aplicar override
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
