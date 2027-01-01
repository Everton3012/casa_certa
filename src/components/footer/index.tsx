import Link from "next/link";
import { Smartphone } from "lucide-react";

export const Footer = () => {
  return (
    <footer
      id="cadastro"
      className="mt-8 rounded-3xl border border-stone-200 bg-white p-8 dark:border-obsidian-800 dark:bg-obsidian-900 sm:p-10"
    >
      <div className="grid gap-8 md:grid-cols-3">
        <div className="space-y-3">
          <p className="font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            CASA
            <span className="text-copper-600 dark:text-copper-400">CERTA</span>
          </p>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Contratação estruturada de serviços residenciais e prediais com
            propostas fechadas, gestão de equipes e avaliações vinculadas a
            contratos reais.
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Plataforma
          </h4>
          <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            <li>
              <Link href="/prestadores" className="hover:text-copper-500">
                Catálogo de Prestadores
              </Link>
            </li>
            <li>
              <Link href="/solicitacoes" className="hover:text-copper-500">
                Solicitações Abertas
              </Link>
            </li>
            <li>
              <Link href="/empresas" className="hover:text-copper-500">
                Área Empresarial
              </Link>
            </li>
            <li>
              <Link href="/cadastro" className="hover:text-copper-500">
                Criar Conta Única
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Aplicativo em breve
          </h4>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Acompanhe propostas, equipe em campo e notificações no celular.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-100 px-4 py-2 text-xs font-semibold text-zinc-800 dark:border-obsidian-700 dark:bg-obsidian-850 dark:text-zinc-200">
              <Smartphone size={15} className="text-copper-500" />
              Google Play
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-100 px-4 py-2 text-xs font-semibold text-zinc-800 dark:border-obsidian-700 dark:bg-obsidian-850 dark:text-zinc-200">
              <Smartphone size={15} className="text-copper-500" />
              App Store
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
