"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";

function BrandMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="1"
        y="1"
        width="26"
        height="26"
        rx="7"
        className="fill-copper-600/15 stroke-copper-500/60"
        strokeWidth="1.5"
      />
      <path
        d="M7 14.5L14 8.5L21 14.5"
        className="stroke-copper-500 dark:stroke-copper-400"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 14.5V19.5H18V14.5"
        className="stroke-zinc-800 dark:stroke-zinc-100"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="14"
        cy="17"
        r="1.35"
        className="fill-blueprint-600 dark:fill-blueprint-400"
      />
    </svg>
  );
}

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    router.push("/");
  };

  const navLinks = isAuthenticated
    ? [
        { href: "/painel", label: "Painel" },
        { href: "/prestadores", label: "Prestadores" },
        { href: "/solicitacoes", label: "Solicitações" },
        { href: "/contratos", label: "Contratos" },
        { href: "/empresas", label: "Empresas" },
        { href: "/notificacoes", label: "Notificações" },
        ...(user?.platformRole === "PLATFORM_ADMIN"
          ? [{ href: "/admin", label: "Catálogo" }]
          : []),
      ]
    : [
        { href: "/", label: "Início" },
        { href: "/#diferenciais", label: "Diferenciais" },
        { href: "/#como-funciona", label: "Como funciona" },
        { href: "/prestadores", label: "Prestadores" },
        { href: "/solicitacoes", label: "Solicitações" },
      ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        scrolled
          ? "border-b border-stone-200 bg-stone-50/90 shadow-sm backdrop-blur-md dark:border-obsidian-800 dark:bg-obsidian-950/90"
          : "border-b border-stone-200/70 bg-stone-50/80 backdrop-blur-md dark:border-obsidian-900 dark:bg-obsidian-950/80"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-display text-lg tracking-tight text-zinc-950 dark:text-zinc-50"
        >
          <BrandMark />
          <span>
            CASA
            <span className="font-bold text-copper-600 dark:text-copper-400">
              CERTA
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Navegação principal"
        >
          {navLinks.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : !item.href.includes("#") && pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-stone-200/80 text-zinc-950 dark:bg-obsidian-850 dark:text-zinc-50"
                    : "text-zinc-600 hover:bg-stone-200/50 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-obsidian-900 dark:hover:text-zinc-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Alternar para tema claro"
                : "Alternar para tema escuro"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-300 bg-white text-zinc-700 transition-colors hover:bg-stone-100 dark:border-obsidian-800 dark:bg-obsidian-900 dark:text-zinc-300 dark:hover:border-obsidian-700 dark:hover:bg-obsidian-850"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {isAuthenticated ? (
            <>
              <Link
                href="/painel"
                className="px-2 text-sm font-semibold text-zinc-800 hover:text-copper-600 dark:text-zinc-200 dark:hover:text-copper-400"
              >
                {user?.fullName?.split(" ")[0] || "Conta"}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg border border-stone-300 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-zinc-800 transition-colors hover:bg-stone-100 dark:border-obsidian-700 dark:text-zinc-200 dark:hover:bg-obsidian-850"
              >
                Sair
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
              >
                Entrar
              </Link>
              <Link
                href="/cadastro"
                className="rounded-lg bg-copper-600 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-sm shadow-copper-600/20 transition-colors hover:bg-copper-500"
              >
                Criar conta
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Alternar para tema claro"
                : "Alternar para tema escuro"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-300 bg-white text-zinc-700 dark:border-obsidian-800 dark:bg-obsidian-900 dark:text-zinc-300"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg p-2 text-zinc-800 hover:bg-stone-200/70 dark:text-zinc-200 dark:hover:bg-obsidian-900"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Abrir menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-stone-200 bg-stone-50 px-4 py-4 dark:border-obsidian-800 dark:bg-obsidian-950 md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-800 hover:bg-stone-200/60 dark:text-zinc-200 dark:hover:bg-obsidian-900"
              >
                {item.label}
              </Link>
            ))}
            <hr className="my-2 border-stone-200 dark:border-obsidian-800" />
            {isAuthenticated ? (
              <button
                type="button"
                onClick={handleLogout}
                className="w-full rounded-lg border border-stone-300 px-4 py-2 text-sm font-semibold text-zinc-900 dark:border-obsidian-700 dark:text-zinc-100"
              >
                Sair
              </button>
            ) : (
              <div className="flex gap-2">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-lg border border-stone-300 px-4 py-2 text-center text-sm font-semibold text-zinc-900 dark:border-obsidian-700 dark:text-zinc-100"
                >
                  Entrar
                </Link>
                <Link
                  href="/cadastro"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-lg bg-copper-600 px-4 py-2 text-center text-sm font-semibold text-white"
                >
                  Criar conta
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
