"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { ApiClientError } from "@/lib/api";
import { ui } from "@/components/ui/styles";

export default function CadastroPage() {
  const router = useRouter();
  const { register } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [createCustomerProfile, setCreateCustomerProfile] = useState(true);
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setSubmitting(true);

    try {
      await register({
        fullName,
        email,
        password,
        phone: phone || undefined,
        createCustomerProfile,
        city: city || undefined,
        state: state ? state.toUpperCase() : undefined,
      });
      router.push("/painel");
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message);
        setFieldErrors(err.fieldErrors || {});
      } else {
        setError("Não foi possível concluir o cadastro.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className={ui.page}>
      <div className={ui.authCard}>
        <h1 className={ui.title}>Criar conta</h1>
        <p className={`${ui.subtitle} mb-5`}>
          Com uma única conta você pode atuar como cliente, profissional avulso
          e membro de empresas.
        </p>

        {error && <div className={ui.alertError}>{error}</div>}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="fullName" className={ui.label}>Nome completo</label>
            <input
              id="fullName"
              required
              className={ui.input}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Maria Silva"
            />
            {fieldErrors.fullName && (
              <span className={ui.fieldError}>{fieldErrors.fullName}</span>
            )}
          </div>

          <div>
            <label htmlFor="email" className={ui.label}>E-mail</label>
            <input
              id="email"
              type="email"
              required
              className={ui.input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="maria@exemplo.com"
            />
            {fieldErrors.email && (
              <span className={ui.fieldError}>{fieldErrors.email}</span>
            )}
          </div>

          <div>
            <label htmlFor="password" className={ui.label}>Senha</label>
            <input
              id="password"
              type="password"
              required
              className={ui.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Crie uma senha forte"
            />
            {fieldErrors.password && (
              <span className={ui.fieldError}>{fieldErrors.password}</span>
            )}
          </div>

          <div>
            <label htmlFor="phone" className={ui.label}>Telefone</label>
            <input
              id="phone"
              className={ui.input}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="11999990000"
            />
            {fieldErrors.phone && (
              <span className={ui.fieldError}>{fieldErrors.phone}</span>
            )}
          </div>

          <label className="flex items-center gap-2 text-sm text-zinc-800 dark:text-zinc-200">
            <input
              type="checkbox"
              className="rounded border-stone-300 accent-copper-600 dark:border-obsidian-700"
              checked={createCustomerProfile}
              onChange={(e) => setCreateCustomerProfile(e.target.checked)}
            />
            Ativar perfil de cliente agora
          </label>

          {createCustomerProfile && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="city" className={ui.label}>Cidade</label>
                <input
                  id="city"
                  className={ui.input}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="São Paulo"
                />
              </div>
              <div>
                <label htmlFor="state" className={ui.label}>UF</label>
                <input
                  id="state"
                  maxLength={2}
                  className={ui.input}
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  placeholder="SP"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            className={`${ui.btnPrimary} w-full`}
            disabled={submitting}
          >
            {submitting ? "Criando conta..." : "Criar conta"}
          </button>
        </form>

        <div className="mt-5 text-center text-sm">
          <Link href="/login" className="font-semibold text-copper-600 underline dark:text-copper-400">
            Já tenho conta
          </Link>
        </div>
      </div>
    </main>
  );
}
