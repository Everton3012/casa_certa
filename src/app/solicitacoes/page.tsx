"use client";

import { FormEvent, Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MessageSquare, MapPin, Plus, Search, Tag } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { catalogApi, serviceRequestsApi, ApiClientError } from "@/lib/api";
import {
  badgeServiceRequestStatus,
  formatProposalCount,
  labelServiceRequestStatus,
} from "@/lib/labels";
import {
  ServiceCategory,
  ServiceRequestResponse,
  ServiceSpecialty,
} from "@/types/api";
import { ui } from "@/components/ui/styles";

function SolicitacoesContent() {
  const searchParams = useSearchParams();
  const initialTab =
    searchParams.get("tab") === "new"
      ? "new"
      : searchParams.get("tab") === "mine"
        ? "mine"
        : "open";

  const { isAuthenticated, user } = useAuth();
  const [tab, setTab] = useState<"open" | "mine" | "new">(initialTab);
  const [openRequests, setOpenRequests] = useState<ServiceRequestResponse[]>([]);
  const [myRequests, setMyRequests] = useState<ServiceRequestResponse[]>([]);
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [specialties, setSpecialties] = useState<ServiceSpecialty[]>([]);
  const [loading, setLoading] = useState(true);

  // Filtros da listagem
  const [filterQuery, setFilterQuery] = useState("");
  const [filterCategoryId, setFilterCategoryId] = useState("");
  const [filterCity, setFilterCity] = useState("");
  const [filterState, setFilterState] = useState("");

  // Formulário de criação
  const [categoryId, setCategoryId] = useState("");
  const [specialtyId, setSpecialtyId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [addressLine, setAddressLine] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const cats = await catalogApi.listCategories();
      setCategories(Array.isArray(cats) ? cats : []);
    } catch {
      setCategories([]);
    }

    if (!isAuthenticated) {
      setLoading(false);
      return;
    }

    try {
      const [open, mine] = await Promise.all([
        serviceRequestsApi.listOpen().catch(() => []),
        user?.hasCustomerProfile
          ? serviceRequestsApi.listMine().catch(() => [])
          : Promise.resolve([]),
      ]);
      setOpenRequests(Array.isArray(open) ? open : []);
      setMyRequests(Array.isArray(mine) ? mine : []);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, user?.hasCustomerProfile]);

  useEffect(() => {
    loadData();
  }, [loadData]);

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

  const activeList = tab === "open" ? openRequests : myRequests;

  const filteredRequests = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    const cityFilter = filterCity.trim().toLowerCase();
    const stateFilter = filterState.trim().toUpperCase();

    return activeList.filter((req) => {
      if (filterCategoryId && req.categoryId !== filterCategoryId) return false;
      if (cityFilter && !req.city?.toLowerCase().includes(cityFilter)) return false;
      if (stateFilter && req.state?.toUpperCase() !== stateFilter) return false;
      if (q) {
        const hay = [
          req.title,
          req.description,
          req.categoryName,
          req.specialtyName,
          req.city,
          req.neighborhood,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activeList, filterQuery, filterCategoryId, filterCity, filterState]);

  const hasFilters = Boolean(
    filterQuery || filterCategoryId || filterCity || filterState
  );

  const clearFilters = () => {
    setFilterQuery("");
    setFilterCategoryId("");
    setFilterCity("");
    setFilterState("");
  };

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setFeedback(null);
    setSubmitting(true);
    try {
      await serviceRequestsApi.create({
        categoryId,
        specialtyId: specialtyId || null,
        title,
        description,
        addressLine: addressLine || undefined,
        neighborhood: neighborhood || undefined,
        city,
        state: state.toUpperCase(),
        imageUrls: [],
      });
      setTitle("");
      setDescription("");
      setAddressLine("");
      setNeighborhood("");
      setFeedback("Solicitação publicada com sucesso!");
      await loadData();
      setTab("mine");
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message);
        setFieldErrors(err.fieldErrors || {});
      } else {
        setError("Não foi possível criar a solicitação.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <main className={ui.page}>
        <div className={ui.card}>
          <h1 className={ui.title}>Solicitações de Serviço</h1>
          <p className={`${ui.subtitle} mb-4`}>
            Entre na sua conta para visualizar solicitações abertas, publicar
            novos pedidos ou enviar propostas.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/login" className={ui.btnPrimary}>Entrar</Link>
            <Link href="/prestadores" className={ui.btnSecondary}>
              Ver catálogo de prestadores
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={ui.page}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className={ui.title}>Solicitações de Serviço</h1>
          <p className={ui.subtitle}>
            Gerencie seus pedidos ou encontre oportunidades abertas.
          </p>
        </div>
        {user?.hasCustomerProfile && (
          <button
            type="button"
            className={`${ui.btnPrimary} gap-2`}
            onClick={() => setTab("new")}
          >
            <Plus size={16} />
            Nova solicitação
          </button>
        )}
      </div>

      <div className="mb-5 flex flex-wrap gap-2 border-b border-stone-200 pb-2 dark:border-obsidian-800">
        <button
          type="button"
          className={tab === "open" ? ui.tabActive : ui.tabBtn}
          onClick={() => setTab("open")}
        >
          Abertas ({openRequests.length})
        </button>
        <button
          type="button"
          className={tab === "mine" ? ui.tabActive : ui.tabBtn}
          onClick={() => setTab("mine")}
        >
          Minhas ({myRequests.length})
        </button>
        {user?.hasCustomerProfile && (
          <button
            type="button"
            className={tab === "new" ? ui.tabActive : ui.tabBtn}
            onClick={() => setTab("new")}
          >
            Criar solicitação
          </button>
        )}
      </div>

      {error && <div className={ui.alertError}>{error}</div>}
      {feedback && <div className={ui.alertSuccess}>{feedback}</div>}
      {!loading && categories.length === 0 && (
        <div className={ui.alertWarning}>
          <p className="font-semibold">
            Nenhuma categoria cadastrada no catálogo da API ainda.
          </p>
          <p className="mt-1 text-xs opacity-90">
            O endpoint <code>/api/v1/categories</code> retornou lista vazia.
            {user?.platformRole === "PLATFORM_ADMIN" ? (
              <>
                {" "}
                <Link href="/admin" className="font-semibold underline">
                  Cadastrar categorias agora
                </Link>
              </>
            ) : (
              " Peça a um administrador da plataforma para cadastrar categorias e especialidades antes de publicar novas solicitações."
            )}
          </p>
        </div>
      )}

      {tab === "new" ? (
        <section className={ui.card}>
          <h2 className={ui.sectionTitle}>Publicar nova solicitação</h2>
          <form className="space-y-4" onSubmit={handleCreate}>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={ui.label}>Categoria</label>
                <select
                  required
                  className={ui.input}
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                >
                  <option value="">Selecione uma categoria...</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
                {fieldErrors.categoryId && (
                  <span className={ui.fieldError}>{fieldErrors.categoryId}</span>
                )}
              </div>
              <div>
                <label className={ui.label}>Especialidade (opcional)</label>
                <select
                  className={ui.input}
                  value={specialtyId}
                  onChange={(e) => setSpecialtyId(e.target.value)}
                  disabled={!categoryId}
                >
                  <option value="">Qualquer especialidade</option>
                  {specialties.map((spec) => (
                    <option key={spec.id} value={spec.id}>{spec.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className={ui.label}>Título</label>
              <input
                required
                className={ui.input}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex.: Troca de disjuntor"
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
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Descreva detalhadamente o serviço necessário"
              />
              {fieldErrors.description && (
                <span className={ui.fieldError}>{fieldErrors.description}</span>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={ui.label}>Endereço</label>
                <input
                  className={ui.input}
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  placeholder="Rua Exemplo, 100"
                />
              </div>
              <div>
                <label className={ui.label}>Bairro</label>
                <input
                  className={ui.input}
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={ui.label}>Cidade</label>
                <input
                  required
                  className={ui.input}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="São Paulo"
                />
                {fieldErrors.city && (
                  <span className={ui.fieldError}>{fieldErrors.city}</span>
                )}
              </div>
              <div>
                <label className={ui.label}>UF</label>
                <input
                  required
                  maxLength={2}
                  className={ui.input}
                  value={state}
                  onChange={(e) => setState(e.target.value.toUpperCase())}
                  placeholder="SP"
                />
                {fieldErrors.state && (
                  <span className={ui.fieldError}>{fieldErrors.state}</span>
                )}
              </div>
            </div>

            <button type="submit" className={ui.btnPrimary} disabled={submitting}>
              {submitting ? "Publicando..." : "Publicar solicitação"}
            </button>
          </form>
        </section>
      ) : (
        <>
          <section className={`${ui.card} mb-5`}>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
              <div className="lg:col-span-2">
                <label htmlFor="req-search" className={ui.label}>
                  Buscar
                </label>
                <div className="relative">
                  <Search
                    size={16}
                    className="pointer-events-none absolute left-3 top-2.5 text-gray-400"
                  />
                  <input
                    id="req-search"
                    className={`${ui.input} pl-9`}
                    value={filterQuery}
                    onChange={(e) => setFilterQuery(e.target.value)}
                    placeholder="Título, descrição ou bairro"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="req-cat" className={ui.label}>
                  Categoria
                </label>
                <select
                  id="req-cat"
                  className={ui.input}
                  value={filterCategoryId}
                  onChange={(e) => setFilterCategoryId(e.target.value)}
                >
                  <option value="">Todas</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="req-city" className={ui.label}>
                  Cidade
                </label>
                <input
                  id="req-city"
                  className={ui.input}
                  value={filterCity}
                  onChange={(e) => setFilterCity(e.target.value)}
                  placeholder="São Paulo"
                />
              </div>

              <div>
                <label htmlFor="req-uf" className={ui.label}>
                  UF
                </label>
                <input
                  id="req-uf"
                  maxLength={2}
                  className={ui.input}
                  value={filterState}
                  onChange={(e) => setFilterState(e.target.value.toUpperCase())}
                  placeholder="SP"
                />
              </div>
            </div>

            {hasFilters && (
              <div className="mt-3">
                <button
                  type="button"
                  className={ui.btnSecondary}
                  onClick={clearFilters}
                >
                  Limpar filtros
                </button>
              </div>
            )}
          </section>

          {loading ? (
            <div className={ui.card}>
              <p className="text-sm text-gray-600">Carregando solicitações...</p>
            </div>
          ) : filteredRequests.length === 0 ? (
            <div className={`${ui.card} py-10 text-center`}>
              <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                Nenhuma solicitação encontrada.
              </p>
              <p className="mt-1 text-sm text-gray-600">
                {hasFilters
                  ? "Tente ajustar os filtros para encontrar mais resultados."
                  : tab === "mine"
                    ? "Você ainda não publicou nenhuma solicitação."
                    : "Não há solicitações abertas no momento."}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {hasFilters && (
                  <button
                    type="button"
                    className={ui.btnSecondary}
                    onClick={clearFilters}
                  >
                    Limpar filtros
                  </button>
                )}
                {user?.hasCustomerProfile && (
                  <button
                    type="button"
                    className={ui.btnPrimary}
                    onClick={() => setTab("new")}
                  >
                    Publicar solicitação
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="grid gap-4">
              {filteredRequests.map((req) => (
                <article key={req.id} className={ui.listItem}>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                        {req.title}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                        {req.categoryName && (
                          <span className={`${ui.badge} gap-1`}>
                            <Tag size={12} />
                            {req.categoryName}
                          </span>
                        )}
                        {req.specialtyName && (
                          <span className={ui.badge}>{req.specialtyName}</span>
                        )}
                        <span className={`${ui.badge} gap-1`}>
                          <MessageSquare size={12} />
                          {formatProposalCount(req.proposalCount)}
                        </span>
                      </div>
                    </div>

                    <span className={badgeServiceRequestStatus(req.status)}>
                      {labelServiceRequestStatus(req.status)}
                    </span>
                  </div>

                  <p className="text-sm text-zinc-700 dark:text-zinc-300">{req.description}</p>

                  <p className="inline-flex items-center gap-1 text-xs text-gray-500">
                    <MapPin size={13} className="text-gray-400" />
                    {req.city} - {req.state}
                    {req.neighborhood ? ` • ${req.neighborhood}` : ""}
                  </p>

                  <div className="pt-1">
                    <Link
                      href={`/solicitacoes/${req.id}`}
                      className={ui.btnSecondary}
                    >
                      Ver detalhes e propostas
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
}

export default function SolicitacoesPage() {
  return (
    <Suspense
      fallback={
        <main className={ui.page}>
          <p className="text-sm text-gray-600">Carregando solicitações...</p>
        </main>
      }
    >
      <SolicitacoesContent />
    </Suspense>
  );
}
