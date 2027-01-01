"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Building2, MapPin, Plus, Search, Star, User } from "lucide-react";
import { catalogApi, providersApi, ApiClientError } from "@/lib/api";
import {
  labelApprovalStatus,
  labelProviderType,
} from "@/lib/labels";
import {
  ProviderListItem,
  ServiceCategory,
  ServiceSpecialty,
} from "@/types/api";
import { ui } from "@/components/ui/styles";

export default function PrestadoresPage() {
  const [providers, setProviders] = useState<ProviderListItem[]>([]);
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [specialties, setSpecialties] = useState<ServiceSpecialty[]>([]);

  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [specialtyId, setSpecialtyId] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProviders = useCallback(
    async (overrides?: {
      query?: string;
      categoryId?: string;
      specialtyId?: string;
      city?: string;
      state?: string;
    }) => {
      setLoading(true);
      setError(null);
      try {
        const qVal = overrides?.query ?? query;
        const catVal = overrides?.categoryId ?? categoryId;
        const specVal = overrides?.specialtyId ?? specialtyId;
        const cityVal = overrides?.city ?? city;
        const ufVal = overrides?.state ?? state;

        const data = await providersApi.list({
          query: qVal.trim() || undefined,
          categoryId: catVal || undefined,
          specialtyId: specVal || undefined,
          city: cityVal.trim() || undefined,
          state: ufVal.trim() ? ufVal.trim().toUpperCase() : undefined,
        });
        setProviders(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(
          err instanceof ApiClientError
            ? err.message
            : "Não foi possível carregar o catálogo de prestadores."
        );
        setProviders([]);
      } finally {
        setLoading(false);
      }
    },
    [query, categoryId, specialtyId, city, state]
  );

  useEffect(() => {
    catalogApi
      .listCategories()
      .then((cats) => setCategories(Array.isArray(cats) ? cats : []))
      .catch(() => setCategories([]));
    loadProviders({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!categoryId) {
      setSpecialties([]);
      setSpecialtyId("");
      return;
    }
    catalogApi
      .listSpecialties(categoryId)
      .then((specs) => setSpecialties(Array.isArray(specs) ? specs : []))
      .catch(() => setSpecialties([]));
  }, [categoryId]);

  const handleFilter = (e: FormEvent) => {
    e.preventDefault();
    loadProviders();
  };

  const handleClearFilters = () => {
    setQuery("");
    setCategoryId("");
    setSpecialtyId("");
    setCity("");
    setState("");
    loadProviders({
      query: "",
      categoryId: "",
      specialtyId: "",
      city: "",
      state: "",
    });
  };

  return (
    <main className={ui.page}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className={ui.title}>Catálogo de Prestadores</h1>
          <p className={ui.subtitle}>
            Encontre profissionais autônomos e empresas verificadas na sua
            região.
          </p>
        </div>
        <Link
          href="/solicitacoes?tab=new"
          className={`${ui.btnPrimary} gap-2`}
        >
          <Plus size={16} />
          Publicar solicitação
        </Link>
      </div>

      <section className={`${ui.card} mb-6`}>
        <form onSubmit={handleFilter} className="space-y-4">
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <label htmlFor="provider-query" className={ui.label}>
                Buscar prestador
              </label>
              <div className="relative">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-3 top-2.5 text-gray-400"
                />
                <input
                  id="provider-query"
                  className={`${ui.input} pl-9`}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Nome, especialidade ou descrição"
                />
              </div>
            </div>

            <div>
              <label htmlFor="provider-category" className={ui.label}>
                Categoria
              </label>
              <select
                id="provider-category"
                className={ui.input}
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
              >
                <option value="">Todas as categorias</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="provider-specialty" className={ui.label}>
                Especialidade
              </label>
              <select
                id="provider-specialty"
                className={ui.input}
                value={specialtyId}
                onChange={(e) => setSpecialtyId(e.target.value)}
                disabled={!categoryId}
              >
                <option value="">Todas</option>
                {specialties.map((spec) => (
                  <option key={spec.id} value={spec.id}>
                    {spec.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-2">
                <label htmlFor="provider-city" className={ui.label}>
                  Cidade
                </label>
                <input
                  id="provider-city"
                  className={ui.input}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="São Paulo"
                />
              </div>
              <div>
                <label htmlFor="provider-state" className={ui.label}>
                  UF
                </label>
                <input
                  id="provider-state"
                  maxLength={2}
                  className={ui.input}
                  value={state}
                  onChange={(e) => setState(e.target.value.toUpperCase())}
                  placeholder="SP"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button type="submit" className={ui.btnPrimary}>
              Aplicar filtros
            </button>
            <button
              type="button"
              className={ui.btnSecondary}
              onClick={handleClearFilters}
            >
              Limpar filtros
            </button>
          </div>
        </form>
      </section>

      {error && <div className={ui.alertError}>{error}</div>}

      {loading ? (
        <div className={ui.card}>
          <p className="text-sm text-gray-600">Carregando prestadores...</p>
        </div>
      ) : providers.length === 0 ? (
        <div className={`${ui.card} py-12 text-center`}>
          <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            Nenhum prestador encontrado com esses filtros.
          </p>
          <p className="mt-1 text-sm text-gray-600">
            Tente ampliar sua busca ou publique uma solicitação para receber
            propostas de profissionais disponíveis.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              className={ui.btnSecondary}
              onClick={handleClearFilters}
            >
              Limpar filtros
            </button>
            <Link href="/solicitacoes?tab=new" className={ui.btnPrimary}>
              Publicar solicitação
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {providers.map((provider) => {
            const name =
              provider.displayName ||
              provider.tradeName ||
              provider.legalName ||
              provider.name ||
              labelProviderType(provider.providerType);
            const summary = provider.bio || provider.description;
            const isCompany = provider.providerType === "COMPANY";

            return (
              <article
                key={provider.id}
                className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-xs transition-all hover:border-copper-500/40 dark:border-obsidian-800 dark:bg-obsidian-900 dark:hover:border-copper-500/40"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-100 text-copper-600 dark:bg-obsidian-850 dark:text-copper-400">
                        {isCompany ? (
                          <Building2 size={18} />
                        ) : (
                          <User size={18} />
                        )}
                      </span>
                      <div>
                        <h2 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">
                          {name}
                        </h2>
                        <span className="text-xs text-zinc-500 dark:text-zinc-400">
                          {labelProviderType(provider.providerType)}
                        </span>
                      </div>
                    </div>

                    {isCompany && provider.approvalStatus && (
                      <span
                        className={
                          provider.approvalStatus === "APPROVED"
                            ? ui.badgeSuccess
                            : ui.badgeWarning
                        }
                      >
                        {labelApprovalStatus(provider.approvalStatus)}
                      </span>
                    )}
                  </div>

                  {summary && (
                    <p className="line-clamp-3 text-sm text-zinc-600 dark:text-zinc-400">
                      {summary}
                    </p>
                  )}

                  {provider.specialties && provider.specialties.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {provider.specialties.slice(0, 4).map((spec) => (
                        <span key={spec.id} className={ui.badge}>
                          {spec.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-4 space-y-3 border-t border-zinc-100 pt-3 dark:border-zinc-800">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={14} className="text-zinc-400" />
                      {[provider.city, provider.state]
                        .filter(Boolean)
                        .join(" - ") || "Localidade não informada"}
                    </span>
                    {provider.averageRating != null && (
                      <span className="inline-flex items-center gap-1 font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                        <Star size={14} className="fill-copper-400 text-copper-400" />
                        {Number(provider.averageRating).toFixed(1)}
                        {provider.reviewCount != null
                          ? ` (${provider.reviewCount})`
                          : ""}
                      </span>
                    )}
                  </div>

                  <Link
                    href="/solicitacoes?tab=new"
                    className={`${ui.btnSecondary} w-full`}
                  >
                    Publicar solicitação
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
