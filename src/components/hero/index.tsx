import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Star,
  UserCheck,
} from "lucide-react";

interface HeroProps {
  heading: string;
  bannerUrl?: string;
}

export const Hero = ({ heading }: HeroProps) => {
  return (
    <section className="relative mt-16 overflow-hidden border-b border-stone-200 bg-obsidian-950 text-zinc-100 dark:border-obsidian-800">
      {/* Textura de planta arquitetônica + brilho cobre quente e teal sutil */}
      <div className="bg-blueprint-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-copper-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-blueprint-500/15 blur-3xl" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
        {/* Coluna de proposta de valor */}
        <div className="space-y-6 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-copper-500/35 bg-copper-500/10 px-4 py-1.5 text-xs font-semibold text-copper-300">
            <ShieldCheck size={14} className="text-copper-400" />
            Obras, manutenção e reformas • Autônomos &amp; Empresas verificadas
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
            {heading}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            Diferente de classificados comuns ou leilões de menor preço, o{" "}
            <strong className="font-semibold text-white">Casa Certa</strong>{" "}
            estrutura todo o ciclo do serviço: você descreve o escopo, compara
            propostas fechadas de especialistas autônomos ou empresas com equipe
            gerenciada, acompanha quem vai executar na sua casa e avalia com
            base em contrato real.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/solicitacoes?tab=new"
              className="inline-flex items-center gap-2 rounded-xl bg-copper-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-copper-600/25 transition-colors hover:bg-copper-500"
            >
              Publicar solicitação gratuita
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/prestadores"
              className="rounded-xl border border-obsidian-700 bg-obsidian-900/90 px-6 py-3.5 text-sm font-semibold text-zinc-100 transition-colors hover:border-copper-500/50 hover:bg-obsidian-850"
            >
              Explorar prestadores
            </Link>
          </div>

          {/* Barra de garantias reais da arquitetura */}
          <div className="grid grid-cols-2 gap-3 pt-4 text-xs text-zinc-400 sm:grid-cols-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={14} className="shrink-0 text-blueprint-400" />
              <span>Conta única multi-perfil</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={14} className="shrink-0 text-blueprint-400" />
              <span>Propostas com valor e prazo</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={14} className="shrink-0 text-blueprint-400" />
              <span>Técnico atribuído no contrato</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={14} className="shrink-0 text-blueprint-400" />
              <span>Avaliação só após conclusão</span>
            </div>
          </div>
        </div>

        {/* Coluna direita: Preview arquitetônico do fluxo de contrato */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-obsidian-800 bg-obsidian-900/95 p-5 shadow-2xl shadow-black/60 backdrop-blur">
            <div className="flex items-start justify-between gap-2 border-b border-obsidian-800 pb-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-copper-400">
                  Fluxo Casa Certa • Exemplo real
                </span>
                <h2 className="mt-1 font-display text-base font-bold text-white">
                  Revisão de quadro elétrico + DR
                </h2>
                <p className="mt-0.5 text-xs text-zinc-400">
                  Elétrica Residencial • Pinheiros, São Paulo - SP
                </p>
              </div>
              <span className="rounded-full border border-blueprint-400/30 bg-blueprint-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-blueprint-300">
                Em andamento
              </span>
            </div>

            {/* Comparativo de propostas */}
            <div className="mt-4 space-y-2.5">
              <div className="rounded-xl border border-copper-500/40 bg-copper-500/10 p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                    <Building2 size={14} className="text-copper-400" />
                    VoltPro Engenharia Ltda
                  </span>
                  <span className="font-mono text-sm font-bold text-copper-300">
                    R$ 680,00
                  </span>
                </div>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-300">
                  <span className="inline-flex items-center gap-1">
                    <UserCheck size={12} className="text-blueprint-400" />
                    Técnico alocado: Rafael Mendes
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-zinc-400">
                    <Clock size={11} />1 dia útil
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-obsidian-800 bg-obsidian-850/70 p-3 opacity-70">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-zinc-300">
                    Carlos Silva • Profissional autônomo
                  </span>
                  <span className="font-mono text-xs text-zinc-400">
                    Encerrada automaticamente
                  </span>
                </div>
              </div>
            </div>

            {/* Mini barra de progresso */}
            <div className="mt-4 rounded-xl border border-obsidian-800 bg-obsidian-950/70 p-3.5">
              <div className="mb-2 flex items-center justify-between text-[11px]">
                <span className="font-semibold text-zinc-300">
                  Progresso auditável do contrato
                </span>
                <span className="font-mono text-blueprint-400">Etapa 2/3</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="space-y-1">
                  <div className="h-1.5 rounded-full bg-blueprint-500" />
                  <span className="block text-[10px] text-zinc-300">Ativo</span>
                </div>
                <div className="space-y-1">
                  <div className="h-1.5 rounded-full bg-copper-500" />
                  <span className="block text-[10px] font-semibold text-copper-300">
                    Em andamento
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="h-1.5 rounded-full bg-obsidian-800" />
                  <span className="block text-[10px] text-zinc-500">
                    Concluído
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-[11px] text-zinc-400">
              <span className="inline-flex items-center gap-1">
                <Star size={12} className="fill-copper-400 text-copper-400" />
                Avaliação disponível ao concluir: empresa ou técnico
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
