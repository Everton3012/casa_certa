"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { ApiClientError } from "@/lib/api";
import { ui } from "@/components/ui/styles";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setSubmitting(true);

    try {
      await login({ email, password });
      router.push("/painel");
    } catch (err) {
      if (err instanceof ApiClientError) {
        setError(err.message);
        setFieldErrors(err.fieldErrors || {});
      } else {
        setError("Não foi possível realizar o login.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className={ui.page}>
      <div className={ui.authCard}>
        <h1 className={ui.title}>Entrar</h1>
        <p className={`${ui.subtitle} mb-5`}>
          Acesse sua conta única do Casa Certa.
        </p>

        {error && <div className={ui.alertError}>{error}</div>}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className={ui.label}>E-mail</label>
            <input
              id="email"
              type="email"
              required
              className={ui.input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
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
              placeholder="Digite sua senha"
            />
            {fieldErrors.password && (
              <span className={ui.fieldError}>{fieldErrors.password}</span>
            )}
          </div>

          <button
            type="submit"
            className={`${ui.btnPrimary} w-full`}
            disabled={submitting}
          >
            {submitting ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <div className="mt-5 flex flex-col gap-2 text-center text-sm">
          <Link href="/recuperar-senha" className="font-semibold text-copper-600 underline dark:text-copper-400">
            Esqueci minha senha
          </Link>
          <Link href="/cadastro" className="font-semibold text-copper-600 underline dark:text-copper-400">
            Não tem conta? Criar conta
          </Link>
        </div>
      </div>
    </main>
  );
}
