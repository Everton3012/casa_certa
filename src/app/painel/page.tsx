"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { catalogApi, providersApi, usersApi, ApiClientError } from "@/lib/api";
import { ServiceSpecialty } from "@/types/api";
import { ui } from "@/components/ui/styles";

export default function PainelPage() {
  const { user, individualProfile, memberships, isLoading, isAuthenticated, refreshContext } =
    useAuth();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [neighborhood, setNeighborhood] = useState("");

  const [bio, setBio] = useState("");
  const [indCity, setIndCity] = useState("");
  const [indState, setIndState] = useState("");
  const [indNeighborhood, setIndNeighborhood] = useState("");
  const [serviceRadiusKm, setServiceRadiusKm] = useState("");

  const [specialties, setSpecialties] = useState<ServiceSpecialty[]>([]);
  const [selectedSpecialtyId, setSelectedSpecialtyId] = useState("");

  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setFullName(user.fullName || "");
      setPhone(user.phone || "");
      setCity(user.city || "");
      setState(user.state || "");
    }
  }, [user]);

  useEffect(() => {
    if (individualProfile) {
      setBio(individualProfile.bio || "");
      setIndCity(individualProfile.city || "");
      setIndState(individualProfile.state || "");
      setIndNeighborhood(individualProfile.neighborhood || "");
      setServiceRadiusKm(
        individualProfile.serviceRadiusKm != null
          ? String(individualProfile.serviceRadiusKm)
          : ""
      );
    }
  }, [individualProfile]);

  useEffect(() => {
    catalogApi
      .listSpecialties()
      .then(setSpecialties)
      .catch(() => setSpecialties([]));
  }, []);

  if (isLoading) {
    return (
      <main className={ui.page}>
        <p className="text-sm text-gray-600">Carregando contexto da conta...</p>
      </main>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <main className={ui.page}>
        <div className={ui.card}>
          <h1 className={ui.title}>Área logada</h1>
          <p className={`${ui.subtitle} mb-4`}>
            Faça login para gerenciar sua conta, perfil de cliente, perfil
            profissional e empresas.
          </p>
          <Link href="/login" className={ui.btnPrimary}>
            Entrar
          </Link>
        </div>
      </main>
    );
  }

  const showError = (err: unknown) => {
    setFeedback(null);
    setError(err instanceof ApiClientError ? err.message : "Erro ao salvar.");
  };

  const handleUpdateUser = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await usersApi.updateMe({ fullName, phone: phone || undefined });
      await refreshContext();
      setFeedback("Dados da conta atualizados.");
    } catch (err) {
      showError(err);
    }
  };

  const handleSaveCustomerProfile = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const payload = {
        city: city || undefined,
        state: state ? state.toUpperCase() : undefined,
        neighborhood: neighborhood || undefined,
      };
      if (user.hasCustomerProfile) {
        await usersApi.updateCustomerProfile(payload);
      } else {
        await usersApi.createCustomerProfile(payload);
      }
      await refreshContext();
      setFeedback("Perfil de cliente salvo.");
    } catch (err) {
      showError(err);
    }
  };

  const handleSaveIndividual = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const payload = {
        bio: bio || undefined,
        city: indCity,
        state: indState.toUpperCase(),
        neighborhood: indNeighborhood || undefined,
        serviceRadiusKm: serviceRadiusKm ? Number(serviceRadiusKm) : null,
      };
      if (individualProfile) {
        await providersApi.updateMyIndividual(payload);
      } else {
        await providersApi.createIndividual(payload);
      }
      await refreshContext();
      setFeedback("Perfil de profissional avulso salvo.");
    } catch (err) {
      showError(err);
    }
  };

  const handleAddSpecialty = async () => {
    if (!selectedSpecialtyId) return;
    setError(null);
    try {
      await providersApi.addIndividualSpecialty(selectedSpecialtyId);
      await refreshContext();
      setFeedback("Especialidade vinculada ao perfil avulso.");
      setSelectedSpecialtyId("");
    } catch (err) {
      showError(err);
    }
  };

  return (
    <main className={ui.page}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className={ui.title}>Olá, {user.fullName}</h1>
          <p className={ui.meta}>
            {user.email} • Papel de plataforma: {user.platformRole}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/solicitacoes" className={ui.btnPrimary}>Solicitações</Link>
          <Link href="/contratos" className={ui.btnSecondary}>Contratos</Link>
          <Link href="/empresas" className={ui.btnSecondary}>Empresas</Link>
        </div>
      </div>

      {error && <div className={ui.alertError}>{error}</div>}
      {feedback && <div className={ui.alertSuccess}>{feedback}</div>}

      <div className="mb-5 grid gap-4 md:grid-cols-3">
        <div className={ui.card}>
          <h2 className={ui.sectionTitle}>Cliente</h2>
          <span className={user.hasCustomerProfile ? ui.badgeSuccess : ui.badgeWarning}>
            {user.hasCustomerProfile ? "Ativo" : "Não ativado"}
          </span>
        </div>
        <div className={ui.card}>
          <h2 className={ui.sectionTitle}>Profissional Avulso</h2>
          <span className={individualProfile ? ui.badgeSuccess : ui.badge}>
            {individualProfile ? "Ativo" : "Não criado"}
          </span>
        </div>
        <div className={ui.card}>
          <h2 className={ui.sectionTitle}>Vínculos Empresariais</h2>
          <span className={ui.badge}>
            {memberships.filter((m) => m.status === "ACTIVE").length} ativo(s)
          </span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <section className={ui.card}>
          <h2 className={ui.sectionTitle}>Dados da Conta</h2>
          <form className="space-y-4" onSubmit={handleUpdateUser}>
            <div>
              <label className={ui.label}>Nome completo</label>
              <input
                required
                className={ui.input}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
            <div>
              <label className={ui.label}>Telefone</label>
              <input
                className={ui.input}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <button type="submit" className={ui.btnPrimary}>
              Atualizar conta
            </button>
          </form>
        </section>

        <section className={ui.card}>
          <h2 className={ui.sectionTitle}>Perfil de Cliente</h2>
          <form className="space-y-4" onSubmit={handleSaveCustomerProfile}>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={ui.label}>Cidade</label>
                <input
                  className={ui.input}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="São Paulo"
                />
              </div>
              <div>
                <label className={ui.label}>UF</label>
                <input
                  maxLength={2}
                  className={ui.input}
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  placeholder="SP"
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
              {user.hasCustomerProfile
                ? "Atualizar localização"
                : "Ativar perfil de cliente"}
            </button>
          </form>
        </section>
      </div>

      <section className={`${ui.card} mt-4`}>
        <h2 className={ui.sectionTitle}>Perfil de Profissional Avulso</h2>
        <form className="space-y-4" onSubmit={handleSaveIndividual}>
          <div>
            <label className={ui.label}>Apresentação (Bio)</label>
            <textarea
              className={ui.textarea}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Eletricista residencial com 10 anos de experiência"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className={ui.label}>Cidade</label>
              <input
                required
                className={ui.input}
                value={indCity}
                onChange={(e) => setIndCity(e.target.value)}
              />
            </div>
            <div>
              <label className={ui.label}>UF</label>
              <input
                required
                maxLength={2}
                className={ui.input}
                value={indState}
                onChange={(e) => setIndState(e.target.value)}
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
              value={indNeighborhood}
              onChange={(e) => setIndNeighborhood(e.target.value)}
            />
          </div>
          <button type="submit" className={ui.btnPrimary}>
            {individualProfile
              ? "Atualizar perfil individual"
              : "Criar perfil individual"}
          </button>
        </form>

        {individualProfile && (
          <div className="mt-6 border-t border-stone-200 pt-5 dark:border-obsidian-800">
            <h3 className={ui.sectionTitle}>Adicionar Especialidade</h3>
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={selectedSpecialtyId}
                onChange={(e) => setSelectedSpecialtyId(e.target.value)}
                className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-obsidian-700 dark:bg-obsidian-950 dark:text-zinc-100"
              >
                <option value="">Selecione uma especialidade...</option>
                {specialties.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className={ui.btnSecondary}
                onClick={handleAddSpecialty}
              >
                Vincular
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
