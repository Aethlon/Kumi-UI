import { motion, useReducedMotion } from "motion/react"

import {
  ArrowRightIcon as ArrowRight,
  ArrowUpRightIcon as ArrowUpRight,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  CircleCheckIcon,
  CircleDashedIcon,
  FolderOpenIcon,
  InboxIcon,
  LayersIcon,
  Loader2Icon,
  PlayIcon,
  RocketIcon,
  SearchIcon,
  WarningCircleIcon,
  type IconComponent,
} from "@kumi/icons"
import { Button } from "@kumi/ui/button"
import { easeSmooth } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

import { COMPONENT_CREDITS } from "../../changelog-data"
import { ContributorAvatar, githubIdFor } from "../../ContributorAvatar"
import { DEMOS, demosByCategory } from "../../demos"
import { navigate } from "../../route"
import { CopyCommand, LANDING_CONTAINER } from "./shared"

const componentCount = DEMOS.length.toLocaleString("en-US")
const familyCount = demosByCategory().length

const TOP_CONTRIBUTOR = (() => {
  const counts = new Map<string, number>()
  for (const names of Object.values(COMPONENT_CREDITS)) {
    for (const name of names) counts.set(name, (counts.get(name) ?? 0) + 1)
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "Jenithpaul"
})()

const SIDEBAR_NAV: { label: string; icon: IconComponent; badge?: string; active?: boolean }[] = [
  { label: "Inbox", icon: InboxIcon, badge: "4" },
  { label: "My issues", icon: CheckIcon },
  { label: "Triage", icon: LayersIcon, active: true },
  { label: "Cycles", icon: CalendarIcon },
  { label: "Projects", icon: FolderOpenIcon },
  { label: "Roadmap", icon: RocketIcon },
]

const SIDEBAR_FAVORITES: { label: string; icon: IconComponent }[] = [
  { label: "Launch plan", icon: RocketIcon },
  { label: "Batch progress", icon: PlayIcon },
]

const ISSUES = [
  {
    id: "KUM-482",
    title: "Tie-out — figures match the 10-Q",
    status: "done" as const,
    label: "Finance",
    priority: 3,
    initials: "AR",
  },
  {
    id: "KUM-481",
    title: "Ask engines about Q3 guidance",
    status: "running" as const,
    label: "Research",
    priority: 2,
    initials: "JM",
  },
  {
    id: "KUM-480",
    title: "Rate limited on plain-text fetch",
    status: "blocked" as const,
    label: "Infra",
    priority: 4,
    initials: "KP",
  },
  {
    id: "KUM-479",
    title: "Export usage to CSV and API",
    status: "todo" as const,
    label: "Feature",
    priority: 1,
    initials: "TS",
  },
] as const

function IssueStatusIcon({ status }: { status: (typeof ISSUES)[number]["status"] }) {
  if (status === "done")
    return <CircleCheckIcon size={16} weight="fill" aria-hidden className="shrink-0 text-rx-emerald" />
  if (status === "running")
    return (
      <Loader2Icon
        size={16}
        weight="light"
        aria-hidden
        className="shrink-0 animate-spin text-brand motion-reduce:animate-none"
      />
    )
  if (status === "blocked")
    return <WarningCircleIcon size={16} weight="fill" aria-hidden className="shrink-0 text-rx-rose" />
  return <CircleDashedIcon size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
}

function PriorityBars({ level }: { level: number }) {
  return (
    <span aria-hidden className="flex items-end gap-[2px]">
      {[0, 1, 2, 3].map((bar) => (
        <span
          key={bar}
          className={cn("w-[3px] rounded-full", bar < level ? "bg-foreground/70" : "bg-foreground/20")}
          style={{ height: `${5 + bar * 2.5}px` }}
        />
      ))}
    </span>
  )
}

export function HeroSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      aria-label="Hero"
      className="relative overflow-hidden border-b border-border/30"
      style={{
        backgroundImage:
          "radial-gradient(50% 34% at 50% 0%, rgba(255,255,255,0.04) 0%, transparent 70%), linear-gradient(to bottom, var(--muted) 0%, var(--background) 82%)",
      }}
    >
      <div className={cn(LANDING_CONTAINER, "relative pt-16 pb-20 lg:pt-28")}>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={easeSmooth}
        >
          <h1 className="max-w-2xl font-sans text-[2.4rem] leading-[1.06] font-medium tracking-[-0.035em] text-pretty text-foreground sm:text-5xl lg:text-6xl">
            The interface layer for
            <span className="font-emphasis block text-foreground">agentic software.</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed font-normal text-pretty text-muted-foreground sm:text-lg">
            {componentCount} matte components for agent consoles, node canvases and approval
            gates — semantic tokens, eased motion, keyboard-first.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <Button size="lg" onClick={() => navigate("components")} className="min-h-11 gap-2 px-5">
                Browse components
                <ArrowRight size={15} weight="light" aria-hidden />
              </Button>
              <Button
                size="lg"
                variant="secondary"
                onClick={() => navigate("installation")}
                className="min-h-11 gap-2 px-5"
              >
                Quickstart
                <ArrowUpRight size={15} weight="light" aria-hidden />
              </Button>
            </div>
            <button
              type="button"
              onClick={() => navigate("changelog")}
              className="inline-flex max-w-full min-h-9 items-center gap-2 rounded-full border border-border/60 bg-card py-1 pr-3.5 pl-1.5 text-xs font-normal text-muted-foreground outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:border-brand/50 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
            >
              <ContributorAvatar name={TOP_CONTRIBUTOR} size={20} />
              <span className="truncate">
                Shipped by <span className="text-foreground">{TOP_CONTRIBUTOR}</span>{" "}
                <span className="hidden font-dotmatrix text-[0.7rem] min-[430px]:inline">
                  @{githubIdFor(TOP_CONTRIBUTOR)}
                </span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 text-brand">
                What's new
                <ArrowRight size={12} weight="light" aria-hidden />
              </span>
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <div className="w-full max-w-sm">
              <CopyCommand command="npm install @aethlon/kumi-ui" label="Install Kumi from npm" />
            </div>
            <p className="font-dotmatrix text-xs tracking-wider text-muted-foreground tabular-nums uppercase">
              {componentCount} components · {familyCount} families · MIT · now on npm
            </p>
          </div>
        </motion.div>

        {/* Product mock: a flat app window built from real Kumi tokens */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...easeSmooth, delay: 0.12 }}
          className="relative mt-20 lg:mt-28"
        >
          <span className="sr-only">
            Preview of a project workspace built with Kumi components: sidebar navigation and an
            issues list with statuses and owners.
          </span>
          <div
            aria-hidden
            className="relative overflow-hidden rounded-2xl border border-border/40 bg-card text-left shadow-[var(--shadow-modal)]"
          >
            <div className="flex">
              <aside className="hidden w-48 shrink-0 flex-col gap-0.5 border-r border-border/25 p-3 md:flex">
                <div className="flex items-center gap-2 px-2 py-1.5">
                  <span className="grid size-6 place-items-center rounded-md bg-foreground font-dotmatrix text-[0.65rem] font-semibold text-background">
                    K
                  </span>
                  <span className="text-sm font-normal text-foreground">Aethlon</span>
                  <ChevronDownIcon size={13} weight="light" aria-hidden className="text-muted-foreground" />
                </div>
                {SIDEBAR_NAV.map((item) => (
                  <div
                    key={item.label}
                    className={cn(
                      "flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm font-normal",
                      item.active ? "bg-muted text-foreground" : "text-muted-foreground",
                    )}
                  >
                    <item.icon size={15} weight="light" aria-hidden />
                    <span className="flex-1">{item.label}</span>
                    {item.badge ? (
                      <span className="rounded-full bg-muted px-1.5 py-px font-dotmatrix text-[0.6rem] text-muted-foreground tabular-nums">
                        {item.badge}
                      </span>
                    ) : null}
                  </div>
                ))}
                <p className="px-2 pt-4 pb-1 font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
                  Favorites
                </p>
                {SIDEBAR_FAVORITES.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm font-normal text-muted-foreground"
                  >
                    <item.icon size={15} weight="light" aria-hidden />
                    <span className="truncate">{item.label}</span>
                  </div>
                ))}
                <div className="mt-auto flex items-center gap-2.5 border-t border-border/25 px-2 pt-3">
                  <ContributorAvatar name={TOP_CONTRIBUTOR} size={24} />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-normal text-foreground">{TOP_CONTRIBUTOR}</p>
                    <p className="truncate font-dotmatrix text-[0.6rem] text-muted-foreground">
                      @{githubIdFor(TOP_CONTRIBUTOR)}
                    </p>
                  </div>
                </div>
              </aside>

              <div className="min-w-0 flex-1 px-4 py-4 sm:px-5 sm:py-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="flex items-center gap-2 text-sm font-normal text-foreground">
                    Triage
                    <span className="rounded-full bg-muted px-1.5 py-px font-dotmatrix text-[0.6rem] text-muted-foreground tabular-nums">
                      12
                    </span>
                  </p>
                  <span className="inline-flex min-h-8 items-center rounded-md bg-foreground px-3 text-xs font-normal text-background">
                    New issue
                  </span>
                </div>

                <div className="mt-4 hidden items-center gap-2 rounded-md bg-muted/40 px-2.5 py-1.5 sm:flex sm:w-64">
                  <SearchIcon size={13} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
                  <span className="flex-1 text-xs font-normal text-muted-foreground">Search issues</span>
                </div>

                <div className="mt-2 flex flex-col sm:mt-3">
                  {ISSUES.map((issue) => (
                    <div
                      key={issue.id}
                      className="flex items-center gap-3 border-b border-border/20 py-3 last:border-b-0"
                    >
                      <IssueStatusIcon status={issue.status} />
                      <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
                        {issue.title}
                      </p>
                      <span className="hidden shrink-0 rounded-full bg-muted/60 px-2 py-0.5 text-[0.65rem] font-normal whitespace-nowrap text-muted-foreground sm:inline-flex">
                        {issue.label}
                      </span>
                      <span className="hidden shrink-0 sm:block">
                        <PriorityBars level={issue.priority} />
                      </span>
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-muted font-dotmatrix text-[0.55rem] text-muted-foreground ring-1 ring-border/30">
                        {issue.initials}
                      </span>
                      <span className="hidden w-16 shrink-0 text-right font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums md:block">
                        {issue.id}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 border-t border-border/25 pt-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="flex min-w-0 items-center gap-2 text-xs font-normal text-foreground">
                      <Loader2Icon
                        size={13}
                        weight="light"
                        aria-hidden
                        className="shrink-0 animate-spin text-brand motion-reduce:animate-none"
                      />
                      <span className="truncate">Asking engines</span>
                      <span className="hidden truncate text-muted-foreground sm:inline">
                        18 of 48 · ChatGPT, Claude
                      </span>
                    </p>
                    <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                      37%
                    </span>
                  </div>
                  <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-muted">
                    <div className="h-full w-[37%] rounded-full bg-brand" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
