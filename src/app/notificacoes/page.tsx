"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { notificationsApi, ApiClientError } from "@/lib/api";
import { NotificationResponse } from "@/types/api";
import { ui } from "@/components/ui/styles";

export default function NotificacoesPage() {
  const { isAuthenticated } = useAuth();
  const [items, setItems] = useState<NotificationResponse[]>([]);
  const [error, setError] = useState<string | null>(null);

  const loadNotifications = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const data = await notificationsApi.list();
      setItems(data);
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : "Erro ao carregar notificações."
      );
    }
  }, [isAuthenticated]);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const handleMarkRead = async (id: string) => {
    setError(null);
    try {
      await notificationsApi.markRead(id);
      setItems((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n))
      );
    } catch (err) {
      setError(
        err instanceof ApiClientError
          ? err.message
          : "Erro ao marcar notificação."
      );
    }
  };

  if (!isAuthenticated) {
    return (
      <main className={ui.page}>
        <div className={ui.card}>
          <h1 className={`${ui.title} mb-3`}>Notificações</h1>
          <Link href="/login" className={ui.btnPrimary}>Entrar</Link>
        </div>
      </main>
    );
  }

  return (
    <main className={ui.page}>
      <h1 className={`${ui.title} mb-5`}>Notificações</h1>
      {error && <div className={ui.alertError}>{error}</div>}

      <div className="grid gap-3">
        {items.length === 0 ? (
          <div className={ui.card}>
            <p className={ui.meta}>Nenhuma notificação no momento.</p>
          </div>
        ) : (
          items.map((n) => (
            <article key={n.id} className={ui.listItem}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <strong className="text-sm text-zinc-950 dark:text-zinc-50">
                  {n.title || "Notificação"}
                </strong>
                <span className={n.read ? ui.badge : ui.badgeWarning}>
                  {n.read ? "Lida" : "Não lida"}
                </span>
              </div>
              <p className="text-sm text-zinc-700 dark:text-zinc-300">{n.message}</p>
              {!n.read && (
                <div className="pt-1">
                  <button
                    type="button"
                    className={ui.btnSecondary}
                    onClick={() => handleMarkRead(n.id)}
                  >
                    Marcar como lida
                  </button>
                </div>
              )}
            </article>
          ))
        )}
      </div>
    </main>
  );
}
