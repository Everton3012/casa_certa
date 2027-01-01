export const ui = {
  page: "mx-auto max-w-6xl px-4 pb-16 pt-24 sm:px-6 lg:px-8",
  authCard:
    "mx-auto max-w-md rounded-2xl border border-stone-200 bg-white p-7 shadow-sm dark:border-obsidian-800 dark:bg-obsidian-900 dark:shadow-2xl dark:shadow-black/50",
  card: "rounded-2xl border border-stone-200 bg-white p-5 shadow-xs dark:border-obsidian-800 dark:bg-obsidian-900 dark:shadow-lg dark:shadow-black/25",
  listItem:
    "rounded-xl border border-stone-200 bg-white p-4 shadow-xs flex flex-col gap-2.5 transition-colors hover:border-stone-300 dark:border-obsidian-800 dark:bg-obsidian-900 dark:hover:border-obsidian-700",
  title:
    "font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50",
  subtitle: "mt-1 text-sm text-zinc-600 dark:text-zinc-400",
  sectionTitle:
    "font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50 mb-3",
  meta: "text-xs text-zinc-500 dark:text-zinc-400",
  label: "block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5",
  input:
    "w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors focus:border-copper-500 focus:outline-none focus:ring-2 focus:ring-copper-500/30 dark:border-obsidian-700 dark:bg-obsidian-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-copper-400",
  textarea:
    "w-full min-h-24 resize-y rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors focus:border-copper-500 focus:outline-none focus:ring-2 focus:ring-copper-500/30 dark:border-obsidian-700 dark:bg-obsidian-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-copper-400",
  btnPrimary:
    "inline-flex items-center justify-center rounded-lg bg-copper-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-copper-600/20 transition-colors hover:bg-copper-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian-950 disabled:cursor-not-allowed disabled:opacity-50",
  btnSecondary:
    "inline-flex items-center justify-center rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 transition-colors hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 disabled:cursor-not-allowed disabled:opacity-50 dark:border-obsidian-700 dark:bg-obsidian-850 dark:text-zinc-100 dark:hover:border-obsidian-700 dark:hover:bg-obsidian-800",
  btnDanger:
    "inline-flex items-center justify-center rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-300 dark:hover:bg-red-500/25",
  alertError:
    "mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-200",
  alertSuccess:
    "mb-4 rounded-xl border border-blueprint-500/30 bg-blueprint-500/10 px-4 py-3 text-sm text-blueprint-700 dark:border-blueprint-400/30 dark:bg-blueprint-500/15 dark:text-blueprint-300",
  alertWarning:
    "mb-4 rounded-xl border border-copper-500/30 bg-copper-500/10 px-4 py-3 text-sm text-copper-700 dark:border-copper-400/30 dark:bg-copper-500/15 dark:text-copper-300",
  fieldError: "mt-1 block text-xs text-red-600 dark:text-red-400",
  badge:
    "inline-flex items-center rounded-full border border-stone-200 bg-stone-100 px-2.5 py-0.5 text-xs font-semibold text-zinc-700 dark:border-obsidian-700 dark:bg-obsidian-850 dark:text-zinc-300",
  badgeSuccess:
    "inline-flex items-center rounded-full border border-blueprint-600/25 bg-blueprint-500/10 px-2.5 py-0.5 text-xs font-semibold text-blueprint-700 dark:border-blueprint-400/30 dark:bg-blueprint-500/15 dark:text-blueprint-300",
  badgeWarning:
    "inline-flex items-center rounded-full border border-copper-600/25 bg-copper-500/10 px-2.5 py-0.5 text-xs font-semibold text-copper-700 dark:border-copper-400/30 dark:bg-copper-500/15 dark:text-copper-300",
  badgeDanger:
    "inline-flex items-center rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-300",
  tabBtn:
    "rounded-lg px-3.5 py-2 text-sm font-semibold text-zinc-600 transition-colors hover:bg-stone-100 dark:text-zinc-400 dark:hover:bg-obsidian-850 dark:hover:text-zinc-100",
  tabActive:
    "rounded-lg bg-copper-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm shadow-copper-600/20",
} as const;
