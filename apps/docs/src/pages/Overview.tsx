import { useEffect, useRef, useState, type ReactNode } from "react"
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react"
import { ArrowRight, ArrowUpRight, Copy } from "@phosphor-icons/react"

import { AgentActivityStream } from "@kumi/ui/agent-activity-stream"
import { AgentModeSelector } from "@kumi/ui/agent-mode-selector"
import { AttachmentTray } from "@kumi/ui/attachment-tray"
import { Button } from "@kumi/ui/button"
import { Gauge } from "@kumi/ui/gauge"
import { Input } from "@kumi/ui/input"
import { Progress, ProgressLabel, ProgressValue } from "@kumi/ui/progress"
import { PromptComposer } from "@kumi/ui/prompt-composer"
import { Sparkline } from "@kumi/ui/sparkline"
import { TaskChecklist } from "@kumi/ui/task-checklist"
import { easeSmooth, fadeUp, staggerContainer } from "@kumi/ui/motion"
import { useTheme } from "@kumi/ui/theme"
import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { DEMOS, demosByCategory } from "../demos"
import { navigate } from "../route"
import { SyntaxCode } from "../SyntaxCode"

import { ComponentsGrid } from "./ComponentsGrid"

/*
 * Landing / overview showcase surface.
 * One identity: an indexed specimen sheet. Every section is ruled off and
 * numbered; every live object is a labelled plate. Monochrome throughout,
 * with the single teal brand hue reserved for live state. All motion is
 * eased tweens (staggerContainer / fadeUp / revealItem); no springs.
 */

const VIEWPORT = { once: true, margin: "-80px" } as const

const revealContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
}

const revealItem: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: easeSmooth },
}

/* Shared label treatment: mono, uppercase, quiet — the specimen voice. */
const MICRO_LABEL =
  "font-dotmatrix text-[0.65rem] tracking-[0.16em] uppercase text-muted-foreground"

const SPARK_DATA = [4, 7, 5, 9, 6, 11, 8, 12, 10, 14, 12, 16]

/* Marquee: 24 titles alphabetically, duplicated for the seamless loop. */
const MARQUEE_ITEMS = [...DEMOS]
  .sort((a, b) => a.title.localeCompare(b.title))
  .slice(0, 24)

const HERO_WORDS: { text: string }[] = [
  { text: "Interfaces" },
  { text: "for" },
  { text: "the" },
  { text: "age" },
  { text: "of" },
  { text: "agents." },
]

type PackageManager = "npm" | "pnpm" | "bun"

const PACKAGE_MANAGERS: { value: PackageManager; label: string; command: string }[] = [
  { value: "npm", label: "npm", command: "npm i @kumi/ui" },
  { value: "pnpm", label: "pnpm", command: "pnpm add @kumi/ui" },
  { value: "bun", label: "bun", command: "bun add @kumi/ui" },
]

const SIGNATURE_EVENTS = [
  { time: "00:01", label: "Run started · workspace indexed", actor: "ORCHESTRATOR" },
  { time: "00:04", label: "Planner drafted 4 steps", actor: "PLANNER" },
  { time: "00:07", label: "Drafting response from 12 sources", actor: "AGENT · LIVE", live: true },
] as const

const SIGNATURE_STEPS = [
  { label: "Read workspace index", state: "done" },
  { label: "Search docs · 12 hits", state: "done", detail: "00:04" },
  { label: "Draft response", state: "running", detail: "00:07" },
  { label: "Await approval", state: "pending" },
] as const

/* Hero stage rotation: four live compositions, auto-advanced every 6s
   (paused on hover/focus, off entirely under reduced motion). */
const HERO_STAGE_TABS = [
  {
    value: "agents",
    label: "Agents",
    caption: "agent-activity-stream + task-checklist",
    slug: "components/agent-activity-stream",
  },
  {
    value: "composer",
    label: "Composer",
    caption: "prompt-composer + attachment-tray",
    slug: "components/prompt-composer",
  },
  {
    value: "data",
    label: "Data",
    caption: "sparkline + progress + gauge",
    slug: "components/sparkline",
  },
  {
    value: "theme",
    label: "Theme",
    caption: "brand hue + input + button",
    slug: "components/input",
  },
] as const

type HeroStageTab = (typeof HERO_STAGE_TABS)[number]["value"]

const HERO_STAGE_STEPS = [
  { label: "Read workspace index", state: "done" },
  { label: "Draft response", state: "running", detail: "00:07" },
  { label: "Await approval", state: "pending" },
] as const

const THEME_PROVIDER_CODE = `<ThemeProvider defaultTheme="dark">
  <App />
</ThemeProvider>`

const TOKEN_ROWS = [
  { token: "--background", use: "Surface", swatch: "bg-background" },
  { token: "--card", use: "Raised", swatch: "bg-card" },
  { token: "--foreground", use: "Text", swatch: "bg-foreground" },
  { token: "--border", use: "Hairline", swatch: "bg-border" },
  { token: "--brand", use: "Live", swatch: "bg-brand", live: true },
] as const

const PRINCIPLES = [
  {
    title: "Token-driven",
    body: "Primitives → semantics → system. Components never see a raw color.",
  },
  {
    title: "Motion-first",
    body: "Three eased tween curves, zero springs, reduced-motion honored everywhere.",
  },
  {
    title: "Borderless",
    body: "Depth through brightness and elevation. Hairlines only where a divider is required.",
  },
] as const

function SectionIndex({ index, label }: { index: string; label: string }) {
  return (
    <p className="flex items-center gap-3">
      <span className="font-dotmatrix text-xs text-foreground">{index}</span>
      <span aria-hidden className="h-px w-5 bg-border/70" />
      <span className="text-micro">{label}</span>
    </p>
  )
}

function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: {
  index: string
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <motion.div
      variants={revealItem}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      <SectionIndex index={index} label={eyebrow} />
      <h2 className="mt-4 max-w-2xl text-[1.75rem] leading-[1.08] font-semibold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-xl text-sm leading-relaxed font-normal text-muted-foreground sm:text-base">
          {description}
        </p>
      ) : null}
    </motion.div>
  )
}

function LiveLabel({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 font-dotmatrix text-[0.65rem] tracking-[0.16em] text-brand uppercase">
      <span aria-hidden className="s02-breathe size-1 rounded-full bg-brand" />
      {children}
    </span>
  )
}

function Plate({
  code,
  title,
  live,
  footer,
  className,
  children,
}: {
  code: string
  title: string
  live?: string
  footer?: ReactNode
  className?: string
  children: ReactNode
}) {
  return (
    <motion.div
      variants={revealItem}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      className={cn("min-w-0", className)}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border/40 pb-3">
        <p className="flex min-w-0 items-baseline gap-3">
          <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
            {code}
          </span>
          <span className="truncate font-dotmatrix text-[0.65rem] tracking-[0.16em] text-foreground uppercase">
            {title}
          </span>
        </p>
        {live ? <LiveLabel>{live}</LiveLabel> : null}
      </div>
      <div className="pt-5">{children}</div>
      {footer ? <div className="mt-6">{footer}</div> : null}
    </motion.div>
  )
}

function SpecimenFooter({ caption, slug }: { caption: string; slug: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-border/40 pt-3">
      <p className={cn(MICRO_LABEL, "min-w-0 truncate")}>{caption}</p>
      <button
        type="button"
        onClick={() => navigate(slug)}
        className="flex shrink-0 items-center gap-1.5 font-dotmatrix text-[0.65rem] tracking-[0.16em] text-muted-foreground uppercase outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        Open
        <ArrowUpRight weight="light" className="size-3.5" />
      </button>
    </div>
  )
}

function OptionRow<T extends string>({
  value,
  options,
  onChange,
  label,
  className,
}: {
  value: T
  options: readonly { value: T; label: string }[]
  onChange: (value: T) => void
  label: string
  className?: string
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("flex items-center gap-4", className)}
    >
      {options.map((option) => {
        const selected = value === option.value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              "relative pb-1 font-dotmatrix text-xs outline-none transition-colors duration-200 ease-[var(--ease-snappy)] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
              selected
                ? "text-foreground after:bg-foreground"
                : "text-muted-foreground after:bg-transparent hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

function CopyAction({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Copied" : label}
      className="inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      {copied ? (
        <CheckIcon className="size-3.5" />
      ) : (
        <Copy size={14} weight="light" />
      )}
    </button>
  )
}

function Code({
  code,
  label,
  language = "shell",
}: {
  code: string
  label: string
  language?: string
}) {
  return (
    <div className="border-y border-border/40">
      <div className="flex items-center justify-between gap-3 border-b border-border/40 py-2">
        <span className={MICRO_LABEL}>{label}</span>
        <CopyAction value={code} label="Copy code" />
      </div>
      <SyntaxCode code={code} language={language} className="py-3" />
    </div>
  )
}

function Stat({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t border-border/40 pt-3">
      <p className="text-micro">{label}</p>
      <p className="mt-2 font-dotmatrix text-2xl leading-none text-foreground">
        {children}
      </p>
    </div>
  )
}

function HeroStageAgentsPanel() {
  return (
    <div>
      <AgentActivityStream
        events={[...SIGNATURE_EVENTS]}
        className="mt-0 max-w-none gap-3"
      />
      <TaskChecklist
        steps={[...HERO_STAGE_STEPS]}
        className="mt-6 max-w-none gap-2 rounded-none bg-transparent p-0 shadow-none"
      />
    </div>
  )
}

function HeroStageComposerPanel() {
  return (
    <PromptComposer
      placeholder="Make this interface more minimal using our design system."
      attachments={
        <AttachmentTray
          attachments={[
            { id: "1", name: "reference.png" },
            { id: "2", name: "tokens.css", meta: "2 KB" },
          ]}
        />
      }
      leftActions={<AgentModeSelector />}
      footer="ENTER TO SEND · SHIFT+ENTER FOR NEW LINE"
      className="mx-auto w-full max-w-lg rounded-none bg-transparent p-0 shadow-none focus-within:shadow-none [&_textarea]:px-0"
    />
  )
}

function HeroStageDataPanel() {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-micro">Runs / hour</p>
        <p className="font-dotmatrix text-xs text-muted-foreground">128 / HR</p>
      </div>
      <Sparkline data={SPARK_DATA} label="Runs per hour" className="mt-4" />
      <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 border-t border-border/40 pt-5">
        <div className="min-w-0">
          <Progress value={72} className="w-full">
            <ProgressLabel className="font-normal">Indexing</ProgressLabel>
            <ProgressValue className="font-dotmatrix">
              {(_, value) => `${String(value ?? 0)}%`}
            </ProgressValue>
          </Progress>
          <p className="mt-3 font-dotmatrix text-[0.65rem] text-muted-foreground">
            1,284 TOKENS · ERR 00
          </p>
        </div>
        <Gauge value={64} label="Capacity" className="w-28 shrink-0 sm:w-32" />
      </div>
    </div>
  )
}

function HeroStageThemePanel() {
  const { theme } = useTheme()

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-micro">Brand hue</p>
        <p className={MICRO_LABEL}>{theme.toUpperCase()} THEME</p>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <span
          aria-hidden
          className="s02-breathe size-4 shrink-0 rounded-full bg-brand"
        />
        <p className="font-dotmatrix text-xs text-muted-foreground">
          --brand · live state only
        </p>
      </div>

      <div className="mt-6">
        <Input
          aria-label="Component search"
          placeholder={`Search ${DEMOS.length} components…`}
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={() => navigate("components/button")}>
          Deploy
        </Button>
        <Button size="sm" variant="outline">
          Schedule
        </Button>
        <Button size="sm" variant="ghost" onClick={() => navigate("tokens")}>
          Tokens
        </Button>
      </div>
    </div>
  )
}

function HeroStage() {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState<HeroStageTab>("agents")
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const paused = hovered || focused

  useEffect(() => {
    if (paused || reduceMotion) return
    const id = window.setInterval(() => {
      setActive((current) => {
        const index = HERO_STAGE_TABS.findIndex((tab) => tab.value === current)
        const next = HERO_STAGE_TABS[(index + 1) % HERO_STAGE_TABS.length]
        return next ? next.value : current
      })
    }, 6000)
    return () => window.clearInterval(id)
  }, [active, paused, reduceMotion])

  const activeTab =
    HERO_STAGE_TABS.find((tab) => tab.value === active) ?? HERO_STAGE_TABS[0]

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setFocused(false)
        }
      }}
      className="group relative flex flex-col border-y border-border/40"
    >
      <div className="flex flex-col gap-3 border-b border-border/40 py-3 sm:flex-row sm:items-center sm:justify-between">
        <p className={cn(MICRO_LABEL, "flex shrink-0 items-center gap-2")}>
          <span aria-hidden className="s02-breathe size-1.5 rounded-full bg-brand" />
          Live specimen
        </p>

        <div
          role="tablist"
          aria-label="Live preview"
          className="-mx-1 flex max-w-full items-center gap-1 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {HERO_STAGE_TABS.map((tab) => {
            const selected = active === tab.value
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                id={`hero-stage-tab-${tab.value}`}
                aria-selected={selected}
                aria-controls={`hero-stage-panel-${tab.value}`}
                onClick={() => setActive(tab.value)}
                className={cn(
                  "relative shrink-0 px-2.5 py-1.5 text-xs font-normal outline-none transition-colors duration-200 ease-[var(--ease-snappy)] after:absolute after:inset-x-2 after:bottom-0 after:h-px after:transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
                  selected
                    ? "text-foreground after:bg-foreground"
                    : "text-muted-foreground after:bg-transparent hover:text-foreground",
                )}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex min-h-80 flex-1 items-center py-6 sm:py-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            role="tabpanel"
            id={`hero-stage-panel-${active}`}
            aria-labelledby={`hero-stage-tab-${active}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={easeSmooth}
            className="w-full"
          >
            {active === "agents" ? (
              <HeroStageAgentsPanel />
            ) : active === "composer" ? (
              <HeroStageComposerPanel />
            ) : active === "data" ? (
              <HeroStageDataPanel />
            ) : (
              <HeroStageThemePanel />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {activeTab ? (
        <div className="py-3">
          <SpecimenFooter caption={activeTab.caption} slug={activeTab.slug} />
        </div>
      ) : null}
    </div>
  )
}

function Hero() {
  const reduceMotion = useReducedMotion()
  const [heroManager, setHeroManager] = useState<PackageManager>("npm")
  const heroCommand =
    PACKAGE_MANAGERS.find((option) => option.value === heroManager)?.command ??
    PACKAGE_MANAGERS[0].command
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })
  /* Aurora-only lag: translateY tween over the hero's exit, overscanned so
     no edge ever shows. Disabled outright under reduced motion. */
  const auroraY = useTransform(scrollYProgress, [0, 1], [0, 72])

  return (
    <section ref={heroRef} className="relative overflow-hidden pt-2 pb-10 sm:pt-6">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          style={reduceMotion ? undefined : { y: auroraY }}
          className="absolute inset-x-0 -inset-y-20"
        >
          <div className="aurora-bg absolute inset-0 opacity-50">
            <div className="aurora-layer" />
          </div>
        </motion.div>
      </div>

      <motion.div variants={staggerContainer} initial="hidden" animate="visible">
        <motion.div
          variants={fadeUp}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-border/40 pb-4"
        >
          <div className="flex items-center gap-3">
            <span
              aria-hidden
              className="grid size-7 place-items-center rounded-md bg-foreground text-sm font-semibold text-background"
            >
              k
            </span>
            <p className={MICRO_LABEL}>Kumi UI — interfaces for agentic products</p>
          </div>
          <p className={cn(MICRO_LABEL, "hidden sm:block")}>V0.1.0 / MIT</p>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 items-center gap-10 sm:mt-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] xl:gap-12">
          <motion.div variants={fadeUp} className="max-w-[46ch]">
            <h1
              aria-label="Interfaces for the age of agents."
              className="text-[2.75rem] leading-[0.92] font-semibold tracking-tighter text-foreground min-[420px]:text-5xl sm:text-6xl xl:text-[3.5rem]"
            >
              <span aria-hidden="true">
                {HERO_WORDS.map((word, index) => (
                  <motion.span
                    key={word.text}
                    initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ ...easeSmooth, delay: index * 0.06 }}
                    className={cn(
                      "inline-block",
                      index < HERO_WORDS.length - 1 && "mr-[0.26em]",
                    )}
                  >
                    {word.text}
                  </motion.span>
                ))}
              </span>
            </h1>

            <p className="mt-5 max-w-[40ch] text-base leading-relaxed font-normal text-muted-foreground">
              298 matte, borderless components for agentic products —
              token-driven, built on Base UI, and tuned for live state.
            </p>

            <div className="mt-8 border-t border-border/40">
              <div className="flex items-center gap-2 py-3">
                <span className="font-dotmatrix text-xs text-muted-foreground">$</span>
                <code className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-foreground sm:text-sm">
                  {heroCommand}
                </code>
                <CopyAction value={heroCommand} label="Copy install command" />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-border/40 py-2">
                <span className={cn(MICRO_LABEL, "shrink-0")}>Install with</span>
                <OptionRow
                  value={heroManager}
                  onChange={setHeroManager}
                  options={PACKAGE_MANAGERS}
                  label="Package manager"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <Button
                className="h-9 px-4"
                data-icon="inline-end"
                onClick={() => navigate("showcase")}
              >
                Browse components
                <ArrowRight weight="light" />
              </Button>
              <Button
                variant="outline"
                className="h-9 px-4"
                onClick={() => navigate("docs")}
              >
                Read the docs
              </Button>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="min-w-0">
            <HeroStage />
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 sm:mt-16 sm:grid-cols-4"
        >
          <Stat label="Components">{DEMOS.length}</Stat>
          <Stat label="Themes">02</Stat>
          <Stat label="Springs">00</Stat>
          <Stat label="License">MIT</Stat>
        </motion.div>
      </motion.div>
    </section>
  )
}

function Themes() {
  const { theme, setTheme } = useTheme()

  return (
    <section className="pt-16 pb-16 sm:pt-24 sm:pb-24">
      <SectionHeading
        index="01"
        eyebrow="Themes"
        title="One token block repaints everything."
        description="Dark is the default. Light remaps the same semantic tokens — surface, text, hairline, brand — and not a single component branches on theme."
      />

      <div className="mt-12 grid grid-cols-1 gap-10 sm:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
        <motion.div
          variants={revealItem}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="min-w-0"
        >
          <div className="flex items-center justify-between gap-3 border-b border-border/40 pb-3">
            <p className={MICRO_LABEL}>Theme</p>
            <OptionRow
              value={theme === "light" ? "light" : "dark"}
              onChange={(value) => setTheme(value)}
              options={[
                { value: "dark", label: "Dark" },
                { value: "light", label: "Light" },
              ]}
              label="Color theme"
            />
          </div>

          <p className="mt-5 max-w-md text-sm leading-relaxed font-normal text-muted-foreground">
            Wrap the app once. Every surface follows the token block — no
            accent picker, no per-component theme logic.
          </p>

          <div className="mt-6">
            <Code code={THEME_PROVIDER_CODE} label="tsx · app.tsx" language="tsx" />
          </div>
        </motion.div>

        <motion.div
          variants={revealItem}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="min-w-0"
        >
          <div className="flex items-center justify-between gap-3 border-b border-border/40 pb-3">
            <p className={MICRO_LABEL}>Semantic tokens</p>
            <p className={MICRO_LABEL}>{theme.toUpperCase()}</p>
          </div>

          <ul className="mt-2">
            {TOKEN_ROWS.map((row) => (
              <li
                key={row.token}
                className="flex items-center gap-3 border-b border-border/40 py-3 last:border-b-0"
              >
                <span
                  aria-hidden
                  className={cn(
                    "size-4 shrink-0 rounded-sm shadow-[inset_0_0_0_1px_var(--border)]",
                    row.swatch,
                  )}
                />
                <span className="min-w-0 flex-1 font-dotmatrix text-xs text-muted-foreground">
                  {row.token}
                </span>
                {"live" in row && row.live ? (
                  <LiveLabel>{row.use}</LiveLabel>
                ) : (
                  <span className={MICRO_LABEL}>{row.use}</span>
                )}
              </li>
            ))}
          </ul>

          <p className="mt-4 font-dotmatrix text-[0.65rem] text-muted-foreground">
            ONE BRAND HUE · 10% TINT MAX · NEVER A SURFACE
          </p>
        </motion.div>
      </div>
    </section>
  )
}

function Signature() {
  return (
    <section className="border-t border-border/40 pt-16 pb-16 sm:pt-24 sm:pb-24">
      <SectionHeading
        index="02"
        eyebrow="Signature"
        title="Two compositions the library exists for."
        description="The agent run and the composer — the two surfaces every agentic product is built around."
      />

      <motion.div
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="mt-12 grid gap-12 sm:mt-16 sm:gap-16"
      >
        <Plate
          code="02.1"
          title="Agent run"
          live="RUNNING"
          footer={
            <SpecimenFooter
              caption="agent-activity-stream + task-checklist"
              slug="components/agent-activity-stream"
            />
          }
        >
          <AgentActivityStream
            events={[...SIGNATURE_EVENTS]}
            className="max-w-none"
          />
          <TaskChecklist
            steps={[...SIGNATURE_STEPS]}
            className="mt-6 max-w-none rounded-none bg-transparent p-0 shadow-none"
          />
          <p className="mt-6 max-w-xl text-sm leading-relaxed font-normal text-muted-foreground">
            Events land on a hairline rail; done steps strike through, running
            spins, pending waits quietly.
          </p>
        </Plate>

        <Plate
          code="02.2"
          title="Prompt composer"
          footer={
            <SpecimenFooter
              caption="prompt-composer + attachment-tray + agent-mode-selector"
              slug="components/prompt-composer"
            />
          }
        >
          <PromptComposer
            placeholder="Make this interface more minimal using our design system."
            attachments={
              <AttachmentTray
                attachments={[
                  { id: "1", name: "reference.png" },
                  { id: "2", name: "tokens.css", meta: "2 KB" },
                ]}
              />
            }
            leftActions={<AgentModeSelector />}
            footer="ENTER TO SEND · SHIFT+ENTER FOR NEW LINE"
            className="max-w-2xl rounded-none bg-transparent p-0 shadow-none focus-within:shadow-none [&_textarea]:px-0"
          />
        </Plate>
      </motion.div>
    </section>
  )
}

function LivePieces() {
  return (
    <section className="border-t border-border/40 pt-16 pb-16 sm:pt-24 sm:pb-24">
      <SectionHeading
        index="03"
        eyebrow="Live pieces"
        title="Rendered live, not screenshotted."
        description="A few primitives at real values. Every plate is the shipped component."
      />

      <motion.div
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="mt-12 grid gap-10 border-t border-border/40 pt-8 sm:mt-16 md:grid-cols-3 md:gap-8"
      >
        <Plate code="03.1" title="Controls">
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" onClick={() => navigate("components/button")}>
              Deploy
            </Button>
            <Button size="sm" variant="outline">
              Schedule
            </Button>
            <Button size="sm" variant="destructive">
              Stop run
            </Button>
            <Button size="sm" variant="ghost">
              Dismiss
            </Button>
          </div>
          <p className={cn(MICRO_LABEL, "mt-5")}>HOVER 1.015 · PRESS 0.985</p>
        </Plate>

        <Plate code="03.2" title="Meters">
          <div className="flex items-start gap-6">
            <Gauge value={68} label="Capacity" className="w-28 shrink-0" />
            <div className="min-w-0 flex-1">
              <Progress value={42} className="w-full">
                <ProgressLabel className="font-normal">Queue</ProgressLabel>
                <ProgressValue className="font-dotmatrix">
                  {(_, value) => `${String(value ?? 0)}%`}
                </ProgressValue>
              </Progress>
              <p className={cn(MICRO_LABEL, "mt-4")}>128 RUNS / HR</p>
            </div>
          </div>
        </Plate>

        <Plate code="03.3" title="Telemetry">
          <Sparkline data={SPARK_DATA} label="Runs per hour" />
          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 font-dotmatrix text-xs text-muted-foreground">
            <span>
              RUNS <span className="text-foreground">128</span>
            </span>
            <span>ERR 00</span>
            <span>1,284 TOKENS</span>
          </div>
        </Plate>
      </motion.div>
    </section>
  )
}

function CatalogIndex() {
  const groups = demosByCategory()
  const perColumn = Math.ceil(groups.length / 3)
  const columns = [0, 1, 2]
    .map((n) => groups.slice(n * perColumn, (n + 1) * perColumn))
    .filter((column) => column.length > 0)

  return (
    <section className="border-t border-border/40 pt-16 pb-16 sm:pt-24 sm:pb-24">
      <SectionHeading
        index="04"
        eyebrow="Catalog"
        title="Every surface, by category."
        description="The full catalog grouped the way the library is built — foundations first, domain pieces last."
      />

      <motion.div
        variants={revealItem}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="mt-8 flex flex-wrap items-end gap-x-5 gap-y-2 border-b border-border/40 pb-6 sm:mt-10"
      >
        <p className="font-dotmatrix text-4xl leading-none text-foreground sm:text-5xl">
          {DEMOS.length}
        </p>
        <p className="pb-1 text-sm font-normal text-muted-foreground">
          components across {groups.length} categories, every one rendered live.
        </p>
      </motion.div>

      <motion.div
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="mt-8 grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-3"
      >
        {columns.map((column, columnIndex) => (
          <div key={columnIndex} className="divide-y divide-border/40">
            {column.map((group) => {
              const first = group.demos[0]
              if (!first) return null
              const visible = group.demos.slice(0, 5)
              const extra = group.demos.length - visible.length

              return (
                <motion.button
                  key={group.category}
                  type="button"
                  variants={revealItem}
                  onClick={() => navigate(`components/${first.slug}`)}
                  aria-label={`Browse ${group.category} — start with ${first.title}`}
                  className="group block w-full cursor-pointer py-5 text-left outline-none first:pt-0 last:pb-0 focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                      {group.category}
                      <span
                        aria-hidden
                        className="inline-flex text-muted-foreground opacity-0 transition-opacity duration-200 ease-[var(--ease-snappy)] group-hover:opacity-100"
                      >
                        <ArrowUpRight weight="light" className="size-3.5" />
                      </span>
                    </span>
                    <span className="font-dotmatrix text-xs text-muted-foreground">
                      {group.demos.length}
                    </span>
                  </span>
                  <span className="mt-2 block space-y-1">
                    {visible.map((demo) => (
                      <span
                        key={demo.slug}
                        className="block text-sm font-normal text-muted-foreground"
                      >
                        {demo.title}
                      </span>
                    ))}
                    {extra > 0 ? (
                      <span className="block font-dotmatrix text-xs text-muted-foreground">
                        +{extra} more
                      </span>
                    ) : null}
                  </span>
                </motion.button>
              )
            })}
          </div>
        ))}
      </motion.div>

      <motion.div
        variants={revealItem}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="mt-8"
      >
        <button
          type="button"
          onClick={() => navigate("showcase")}
          aria-label={`Browse all ${DEMOS.length} components in the full showcase`}
          className="group flex items-center gap-1.5 text-sm font-normal text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Browse all {DEMOS.length} components
          <span
            aria-hidden
            className="inline-flex transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-hover:translate-x-1"
          >
            <ArrowRight weight="light" className="size-3.5" />
          </span>
        </button>
      </motion.div>
    </section>
  )
}

function Install() {
  const [manager, setManager] = useState<PackageManager>("npm")
  const command =
    PACKAGE_MANAGERS.find((option) => option.value === manager)?.command ??
    PACKAGE_MANAGERS[0].command

  return (
    <section className="border-t border-border/40 pt-16 pb-16 sm:pt-24 sm:pb-24">
      <SectionHeading
        index="05"
        eyebrow="Install"
        title="Two ways in."
        description="Copy the component source through the registry, or install the compiled bundle."
      />

      <div className="mt-12 grid grid-cols-1 gap-12 sm:mt-16 md:grid-cols-2 md:gap-0 md:divide-x md:divide-border/40">
        <motion.div
          variants={revealItem}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="min-w-0 md:pr-10"
        >
          <p className="font-dotmatrix text-xs text-muted-foreground">01 / Registry</p>
          <h3 className="mt-3 text-lg font-normal text-foreground">Own the source</h3>
          <p className="mt-2 max-w-sm text-sm leading-relaxed font-normal text-muted-foreground">
            Component source lands in your repo. You own it and can restyle it.
          </p>
          <div className="mt-6">
            <Code code="npx shadcn@latest add @kumi/button" label="shell" />
          </div>
        </motion.div>

        <motion.div
          variants={revealItem}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="min-w-0 md:pl-10"
        >
          <p className="font-dotmatrix text-xs text-muted-foreground">02 / Package</p>
          <h3 className="mt-3 text-lg font-normal text-foreground">Take the bundle</h3>
          <p className="mt-2 max-w-sm text-sm leading-relaxed font-normal text-muted-foreground">
            Every component, type and the token stylesheet in one install.
          </p>
          <div className="mt-6">
            <OptionRow
              value={manager}
              onChange={setManager}
              options={PACKAGE_MANAGERS}
              label="Package manager"
              className="border-b border-border/40 pb-3"
            />
            <div className="mt-4">
              <Code code={command} label="shell" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Principles() {
  return (
    <section className="border-t border-border/40 pt-16 pb-16 sm:pt-24 sm:pb-24">
      <SectionHeading index="06" eyebrow="Principles" title="Quiet by design." />

      <motion.div
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="mt-10 grid grid-cols-1 gap-8 sm:mt-12 sm:grid-cols-3 sm:gap-10"
      >
        {PRINCIPLES.map((item, index) => (
          <motion.div
            key={item.title}
            variants={revealItem}
            className="border-t border-border/40 pt-4"
          >
            <span className="font-dotmatrix text-xs text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="mt-3 text-base font-normal text-foreground">{item.title}</p>
            <p className="mt-2 text-sm leading-relaxed font-normal text-muted-foreground">
              {item.body}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

function Ship() {
  return (
    <section className="border-t border-border/40 pt-16 pb-16 sm:pt-24 sm:pb-24">
      <motion.div
        variants={revealItem}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="min-w-0"
      >
        <SectionIndex index="07" label="Licence" />
        <h2 className="mt-6 text-4xl leading-[0.98] font-semibold tracking-tighter text-foreground sm:text-6xl">
          Free. MIT.
          <br />
          Yours to ship.
        </h2>
        <p className="mt-5 max-w-lg text-sm leading-relaxed font-normal text-muted-foreground sm:text-base">
          Every component, token and type in one matte system. Copy the source,
          keep the license, ship the product.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          <Button
            className="h-9 px-4"
            data-icon="inline-end"
            onClick={() => navigate("installation")}
          >
            Install the library
            <ArrowRight weight="light" />
          </Button>
          <Button
            variant="outline"
            className="h-9 px-4"
            onClick={() => navigate("showcase")}
          >
            Browse components
          </Button>
        </div>

        <p className={cn(MICRO_LABEL, "mt-6")}>
          npm i @kumi/ui · {DEMOS.length} components · no springs
        </p>
      </motion.div>
    </section>
  )
}

const FOOTER_DOCS = [
  { label: "Installation", path: "installation" },
  { label: "Theming", path: "theming" },
  { label: "Design tokens", path: "tokens" },
] as const

const FOOTER_LIBRARY = [
  { label: `All ${DEMOS.length} components`, path: "showcase" },
  { label: "Agent gallery", path: "agents" },
  { label: "Theme generator", path: "create" },
] as const

function SiteFooter() {
  return (
    <motion.footer
      variants={revealItem}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      className="border-t border-border/40 pt-10 pb-4"
    >
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <p className="font-dotmatrix text-sm text-foreground">Kumi</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed font-normal text-muted-foreground">
            Interfaces for the age of agents — matte, borderless, token-driven,
            and free under MIT.
          </p>
          <p className={cn(MICRO_LABEL, "mt-4")}>V0.1.0 · BASE UI + REACT 19</p>
        </div>

        <nav aria-label="Docs">
          <p className={MICRO_LABEL}>Docs</p>
          <ul className="mt-4 space-y-2">
            {FOOTER_DOCS.map((link) => (
              <li key={link.path}>
                <button
                  type="button"
                  onClick={() => navigate(link.path)}
                  className="rounded-md text-left text-sm font-normal text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Library">
          <p className={MICRO_LABEL}>Library</p>
          <ul className="mt-4 space-y-2">
            {FOOTER_LIBRARY.map((link) => (
              <li key={link.path}>
                <button
                  type="button"
                  onClick={() => navigate(link.path)}
                  className="rounded-md text-left text-sm font-normal text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-border/40 pt-4 sm:flex-row sm:items-center">
        <p className={MICRO_LABEL}>Kumi · MIT · Built on Base UI</p>
        <p className={MICRO_LABEL}>No springs · one brand hue</p>
      </div>
    </motion.footer>
  )
}

const LANDING_TABS = [
  { value: "overview", label: "Overview" },
  { value: "components", label: "All components" },
] as const

type LandingTab = (typeof LANDING_TABS)[number]["value"]

/*
 * Landing lab bar: sticky directly under the hero (top-14 clears the viewer's
 * h-14 header). One ruled strip holds the view toggle, the catalog ticker and
 * the count — solid bg-background, hairline bottom. Internal state only; the
 * URL never changes.
 */
function LandingTabBar({
  active,
  onChange,
}: {
  active: LandingTab
  onChange: (tab: LandingTab) => void
}) {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]

  return (
    <div className="sticky top-14 z-10 -mx-5 border-b border-border/40 bg-background px-5 py-2 sm:-mx-10 sm:px-10 lg:-mx-14 lg:px-14">
      <div className="flex items-center gap-6">
        <div
          role="tablist"
          aria-label="Landing"
          className="flex shrink-0 items-center gap-5"
        >
          {LANDING_TABS.map((tab) => {
            const selected = active === tab.value
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                id={`landing-tab-${tab.value}`}
                aria-selected={selected}
                aria-controls={`landing-panel-${tab.value}`}
                onClick={() => onChange(tab.value)}
                className={cn(
                  "relative pb-1 text-sm font-normal outline-none transition-colors duration-200 ease-[var(--ease-snappy)] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
                  selected
                    ? "text-foreground after:bg-foreground"
                    : "text-muted-foreground after:bg-transparent hover:text-foreground",
                )}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <div
          aria-hidden
          className="hidden min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] md:block"
        >
          <div className="s02-marquee flex w-max items-center gap-5 pr-5">
            {doubled.map((demo, index) => (
              <span
                key={`${demo.slug}-${index}`}
                className="flex shrink-0 items-center gap-5"
              >
                <span className="font-dotmatrix text-[0.6rem] tracking-[0.14em] whitespace-nowrap text-muted-foreground uppercase">
                  {demo.title}
                </span>
                <span aria-hidden className="h-2 w-px bg-border" />
              </span>
            ))}
          </div>
        </div>

        <p className={cn(MICRO_LABEL, "ml-auto shrink-0 md:ml-0")}>
          {DEMOS.length} components
        </p>
      </div>
    </div>
  )
}

export function Overview() {
  const [landingTab, setLandingTab] = useState<LandingTab>("overview")

  return (
    <div>
      <Hero />
      <LandingTabBar active={landingTab} onChange={setLandingTab} />
      {landingTab === "overview" ? (
        <div
          role="tabpanel"
          id="landing-panel-overview"
          aria-labelledby="landing-tab-overview"
        >
          <Themes />
          <Signature />
          <LivePieces />
          <CatalogIndex />
          <Install />
          <Principles />
          <Ship />
          <SiteFooter />
        </div>
      ) : (
        <div
          role="tabpanel"
          id="landing-panel-components"
          aria-labelledby="landing-tab-components"
          className="pt-16"
        >
          <ComponentsGrid />
        </div>
      )}
    </div>
  )
}
