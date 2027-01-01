import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Hammer,
  History,
  Layers,
  Paintbrush,
  Scale,
  ShieldCheck,
  Star,
  UserCheck,
  Users,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";
import { HomeProps } from "@/utils/types/home.type";
import LinkWhats from "../components/Link";

const DIFFERENTIALS = [
  {
    icon: Building2,
    tag: "Exclusivo Casa Certa",
    title: "Empresas com equipe gerenciada e técnico nomeado",
    description:
      "Empresas cadastram CNPJ, convidam funcionários com cargos (Proprietário, Supervisor, Técnico) e atribuem oficialmente quem vai à sua casa — com substituição justificada e histórico preservado.",
    span: "lg:col-span-2",
  },
  {
    icon: Scale,
    tag: "Sem leilão de contatos",
    title: "Propostas fechadas, não venda de telefone",
    description:
      "Nenhum profissional paga créditos só para descobrir seu WhatsApp. Você recebe propostas estruturadas com escopo, valor fechado e prazo em dias; ao aceitar uma, as demais são encerradas automaticamente.",
    span: "",
  },
  {
    icon: Star,
    tag: "Reputação cirúrgica",
    title: "Avalie a empresa ou o profissional que executou",
    description:
      "Avaliações só são liberadas em contratos concluídos e permitem escolher entre avaliar a empresa/autônomo ou exatamente o funcionário alocado no serviço.",
    span: "",
  },
  {
    icon: Layers,
    tag: "Conta única",
    title: "Um cadastro para contratar, prestar e gerir empresas",
    description:
      "Atue como Cliente na sua residência, como Profissional Autônomo na sua especialidade e como membro de uma ou mais Empresas sem criar múltiplas contas.",
    span: "",
  },
  {
    icon: History,
    tag: "Rastreabilidade total",
    title: "Linha do tempo preservada do pedido à entrega",
    description:
      "Alterações de escopo, recusas, atribuições de equipe e avanços de status ficam registrados no histórico — garantindo segurança jurídica e clareza para todos os lados.",
    span: "",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Publique o escopo real",
    description:
      "Escolha categoria, especialidade, endereço/bairro e descreva o problema com clareza. Edite livremente enquanto a solicitação estiver aberta.",
  },
  {
    number: "02",
    title: "Compare propostas lado a lado",
    description:
      "Veja valor fechado, prazo estimado e se o prestador atua como autônomo ou empresa verificada. Sem ligações invasivas nem pressa.",
  },
  {
    number: "03",
    title: "Contrate e acompanhe a execução",
    description:
      "Com um clique a proposta vira contrato. Acompanhe o técnico atribuído e o avanço visual de Ativo até Concluído.",
  },
  {
    number: "04",
    title: "Avalie quem realmente entregou",
    description:
      "Serviço finalizado? Registre nota de 1 a 5 e comentário direcionado ao prestador ou ao funcionário participante.",
  },
];

const AUDIENCES = [
  {
    icon: UserCheck,
    eyebrow: "Para Moradores & Síndicos",
    title: "Contrate sem adivinhar quem entra na sua casa",
    points: [
      "Publicação gratuita de solicitações",
      "Comparação limpa de valores e prazos",
      "Saiba exatamente qual técnico foi alocado",
    ],
    ctaLabel: "Publicar solicitação",
    ctaHref: "/solicitacoes?tab=new",
    highlight: false,
  },
  {
    icon: Wrench,
    eyebrow: "Para Profissionais Autônomos",
    title: "Valorize seu ofício com propostas profissionais",
    points: [
      "Sem pagar por leads frios ou contatos repetidos",
      "Destaque suas especialidades e raio de atendimento",
      "Construa reputação verificada contrato a contrato",
    ],
    ctaLabel: "Criar perfil profissional",
    ctaHref: "/cadastro",
    highlight: true,
  },
  {
    icon: Users,
    eyebrow: "Para Empresas de Serviços",
    title: "Controle comercial e operacional em um só painel",
    points: [
      "Permissões granulares por cargo e overrides (RBAC)",
      "Envio de propostas sob titularidade do CNPJ",
      "Alocação e substituição rastreável de funcionários",
    ],
    ctaLabel: "Cadastrar minha empresa",
    ctaHref: "/empresas",
    highlight: false,
  },
];

const CORE_AREAS = [
  { icon: Zap, name: "Elétrica & Quadros", desc: "Disjuntores, fiação, tomadas, iluminação e laudos." },
  { icon: Wrench, name: "Hidráulica & Vazamentos", desc: "Reparos, encanamento, registros, bombas e caixas d'água." },
  { icon: Paintbrush, name: "Pintura & Acabamento", desc: "Pintura interna/externa, massa corrida, textura e gesso." },
  { icon: Hammer, name: "Reformas & Alvenaria", desc: "Pisos, revestimentos, drywall, telhados e pequenas obras." },
  { icon: Wind, name: "Climatização & Ar", desc: "Instalação, higienização e manutenção preventiva." },
  { icon: ClipboardCheck, name: "Marcenaria & Montagem", desc: "Móveis planejados, portas, ajustes e instalações." },
];

export const Services = ({ object }: HomeProps) => {
  const cmsServices = object?.metadata?.services ?? [];

  return (
    <div id="contato" className="space-y-24 py-20">
      {/* 1. Diferenciais Competitivos (Bento Grid) */}
      <section id="diferenciais" className="space-y-8">
        <div className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-copper-600/30 bg-copper-500/10 px-3.5 py-1 text-xs font-semibold text-copper-700 dark:border-copper-400/30 dark:text-copper-300">
            <ShieldCheck size={13} />
            Por que o Casa Certa é diferente
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
            Estrutura de plataforma profissional, pensada para o mundo físico da
            sua casa.
          </h2>
          <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            Reunimos a agilidade de encontrar especialistas online com o rigor
            que serviços presenciais exigem: titularidade clara, controle de
            equipe e histórico auditável.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {DIFFERENTIALS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className={`group rounded-2xl border border-stone-200 bg-white p-6 transition-all hover:border-copper-500/40 dark:border-obsidian-800 dark:bg-obsidian-900 dark:hover:border-copper-500/40 ${item.span}`}
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-copper-500/25 bg-copper-500/10 text-copper-600 dark:text-copper-400">
                    <Icon size={20} />
                  </span>
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-blueprint-700 dark:text-blueprint-400">
                    {item.tag}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* 2. Como funciona (4 Passos) */}
      <section
        id="como-funciona"
        className="rounded-3xl border border-stone-200 bg-white p-8 dark:border-obsidian-800 dark:bg-obsidian-900 sm:p-10"
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-copper-600 dark:text-copper-400">
              Passo a passo
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
              Do problema ao serviço concluído em 4 etapas claras
            </h2>
          </div>
          <Link
            href="/solicitacoes?tab=new"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-copper-600 hover:text-copper-500 dark:text-copper-400"
          >
            Começar agora
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="relative rounded-2xl border border-stone-200/90 bg-stone-50/70 p-5 dark:border-obsidian-800 dark:bg-obsidian-950/70"
            >
              <span className="font-mono text-2xl font-bold text-copper-600/80 dark:text-copper-400/90">
                {step.number}
              </span>
              <h3 className="mt-3 font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Para quem é (3 perfis da conta única) */}
      <section className="space-y-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-blueprint-700 dark:text-blueprint-400">
            Ecossistema multi-perfil
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            Feito para quem precisa resolver — e para quem faz bem feito
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {AUDIENCES.map((aud) => {
            const Icon = aud.icon;
            return (
              <div
                key={aud.title}
                className={`flex flex-col justify-between rounded-2xl border p-6 transition-all ${
                  aud.highlight
                    ? "border-copper-500/50 bg-gradient-to-b from-copper-500/10 to-white dark:from-copper-500/15 dark:to-obsidian-900"
                    : "border-stone-200 bg-white dark:border-obsidian-800 dark:bg-obsidian-900"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-obsidian-950/5 text-copper-600 dark:bg-obsidian-850 dark:text-copper-400">
                      <Icon size={18} />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      {aud.eyebrow}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                    {aud.title}
                  </h3>

                  <ul className="space-y-2.5 pt-1 text-sm text-zinc-600 dark:text-zinc-300">
                    {aud.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-blueprint-600 dark:text-blueprint-400"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4">
                  <Link
                    href={aud.ctaHref}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                      aud.highlight
                        ? "bg-copper-600 text-white hover:bg-copper-500"
                        : "border border-stone-300 bg-stone-50 text-zinc-900 hover:bg-stone-100 dark:border-obsidian-700 dark:bg-obsidian-850 dark:text-zinc-100 dark:hover:bg-obsidian-800"
                    }`}
                  >
                    {aud.ctaLabel}
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Áreas e Especialidades */}
      <section id="servicos" className="space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-copper-600 dark:text-copper-400">
              Áreas de atuação
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
              Quais especialistas você encontra no Casa Certa?
            </h2>
          </div>
          <Link
            href="/prestadores"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blueprint-700 hover:text-blueprint-600 dark:text-blueprint-400"
          >
            Ver catálogo completo
            <ArrowRight size={15} />
          </Link>
        </div>

        {cmsServices.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cmsServices.map((service) => (
              <article
                key={service.description}
                className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs transition-all hover:border-copper-500/40 dark:border-obsidian-800 dark:bg-obsidian-900"
              >
                <div className="relative aspect-square w-full bg-stone-100 dark:bg-obsidian-850">
                  <Image
                    className="object-cover"
                    src={service.image.url}
                    alt={service.description}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <p className="p-4 text-center text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_AREAS.map((area) => {
              const Icon = area.icon;
              return (
                <Link
                  key={area.name}
                  href="/prestadores"
                  className="group flex items-start gap-4 rounded-2xl border border-stone-200 bg-white p-5 transition-all hover:border-copper-500/40 dark:border-obsidian-800 dark:bg-obsidian-900 dark:hover:border-copper-500/40"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-stone-100 text-copper-600 transition-colors group-hover:bg-copper-600 group-hover:text-white dark:bg-obsidian-850 dark:text-copper-400">
                    <Icon size={19} />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
                      {area.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {area.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* 5. Banner CTA Final */}
      <section className="relative overflow-hidden rounded-3xl border border-copper-500/30 bg-obsidian-900 px-6 py-12 text-center text-white sm:px-12">
        <div className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto max-w-2xl space-y-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blueprint-400/30 bg-blueprint-500/15 px-3 py-1 text-xs font-semibold text-blueprint-300">
            <FileCheck2 size={14} />
            Comece em menos de 2 minutos
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-4xl">
            Pronto para contratar com transparência ou fechar novos contratos?
          </h2>
          <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
            Crie sua conta gratuita agora mesmo ou fale com nossa equipe para
            tirar dúvidas sobre o cadastro empresarial.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/cadastro"
              className="inline-flex items-center gap-2 rounded-xl bg-copper-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-copper-500"
            >
              Criar minha conta
              <ArrowRight size={16} />
            </Link>
            <LinkWhats />
          </div>
        </div>
      </section>
    </div>
  );
};
