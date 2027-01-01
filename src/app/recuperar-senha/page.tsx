"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { authApi, ApiClientError } from "@/lib/api";
import { ui } from "@/components/ui/styles";

export default function RecuperarSenhaPage() {
  const [step, setStep] = useState<"forgot" | "reset">("forgot");
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleForgot = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setSubmitting(true);
    try {
      await authApi.forgotPassword({ email });
      setMessage(
        "Se o e-mail estiver cadastrado, enviamos instruções com o token de recuperação."
      );
      setStep("reset");
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : "Erro ao solicitar recuperação."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setSubmitting(true);
    try {
      await authApi.resetPassword({ token, newPassword });
      setMessage("Senha redefinida com sucesso! Você já pode entrar.");
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : "Erro ao redefinir senha."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className={ui.page}>
      <div className={ui.authCard}>
        <h1 className={ui.title}>Recuperar senha</h1>
        <p className={`${ui.subtitle} mb-4`}>
          Solicite um token de recuperação ou defina sua nova senha.
        </p>

        <div className="mb-4 flex gap-2 border-b border-stone-200 pb-2 dark:border-obsidian-800">
          <button
            type="button"
            className={step === "forgot" ? ui.tabActive : ui.tabBtn}
            onClick={() => setStep("forgot")}
          >
            Solicitar token
          </button>
          <button
            type="button"
            className={step === "reset" ? ui.tabActive : ui.tabBtn}
            onClick={() => setStep("reset")}
          >
            Redefinir senha
          </button>
        </div>

        {error && <div className={ui.alertError}>{error}</div>}
        {message && <div className={ui.alertSuccess}>{message}</div>}

        {step === "forgot" ? (
          <form className="space-y-4" onSubmit={handleForgot}>
            <div>
              <label htmlFor="email" className={ui.label}>E-mail da conta</label>
              <input
                id="email"
                type="email"
                required
                className={ui.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
              />
            </div>
            <button
              type="submit"
              className={`${ui.btnPrimary} w-full`}
              disabled={submitting}
            >
              {submitting ? "Enviando..." : "Enviar token"}
            </button>
          </form>
        ) : (
          <form className="space-y-4" onSubmit={handleReset}>
            <div>
              <label htmlFor="token" className={ui.label}>Token de recuperação</label>
              <input
                id="token"
                required
                className={ui.input}
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Cole o token recebido"
              />
            </div>
            <div>
              <label htmlFor="newPassword" className={ui.label}>Nova senha</label>
              <input
                id="newPassword"
                type="password"
                required
                className={ui.input}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Digite a nova senha"
              />
            </div>
            <button
              type="submit"
              className={`${ui.btnPrimary} w-full`}
              disabled={submitting}
            >
              {submitting ? "Salvando..." : "Redefinir senha"}
            </button>
          </form>
        )}

        <div className="mt-5 text-center text-sm">
          <Link href="/login" className="font-semibold text-copper-600 underline dark:text-copper-400">
            Voltar para login
          </Link>
        </div>
      </div>
    </main>
  );
}
