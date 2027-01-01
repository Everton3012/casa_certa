"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { FolderPlus, Layers, ShieldAlert } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { catalogApi, ApiClientError } from "@/lib/api";
import { ServiceCategory, ServiceSpecialty } from "@/types/api";
import { ui } from "@/components/ui/styles";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function AdminCatalogPage() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [specialties, setSpecialties] = useState<ServiceSpecialty[]>([]);

  const [catName, setCatName] = useState("");
  const [catSlug, setCatSlug] = useState("");
  const [catDesc, setCatDesc] = useState("");

  const [specCategoryId, setSpecCategoryId] = useState("");
  const [specName, setSpecName] = useState("");
  const [specDesc, setSpecDesc] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const loadCatalog = useCallback(async () => {
    try {
      const [cats, specs] = await Promise.all([
        catalogApi.listCategories().catch(() => []),
        catalogApi.listSpecialties().catch(() => []),
      ]);
      setCategories(Array.isArray(cats) ? cats : []);
      setSpecialties(Array.isArray(specs) ? specs : []);
    } catch {
      setCategories([]);
      setSpecialties([]);
    }
  }, []);

  useEffect(() => {
    loadCatalog();
  }, [loadCatalog]);

  if (isLoading) {
    return (
      <main className={ui.page}>
        <p className={ui.subtitle}>Carregando permissões...</p>
      </main>
    );
  }

  if (!isAuthenticated || user?.platformRole !== "PLATFORM_ADMIN") {
    return (
      <main className={ui.page}>
        <div className={`${ui.card} space-y-3`}>
          <div className="flex items-center gap-2 text-copper-500">
            <ShieldAlert size={20} />
            <h1 className={ui.title}>Acesso restrito</h1>
          </div>
          <p className={ui.subtitle}>
            Apenas administradores da plataforma podem cadastrar categorias e
            especialidades.
          </p>
          <Link href="/painel" className={ui.btnSecondary}>
            Voltar ao painel
          </Link>
        </div>
      </main>
    );
  }

  const handleCreateCategory = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setFeedback(null);
    setSubmitting(true);
    try {
      await catalogApi.createCategory({
        name: catName,
        slug: catSlug || slugify(catName),
        description: catDesc || undefined,
      });
      setCatName("");
      setCatSlug("");
      setCatDesc("");
      setFeedback("Categoria cadastrada com sucesso!");
      await loadCatalog();
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : "Não foi possível criar a categoria."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCreateSpecialty = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setFeedback(null);
    setSubmitting(true);
    try {
      await catalogApi.createSpecialty({
        categoryId: specCategoryId,
        name: specName,
        description: specDesc || undefined,
      });
      setSpecName("");
      setSpecDesc("");
      setFeedback("Especialidade cadastrada com sucesso!");
      await loadCatalog();
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : "Não foi possível criar a especialidade."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className={ui.page}>
      <div className="mb-6">
        <h1 className={ui.title}>Administração do Catálogo</h1>
        <p className={ui.subtitle}>
          Cadastre categorias e especialidades usadas em solicitações e perfis
          de prestadores.
        </p>
      </div>

      {error && <div className={ui.alertError}>{error}</div>}
      {feedback && <div className={ui.alertSuccess}>{feedback}</div>}

      <div className="grid gap-5 md:grid-cols-2">
        <section className={ui.card}>
          <div className="mb-3 flex items-center gap-2">
            <FolderPlus size={18} className="text-copper-500 dark:text-copper-400" />
            <h2 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">
              Nova Categoria
            </h2>
          </div>
          <form className="space-y-4" onSubmit={handleCreateCategory}>
            <div>
              <label htmlFor="cat-name" className={ui.label}>
                Nome
              </label>
              <input
                id="cat-name"
                required
                className={ui.input}
                value={catName}
                onChange={(e) => {
                  setCatName(e.target.value);
                  if (!catSlug) setCatSlug(slugify(e.target.value));
                }}
                placeholder="Ex.: Elétrica"
              />
            </div>
            <div>
              <label htmlFor="cat-slug" className={ui.label}>
                Identificador (slug)
              </label>
              <input
                id="cat-slug"
                required
                className={ui.input}
                value={catSlug}
                onChange={(e) => setCatSlug(slugify(e.target.value))}
                placeholder="eletrica"
              />
            </div>
            <div>
              <label htmlFor="cat-desc" className={ui.label}>
                Descrição (opcional)
              </label>
              <textarea
                id="cat-desc"
                className={ui.textarea}
                value={catDesc}
                onChange={(e) => setCatDesc(e.target.value)}
                placeholder="Serviços elétricos residenciais e comerciais."
              />
            </div>
            <button type="submit" className={ui.btnPrimary} disabled={submitting}>
              {submitting ? "Salvando..." : "Criar categoria"}
            </button>
          </form>
        </section>

        <section className={ui.card}>
          <div className="mb-3 flex items-center gap-2">
            <Layers size={18} className="text-blueprint-600 dark:text-blueprint-400" />
            <h2 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">
              Nova Especialidade
            </h2>
          </div>
          <form className="space-y-4" onSubmit={handleCreateSpecialty}>
            <div>
              <label htmlFor="spec-cat" className={ui.label}>
                Categoria
              </label>
              <select
                id="spec-cat"
                required
                className={ui.input}
                value={specCategoryId}
                onChange={(e) => setSpecCategoryId(e.target.value)}
              >
                <option value="">Selecione uma categoria...</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="spec-name" className={ui.label}>
                Nome da especialidade
              </label>
              <input
                id="spec-name"
                required
                className={ui.input}
                value={specName}
                onChange={(e) => setSpecName(e.target.value)}
                placeholder="Ex.: Troca de disjuntor"
              />
            </div>
            <div>
              <label htmlFor="spec-desc" className={ui.label}>
                Descrição (opcional)
              </label>
              <textarea
                id="spec-desc"
                className={ui.textarea}
                value={specDesc}
                onChange={(e) => setSpecDesc(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className={ui.btnPrimary}
              disabled={submitting || categories.length === 0}
            >
              {submitting ? "Salvando..." : "Criar especialidade"}
            </button>
          </form>
        </section>
      </div>

      <section className={`${ui.card} mt-6`}>
        <h2 className={ui.sectionTitle}>
          Categorias cadastradas ({categories.length})
        </h2>
        {categories.length === 0 ? (
          <p className={ui.meta}>Nenhuma categoria cadastrada ainda.</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => {
              const catSpecs = specialties.filter(
                (s) => s.categoryId === cat.id
              );
              return (
                <div key={cat.id} className={ui.listItem}>
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-sm text-zinc-950 dark:text-zinc-50">
                      {cat.name}
                    </strong>
                    <span className={cat.active ? ui.badgeSuccess : ui.badge}>
                      {cat.active ? "Ativa" : "Inativa"}
                    </span>
                  </div>
                  {cat.description && <p className={ui.meta}>{cat.description}</p>}
                  {catSpecs.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {catSpecs.map((s) => (
                        <span key={s.id} className={ui.badge}>
                          {s.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
