"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { companiesApi, ApiClientError } from "@/lib/api";
import { ui } from "@/components/ui/styles";

export default function EmpresasPage() {
  const { isAuthenticated, memberships, refreshContext } = useAuth();

  const [inviteToken, setInviteToken] = useState("");
  const [legalName, setLegalName] = useState("");
  const [tradeName, setTradeName] = useState("");
  const [cnpj, setCnpj] = useState("");
  const [description, setDescription] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [serviceRadiusKm, setServiceRadiusKm] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleAcceptInvite = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setFeedback(null);
    try {
      await companiesApi.acceptInvitation({ token: inviteToken });
      setInviteToken("");
      await refreshContext();
      setFeedback("Convite aceito com sucesso!");
    } catch (err) {
      setError(
        err instanceof ApiClientError ? err.message : "Erro ao aceitar convite."
      );
    }
  };

  const handleCreateCompany = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setFeedback(null);
    try {
      await companiesApi.create({
        legalName,
        tradeName: tradeName || undefined,
        cnpj,
        description: description || undefined,
        contactEmail: contactEmail || undefined,
        contactPhone: contactPhone || undefined,
        city,
        state: state.toUpperCase(),
        neighborhood: neighborhood || undefined,
        serviceRadiusKm: serviceRadiusKm ? Number(serviceRadiusKm) : null,
      });
      setLegalName("");
      setTradeName("");
      setCnpj("");
      await refreshContext();
      setFeedback("Empresa criada! Você foi vinculado como OWNER.");
    } catch (err) {
      setError(
        err instanceof ApiClientError ? err.message : "Erro ao criar empresa."
      );
    }
  };

  if (!isAuthenticated) {
    return (
      <main className={ui.page}>
        <div className={ui.card}>
          <h1 className={`${ui.title} mb-3`}>Empresas</h1>
          <Link href="/login" className={ui.btnPrimary}>Entrar</Link>
        </div>
      </main>
    );
  }

  return (
    <main className={ui.page}>
      <h1 className={ui.title}>Empresas &amp; Vínculos</h1>
      <p className={`${ui.subtitle} mb-5`}>
        Gerencie suas empresas, aceite convites ou cadastre uma nova empresa.
      </p>

      {error && <div className={ui.alertError}>{error}</div>}
      {feedback && <div className={ui.alertSuccess}>{feedback}</div>}

      <section className={`${ui.card} mb-5`}>
        <h2 className={ui.sectionTitle}>Meus Vínculos</h2>
        {memberships.length === 0 ? (
          <p className={ui.meta}>
            Você ainda não possui vínculos empresariais.
          </p>
        ) : (
          <div className="grid gap-3">
            {memberships.map((m) => (
              <article key={m.membershipId || m.id || m.companyId} className={ui.listItem}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong className="text-zinc-950 dark:text-zinc-50">
                    {m.tradeName || m.legalName || m.companyName || "Empresa"}
                  </strong>
                  <div className="flex items-center gap-2">
                    <span className={ui.badge}>{m.roleCode}</span>
                    <span
                      className={m.status === "ACTIVE" ? ui.badgeSuccess : ui.badgeDanger}
                    >
                      {m.status}
                    </span>
                  </div>
                </div>
                <div className="pt-1">
                  <Link href={`/empresas/${m.companyId}`} className={ui.btnSecondary}>
                    Gerenciar empresa
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        <section className={ui.card}>
          <h2 className={ui.sectionTitle}>Aceitar Convite</h2>
          <form className="space-y-4" onSubmit={handleAcceptInvite}>
            <div>
              <label className={ui.label}>Token do convite</label>
              <input
                required
                className={ui.input}
                value={inviteToken}
                onChange={(e) => setInviteToken(e.target.value)}
                placeholder="Cole o token recebido"
              />
            </div>
            <button type="submit" className={ui.btnPrimary}>
              Aceitar convite
            </button>
          </form>
        </section>

        <section className={ui.card}>
          <h2 className={ui.sectionTitle}>Cadastrar Nova Empresa</h2>
          <form className="space-y-4" onSubmit={handleCreateCompany}>
            <div>
              <label className={ui.label}>Razão social</label>
              <input
                required
                className={ui.input}
                value={legalName}
                onChange={(e) => setLegalName(e.target.value)}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={ui.label}>Nome fantasia</label>
                <input
                  className={ui.input}
                  value={tradeName}
                  onChange={(e) => setTradeName(e.target.value)}
                />
              </div>
              <div>
                <label className={ui.label}>CNPJ</label>
                <input
                  required
                  className={ui.input}
                  value={cnpj}
                  onChange={(e) => setCnpj(e.target.value)}
                  placeholder="11.222.333/0001-81"
                />
              </div>
            </div>
            <div>
              <label className={ui.label}>Descrição</label>
              <textarea
                className={ui.textarea}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={ui.label}>E-mail de contato</label>
                <input
                  type="email"
                  className={ui.input}
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                />
              </div>
              <div>
                <label className={ui.label}>Telefone</label>
                <input
                  className={ui.input}
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className={ui.label}>Cidade</label>
                <input
                  required
                  className={ui.input}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>
              <div>
                <label className={ui.label}>UF</label>
                <input
                  required
                  maxLength={2}
                  className={ui.input}
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                />
              </div>
              <div>
                <label className={ui.label}>Raio (km)</label>
                <input
                  type="number"
                  min={1}
                  className={ui.input}
                  value={serviceRadiusKm}
                  onChange={(e) => setServiceRadiusKm(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className={ui.label}>Bairro</label>
              <input
                className={ui.input}
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
              />
            </div>
            <button type="submit" className={ui.btnPrimary}>
              Criar empresa
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
