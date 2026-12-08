import { useEffect, useRef, useState, type ReactNode } from "react"
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react"
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react"

import { AgentActivityStream } from "@/components/ui/agent-activity-stream"
import { AgentModeSelector } from "@/components/ui/agent-mode-selector"
import { AttachmentTray } from "@/components/ui/attachment-tray"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { CountUp } from "@/components/ui/count-up"
import { Gauge } from "@/components/ui/gauge"
import { Input } from "@/components/ui/input"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { PromptComposer } from "@/components/ui/prompt-composer"
import { SegmentedControl } from "@/components/ui/segmented-control"
import { Sparkline } from "@/components/ui/sparkline"
import { TaskChecklist } from "@/components/ui/task-checklist"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { easeSmooth, fadeUp, staggerContainer } from "@/lib/motion"
import { ACCENTS, useTheme, type Accent } from "@/lib/theme"
import { cn } from "@/lib/utils"

import { CodeBlock } from "../CodeBlock"
import { DEMOS, demosByCategory } from "../demos"
import { navigate } from "../route"
import {
  SpotlightCursorDot,
  SpotlightOverlay,
  useMagnetic,
  useSpotlight,
} from "../components/SpotlightGroup"

import { ComponentsGrid } from "./ComponentsGrid"

/*
 * Landing / overview showcase surface.
 * Matte, borderless, monochrome + one brand hue. All motion is eased
 * tweens (staggerContainer / fadeUp from @/lib/motion); no springs.
 */

const HOVER_LIFT =
  "transition-[box-shadow,translate] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-modal)]"

const VIEWPORT = { once: true, margin: "-80px" } as const

/*
 * Dotted field over the aurora wash: 1px dots on a 24px grid in the border
 * token, faded by a mask at the call site. Pattern only — never a surface.
 */
const DOTTED_GRID =
  "[background-image:radial-gradient(circle,var(--border)_1px,transparent_1px)] [background-size:24px_24px]"

/*
 * Primary-CTA arrow: the icon glides right on hover via a slow eased tween
 * on the rendered <svg>. No magnetic pull — Button keeps its own press
 * physics (hover 1.015 / active 0.985) untouched.
 */
const CTA_ARROW =
  "group [&_svg]:transition-transform [&_svg]:duration-[var(--duration-layout)] [&_svg]:ease-[var(--ease-smooth)] group-hover:[&_svg]:translate-x-1 hover:[&_svg]:translate-x-1"

const SPARK_DATA = [4, 7, 5, 9, 6, 11, 8, 12, 10, 14, 12, 16]

/*
 * Marquee strip: the first 24 demo titles alphabetically, duplicated for the
 * seamless -50% loop. The full catalog (238 items, ~40k px) over 90s read as
 * a blur; 24 items over 180s (see s02-marquee) drifts calmly. Hover pauses.
 */
const MARQUEE_ITEMS = [...DEMOS]
  .sort((a, b) => a.title.localeCompare(b.title))
  .slice(0, 24)

const HERO_WORDS: { text: string; accent?: boolean }[] = [
  { text: "Infrastructure" },
  { text: "for" },
  { text: "the" },
  { text: "agentic", accent: true },
  { text: "era" },
]

type PackageManager = "npm" | "pnpm" | "bun"

const PACKAGE_MANAGERS: { value: PackageManager; label: string; command: string }[] = [
  { value: "npm", label: "npm", command: "npm i @kumi/components" },
  { value: "pnpm", label: "pnpm", command: "pnpm add @kumi/components" },
  { value: "bun", label: "bun", command: "bun add @kumi/components" },
]

const ACCENT_SWATCHES: Record<Accent, string> = {
  teal: "var(--s02-teal)",
  azure: "var(--s02-azure)",
  violet: "var(--s02-violet)",
  rose: "var(--s02-rose-brand)",
  amber: "var(--s02-amber-brand)",
}

const AGENT_ROWS = [
  { time: "00:01", label: "Read workspace index", state: "done" },
  { time: "00:04", label: "Searching docs · 12 hits", state: "done" },
  { time: "00:07", label: "Drafting response", state: "running" },
  { time: "00:09", label: "Awaiting approval", state: "pending" },
] as const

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

/*
 * Hero stage rotation: four live compositions, auto-advanced every 6s
 * (paused on hover/focus, off entirely under reduced motion). Manual pill
 * clicks switch immediately and restart the timer.
 */
const HERO_STAGE_TABS = [
  {
    value: "agents",
    label: "Agents",
    caption: "AGENT-ACTIVITY-STREAM + TASK-CHECKLIST",
    slug: "components/agent-activity-stream",
  },
  {
    value: "composer",
    label: "Composer",
    caption: "PROMPT-COMPOSER + ATTACHMENT-TRAY + AGENT-MODE-SELECTOR",
    slug: "components/prompt-composer",
  },
  {
    value: "data",
    label: "Data",
    caption: "SPARKLINE + GAUGE + PROGRESS",
    slug: "components/sparkline",
  },
  {
    value: "theme",
    label: "Theme",
    caption: "ACCENTS + BUTTON + BADGE + INPUT",
    slug: "components/input",
  },
] as const

type HeroStageTab = (typeof HERO_STAGE_TABS)[number]["value"]

const HERO_STAGE_STEPS = [
  { label: "Read workspace index", state: "done" },
  { label: "Draft response", state: "running", detail: "00:07" },
  { label: "Await approval", state: "pending" },
] as const

const THEME_PROVIDER_CODE = `import { ThemeProvider } from "@kumi/components"

export function App({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider defaultTheme="dark" defaultAccent="teal">
      {children}
    </ThemeProvider>
  )
}`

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

function Stat({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="text-micro">{label}</p>
      <p className="mt-1.5 font-dotmatrix text-2xl text-foreground">{children}</p>
    </div>
  )
}

function LiveBadge({ children }: { children: ReactNode }) {
  return (
    <Badge className="gap-1.5 bg-brand/10 font-dotmatrix text-brand">
      <span aria-hidden className="s02-breathe size-1.5 rounded-full bg-brand" />
      {children}
    </Badge>
  )
}

function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: {
  index?: string
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      <div className="flex items-center gap-3">
        {index ? (
          <span className="font-dotmatrix text-xs text-brand">{index}</span>
        ) : null}
        {index ? (
          <span aria-hidden className="font-dotmatrix text-xs text-muted-foreground">
            —
          </span>
        ) : null}
        <p className="text-micro">{eyebrow}</p>
        <span aria-hidden className="h-px flex-1 bg-border/40" />
      </div>
      <h2 className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-2.5 max-w-2xl text-sm font-normal text-muted-foreground">
          {description}
        </p>
      ) : null}
    </motion.div>
  )
}

function HeroStageAgentsPanel() {
  return (
    <div className="rounded-2xl bg-background p-5 shadow-[var(--shadow-card)]">
      <div className="flex items-center justify-between gap-3">
        <p className="text-micro">Agent run</p>
        <LiveBadge>RUNNING</LiveBadge>
      </div>
      <AgentActivityStream events={[...SIGNATURE_EVENTS]} className="mt-5 max-w-none" />
      <TaskChecklist steps={[...HERO_STAGE_STEPS]} className="mt-5 max-w-none" />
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
      className="mx-auto w-full max-w-lg"
    />
  )
}

function HeroStageDataPanel() {
  return (
    <div className="rounded-2xl bg-background p-5 shadow-[var(--shadow-card)]">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-micro">Runs / hour</p>
        <p className="font-dotmatrix text-xs text-brand">128/HR</p>
      </div>
      <Sparkline data={SPARK_DATA} label="Runs per hour" className="mt-3" />
      <div className="mt-5 grid items-center gap-5 sm:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <Progress value={72} className="w-full">
            <ProgressLabel className="font-normal">Indexing</ProgressLabel>
            <ProgressValue className="font-dotmatrix">
              {(_, value) => `${String(value ?? 0)}%`}
            </ProgressValue>
          </Progress>
          <p className="mt-3 font-dotmatrix text-[0.65rem] text-muted-foreground">
            ERR <span className="text-brand">00</span> · 1,284 TOKENS
          </p>
        </div>
        <Gauge value={72} label="Uptime" className="mx-auto w-36 shrink-0 sm:w-40" />
      </div>
    </div>
  )
}

function HeroStageThemePanel() {
  const { accent, setAccent } = useTheme()

  return (
    <div className="rounded-2xl bg-background p-5 shadow-[var(--shadow-card)]">
      <div className="flex items-center justify-between gap-3">
        <p className="text-micro">Accent</p>
        <Badge className="bg-brand/10 font-dotmatrix text-brand">
          {accent.toUpperCase()}
        </Badge>
      </div>

      <div
        className="mt-4 flex flex-wrap items-center gap-2"
        role="radiogroup"
        aria-label="Accent"
      >
        {ACCENTS.map((option) => (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={accent === option}
            aria-label={`${option} accent`}
            onClick={() => setAccent(option)}
            className={cn(
              "flex size-7 items-center justify-center rounded-full outline-none transition-transform duration-200 ease-[var(--ease-snappy)] hover:scale-110 active:scale-95 focus-visible:ring-3 focus-visible:ring-ring/50",
              accent === option &&
                "relative ring-2 ring-ring ring-offset-2 ring-offset-background after:pointer-events-none after:absolute after:-inset-1 after:rounded-full after:ring-2 after:ring-ring/60 after:content-[''] after:[animation:s02-breathe_1.8s_var(--ease-smooth)_infinite]",
            )}
            style={{ background: ACCENT_SWATCHES[option] }}
          />
        ))}
        <span className="ml-1 font-dotmatrix text-xs text-muted-foreground uppercase">
          {accent}
        </span>
      </div>

      <div className="mt-5">
        <Input
          aria-label="Component search"
          placeholder={`Search ${DEMOS.length} components…`}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={() => navigate("components/button")}>
          Deploy
        </Button>
        <Button size="sm" variant="secondary">
          Schedule
        </Button>
        <Button size="sm" variant="ghost" onClick={() => navigate("tokens")}>
          Tokens
        </Button>
        <span className="ml-auto font-dotmatrix text-[0.65rem] text-muted-foreground">
          --BRAND · LIVE ONLY
        </span>
      </div>
    </div>
  )
}

function HeroStage() {
  const spotlight = useSpotlight()
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState<HeroStageTab>("agents")
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const paused = hovered || focused

  /* Auto-rotate every 6s; the interval resets on manual switch (active is a
     dependency) and never runs while hovered/focused or under reduced motion. */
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
      onMouseMove={spotlight.onMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setFocused(false)
        }
      }}
      className="group relative flex min-h-[20rem] flex-col overflow-hidden rounded-3xl bg-card xl:min-h-[30rem] [box-shadow:var(--shadow-card),inset_0_1px_0_0_rgb(255_255_255/0.05)]"
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black,transparent)]",
          DOTTED_GRID,
        )}
      />

      <SpotlightOverlay />
      <SpotlightCursorDot />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-5 pt-5 sm:px-6">
        <p className="flex items-center gap-2 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          <span aria-hidden className="s02-breathe size-1.5 rounded-full bg-brand" />
          Live preview
        </p>

        <div
          role="tablist"
          aria-label="Live preview"
          className="flex flex-wrap gap-1 rounded-full bg-muted p-1"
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
                  "rounded-full px-3 py-1.5 text-xs font-normal outline-none transition-[background-color,color,box-shadow] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
                  selected
                    ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="relative z-10 flex flex-1 items-center justify-center px-5 py-6 sm:px-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            role="tabpanel"
            id={`hero-stage-panel-${active}`}
            aria-labelledby={`hero-stage-tab-${active}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={easeSmooth}
            className="w-full max-w-xl"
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
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-5 pb-5 sm:px-6">
          <p className="min-w-0 truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
            {activeTab.caption}
          </p>
          <button
            type="button"
            onClick={() => navigate(activeTab.slug)}
            className="flex shrink-0 items-center gap-1.5 rounded-full text-xs font-normal text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-brand focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            Open {activeTab.label.toLowerCase()}
            <ArrowUpRight weight="light" className="size-3.5" />
          </button>
        </div>
      ) : null}
    </div>
  )
}

function Hero() {
  const magnetic = useMagnetic()
  const reduceMotion = useReducedMotion()
  const [heroManager, setHeroManager] = useState<PackageManager>("npm")
  const heroCommand = PACKAGE_MANAGERS.find((option) => option.value === heroManager)?.command
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })
  /* Aurora-only lag: translateY tween over the hero's exit, overscanned so
     no edge ever shows. Disabled outright under reduced motion. */
  const auroraY = useTransform(scrollYProgress, [0, 1], [0, 72])

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden rounded-3xl px-6 pt-16 pb-14 sm:px-10 sm:pt-24 sm:pb-20 lg:pt-28"
    >
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          style={reduceMotion ? undefined : { y: auroraY }}
          className="absolute inset-x-0 -inset-y-20"
        >
          <div className="aurora-bg absolute inset-0 opacity-60">
            <div className="aurora-layer" />
          </div>
        </motion.div>
        <div
          className={cn(
            "absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_0%,black,transparent)]",
            DOTTED_GRID,
          )}
        />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={fadeUp} className="flex items-center justify-between gap-4">
          <p className="text-micro">Kumi · Component Library</p>
          <p className="hidden font-dotmatrix text-xs text-muted-foreground sm:block">
            V0.1.0 · BASE UI + REACT 19
          </p>
        </motion.div>

        <div className="mt-10 grid items-center gap-10 sm:mt-12 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:gap-12">
          <motion.div variants={fadeUp}>
            <h1
              aria-label="Infrastructure for the agentic era"
              className="max-w-2xl text-4xl leading-[0.98] font-semibold tracking-tighter text-foreground min-[420px]:text-5xl sm:text-6xl lg:text-7xl xl:text-6xl"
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
                      word.accent && "font-emphasis",
                    )}
                  >
                    {word.text}
                  </motion.span>
                ))}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed font-normal text-muted-foreground">
              A matte, borderless component library built on Base UI. Every
              surface is token-driven, every motion is an eased tween, and one
              accent hue is reserved for what is live.
            </p>

            <div className="mt-7 flex max-w-xl flex-wrap items-center gap-3 rounded-2xl bg-card px-4 py-3 shadow-[var(--shadow-card)]">
              <p className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-muted-foreground">
                <span className="text-brand">$</span> {heroCommand}
              </p>
              <div
                role="group"
                aria-label="Package manager"
                className="flex shrink-0 gap-0.5 rounded-full bg-muted p-0.5"
              >
                {PACKAGE_MANAGERS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={heroManager === option.value}
                    aria-label={`Install with ${option.label}`}
                    onClick={() => setHeroManager(option.value)}
                    className={cn(
                      "rounded-full px-2.5 py-1 font-dotmatrix text-[0.65rem] outline-none transition-[background-color,color,box-shadow] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
                      heroManager === option.value
                        ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <span
                ref={magnetic.ref}
                onMouseMove={magnetic.onMouseMove}
                onMouseLeave={magnetic.onMouseLeave}
                className="inline-flex transition-transform duration-200 ease-[var(--ease-spring)] will-change-transform"
              >
                <Button
                  data-icon="inline-end"
                  className={CTA_ARROW}
                  onClick={() => navigate("components/button")}
                >
                  Browse components
                  <ArrowRight weight="light" />
                </Button>
              </span>
              <Button variant="secondary" onClick={() => navigate("tokens")}>
                Design tokens
              </Button>
              <Button variant="ghost" onClick={() => navigate("showcase")}>
                Full showcase
              </Button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-card px-3 py-1 font-dotmatrix text-[0.65rem] text-foreground shadow-[var(--shadow-surface)]">
                V0.1.0
              </span>
              <span className="rounded-full bg-card px-3 py-1 font-dotmatrix text-[0.65rem] text-muted-foreground shadow-[var(--shadow-surface)]">
                MIT
              </span>
              <span className="rounded-full bg-card px-3 py-1 font-dotmatrix text-[0.65rem] text-muted-foreground shadow-[var(--shadow-surface)]">
                <span className="text-brand">{DEMOS.length}</span> COMPONENTS
              </span>
              <span className="rounded-full bg-card px-3 py-1 font-dotmatrix text-[0.65rem] text-muted-foreground shadow-[var(--shadow-surface)]">
                BASE UI + REACT 19
              </span>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="min-w-0">
            <HeroStage />
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          className="mt-14 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-8 sm:mt-16 sm:grid-cols-4"
        >
          <Stat label="Components">
            <CountUp value={DEMOS.length} />
          </Stat>
          <Stat label="Themes">
            0<CountUp value={3} />
          </Stat>
          <Stat label="Springs">
            0<CountUp value={0} />
          </Stat>
          <div>
            <p className="text-micro">Status</p>
            <div className="mt-2">
              <LiveBadge>LIVE</LiveBadge>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

function ComponentMarquee() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]
  return (
    <div
      aria-label={`${MARQUEE_ITEMS.length} components`}
      className="mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
    >
      <div className="s02-marquee flex w-max items-center gap-8 pr-8">
        {doubled.map((demo, index) => (
          <span
            key={`${demo.slug}-${index}`}
            aria-hidden={index >= MARQUEE_ITEMS.length}
            className="flex shrink-0 items-center gap-8"
          >
            <span className="font-dotmatrix text-xs tracking-widest whitespace-nowrap text-muted-foreground uppercase">
              {demo.title}
            </span>
            <span aria-hidden className="size-1 rounded-full bg-brand/70" />
          </span>
        ))}
      </div>
    </div>
  )
}

function ThemePlayground() {
  const { theme, setTheme, accent, setAccent } = useTheme()

  return (
    <section className="mt-20 sm:mt-24">
      <SectionHeading
        index="01"
        eyebrow="Live themes"
        title="One token swap repaints everything"
        description="This strip drives the real ThemeProvider — switch the theme or accent and the whole page remaps with it, not just this card."
      />

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className={cn("mt-6 grid gap-6 rounded-3xl bg-card p-6 shadow-[var(--shadow-card)] sm:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]", HOVER_LIFT)}
      >
        <div>
          <p className="text-micro">Theme</p>
          <div className="mt-3 flex flex-wrap">
            <SegmentedControl
              size="sm"
              value={theme}
              onValueChange={(value) =>
                setTheme(value === "light" ? "light" : "dark")
              }
              options={[
                { value: "dark", label: "Dark" },
                
                { value: "light", label: "Light" },
              ]}
            />
          </div>

          <p className="text-micro mt-8">Accent</p>
          <div
            className="mt-3 flex flex-wrap items-center gap-2"
            role="radiogroup"
            aria-label="Accent"
          >
            {ACCENTS.map((option) => (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={accent === option}
                aria-label={`${option} accent`}
                onClick={() => setAccent(option)}
                className={cn(
                  "flex size-8 items-center justify-center rounded-full outline-none transition-transform duration-200 ease-[var(--ease-snappy)] hover:scale-110 active:scale-95 focus-visible:ring-3 focus-visible:ring-ring/50",
                  accent === option &&
                    "relative ring-2 ring-ring ring-offset-2 ring-offset-card after:pointer-events-none after:absolute after:-inset-1 after:rounded-full after:ring-2 after:ring-ring/60 after:content-[''] after:[animation:s02-breathe_1.8s_var(--ease-smooth)_infinite]",
                )}
                style={{ background: ACCENT_SWATCHES[option] }}
              />
            ))}
            <span className="ml-1 font-dotmatrix text-xs text-muted-foreground uppercase">
              {accent}
            </span>
          </div>

          <p className="mt-8 max-w-sm text-sm font-normal text-muted-foreground">
            <span className="text-brand">Live systems</span> stay the loudest
            thing on screen — whichever accent you pick. Everything else stays
            monochrome.
          </p>
          <p className="mt-4 font-dotmatrix text-xs text-muted-foreground">
            {theme.toUpperCase()} · {accent.toUpperCase()} · --BRAND
          </p>
        </div>

        <div className="rounded-2xl bg-background p-5 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span
                aria-hidden
                className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-foreground font-dotmatrix text-xs text-background"
              >
                A
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-normal text-foreground">
                  Agent run
                </p>
                <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                  00:04:12 · 128 ONLINE
                </p>
              </div>
            </div>
            <LiveBadge>RUNNING</LiveBadge>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Button size="sm" onClick={() => navigate("components/agent-card")}>
              Deploy
            </Button>
            <Button size="sm" variant="secondary" onClick={() => navigate("components/progress")}>
              View run
            </Button>
            <Button size="sm" variant="ghost" onClick={() => navigate("tokens")}>
              Tokens
            </Button>
            <Badge className="ml-auto bg-brand/10 font-dotmatrix text-brand">
              {accent.toUpperCase()}
            </Badge>
          </div>

          <div className="mt-6">
            <Progress value={72} className="w-full">
              <ProgressLabel className="font-normal">Indexing</ProgressLabel>
              <ProgressValue className="font-dotmatrix">
                {(_, value) => `${String(value ?? 0)}%`}
              </ProgressValue>
            </Progress>
          </div>

          <div className="mt-6">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-sm font-normal text-foreground">Runs / hour</p>
              <p className="font-dotmatrix text-xs text-brand">128/HR</p>
            </div>
            <Sparkline data={SPARK_DATA} label="Runs per hour" className="mt-2" />
          </div>
        </div>
      </motion.div>
    </section>
  )
}

function SignatureThemingDemo() {
  const spotlight = useSpotlight()
  const { theme, accent } = useTheme()

  return (
    <div
      onMouseMove={spotlight.onMouseMove}
      className={cn(
        "group relative rounded-3xl bg-card p-5 shadow-[var(--shadow-card)] sm:p-6",
        HOVER_LIFT,
      )}
    >
      <SpotlightOverlay />
      <div className="flex items-center justify-between gap-3">
        <p className="text-micro">Live tokens</p>
        <Badge className="bg-brand/10 font-dotmatrix text-brand">
          {accent.toUpperCase()}
        </Badge>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-background p-4 shadow-[var(--shadow-card)]">
          <p className="text-micro">Accent · --brand</p>
          <div className="mt-3 flex items-center gap-2.5">
            <span
              aria-hidden
              className="size-6 shrink-0 rounded-full"
              style={{ background: ACCENT_SWATCHES[accent] }}
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-normal text-foreground capitalize">
                {accent}
              </p>
              <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                LIVE ONLY · 10% TINT MAX
              </p>
            </div>
          </div>
          <div className="mt-4">
            <LiveBadge>RUNNING</LiveBadge>
          </div>
        </div>

        <div className="rounded-2xl bg-background p-4 shadow-[var(--shadow-card)]">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-micro">Progress</p>
            <p className="font-dotmatrix text-xs text-brand">72%</p>
          </div>
          <Progress value={72} className="mt-3 w-full">
            <ProgressLabel className="sr-only font-normal">Indexing</ProgressLabel>
            <ProgressValue className="sr-only font-dotmatrix">
              {(_, value) => `${String(value ?? 0)}%`}
            </ProgressValue>
          </Progress>
          <Sparkline data={SPARK_DATA} label="Runs per hour" className="mt-4" />
        </div>
      </div>

      <p className="mt-4 font-dotmatrix text-[0.65rem] text-muted-foreground">
        SET IN 01 ABOVE — THIS CLUSTER FOLLOWS · {theme.toUpperCase()} ·{" "}
        {accent.toUpperCase()}
      </p>

      <div className="mt-5">
        <CodeBlock label="tsx" code={THEME_PROVIDER_CODE} />
      </div>
    </div>
  )
}

function Signature() {
  const spotlight = useSpotlight()

  return (
    <section className="mt-20 sm:mt-24">
      <SectionHeading
        index="02"
        eyebrow="Signature"
        title="Built for agents, themed in one swap"
        description="Two compositions the library exists for: live agent state on a quiet rail, and a single accent token that repaints only what is live."
      />

      <div className="mt-10 grid gap-16 sm:mt-12">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
          >
            <p className="font-dotmatrix text-xs text-brand">AGENTS</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
              Agent orchestration, composed live
            </h3>
            <p className="mt-3 max-w-md text-base leading-relaxed font-normal text-muted-foreground">
              An activity rail over an execution plan — the stream narrates,
              the checklist keeps score. Both are real primitives, wired to
              the same run state.
            </p>
            <ul className="mt-6 max-w-md space-y-2.5">
              {[
                "Events land on a hairline rail; the live one breathes in --brand.",
                "Done steps strike through, running spins, pending waits quietly.",
                "Reduced motion collapses the stagger to a plain, instant list.",
              ].map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2.5 text-sm font-normal text-muted-foreground"
                >
                  <span
                    aria-hidden
                    className="mt-[7px] size-1.5 shrink-0 rounded-full bg-brand"
                  />
                  {line}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => navigate("components/agent-activity-stream")}
              >
                Activity stream
                <ArrowUpRight weight="light" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => navigate("components/task-checklist")}
              >
                Task checklist
              </Button>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            onMouseMove={spotlight.onMouseMove}
            className={cn(
              "group relative rounded-3xl bg-card p-5 shadow-[var(--shadow-card)] sm:p-6",
              HOVER_LIFT,
            )}
          >
            <SpotlightOverlay />
            <div className="flex items-center justify-between gap-3">
              <p className="text-micro">Live composition</p>
              <LiveBadge>RUNNING</LiveBadge>
            </div>
            <div className="mt-5 rounded-2xl bg-background p-5 shadow-[var(--shadow-card)]">
              <AgentActivityStream events={[...SIGNATURE_EVENTS]} className="max-w-none" />
              <TaskChecklist
                steps={[...SIGNATURE_STEPS]}
                className="mt-6 max-w-none"
              />
            </div>
            <p className="mt-4 font-dotmatrix text-[0.65rem] text-muted-foreground">
              AGENT-ACTIVITY-STREAM + TASK-CHECKLIST · ONE RUN STATE
            </p>
          </motion.div>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="lg:order-2"
          >
            <p className="font-dotmatrix text-xs text-brand">THEMING</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
              One provider, every surface
            </h3>
            <p className="mt-3 max-w-md text-base leading-relaxed font-normal text-muted-foreground">
              Wrap the app once. Theme and accent cascade through tokens, so
              components never branch on theme — and the accent you picked in
              the playground above is already driving this cluster.
            </p>
            <ul className="mt-6 max-w-md space-y-2.5">
              {[
                "Dark by default; light is a token remap, not a fork.",
                "Accent rides data-accent and persists — teal stays the default.",
                "Flush the tokens once and every demo, page, and card follows.",
              ].map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2.5 text-sm font-normal text-muted-foreground"
                >
                  <span
                    aria-hidden
                    className="mt-[7px] size-1.5 shrink-0 rounded-full bg-brand"
                  />
                  {line}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => navigate("theming")}
              >
                Theming docs
                <ArrowUpRight weight="light" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => navigate("create")}
              >
                Theme generator
              </Button>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="lg:order-1"
          >
            <SignatureThemingDemo />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function BentoGrid() {
  const spotlight = useSpotlight()

  return (
    <section className="mt-20 sm:mt-24">
      <SectionHeading
        index="03"
        eyebrow="Live pieces"
        title="Live components, not screenshots"
        description="Real primitives from the library, rendered in place. Hover to feel the lift — elevation through shadow, never a border."
      />

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          onMouseMove={spotlight.onMouseMove}
          className={cn("group relative rounded-2xl bg-card p-5 shadow-[var(--shadow-card)]", HOVER_LIFT)}
        >
          <SpotlightOverlay />
          <div className="flex items-center justify-between gap-3">
            <p className="text-micro">Core</p>
            <span aria-hidden className="size-1.5 rounded-full bg-muted-foreground/40" />
          </div>
          <h3 className="mt-3 text-base font-normal text-foreground">Button</h3>
          <p className="mt-1 text-sm font-normal text-muted-foreground">
            Six variants, eased press physics. No springs.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Button size="sm" onClick={() => navigate("components/button")}>
              Deploy
            </Button>
            <Button size="sm" variant="secondary">
              Schedule
            </Button>
            <Button size="sm" variant="outline">
              Export
            </Button>
            <Button size="sm" variant="ghost">
              Dismiss
            </Button>
            <Button size="sm" variant="destructive">
              Stop run
            </Button>
          </div>
          <p className="mt-5 font-dotmatrix text-[0.65rem] text-muted-foreground">
            HOVER 1.015 · PRESS 0.985
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          onMouseMove={spotlight.onMouseMove}
          className={cn("group relative rounded-2xl bg-card p-5 shadow-[var(--shadow-card)]", HOVER_LIFT)}
        >
          <SpotlightOverlay />
          <div className="flex items-center justify-between gap-3">
            <p className="text-micro">Data display</p>
            <LiveBadge>LIVE</LiveBadge>
          </div>
          <h3 className="mt-3 text-base font-normal text-foreground">Sparkline</h3>
          <p className="mt-1 text-sm font-normal text-muted-foreground">
            The brand hue draws the line that matters.
          </p>
          <Sparkline data={SPARK_DATA} label="Runs per hour" className="mt-5" />
          <div className="mt-4 flex items-baseline justify-between gap-3 font-dotmatrix text-xs text-muted-foreground">
            <span>
              RUNS <span className="text-foreground"><CountUp value={128} /></span>
            </span>
            <span>
              ERR <span className="text-brand">00</span>
            </span>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          onMouseMove={spotlight.onMouseMove}
          className={cn("group relative rounded-2xl bg-card p-5 shadow-[var(--shadow-card)] md:col-span-2 lg:col-span-1", HOVER_LIFT)}
        >
          <SpotlightOverlay />
          <div className="flex items-center justify-between gap-3">
            <p className="text-micro">Data display</p>
            <span aria-hidden className="size-1.5 rounded-full bg-muted-foreground/40" />
          </div>
          <h3 className="mt-3 text-base font-normal text-foreground">Gauge</h3>
          <p className="mt-1 text-sm font-normal text-muted-foreground">
            A quiet meter for capacity and confidence.
          </p>
          <div className="mt-4 flex justify-center">
            <Gauge value={72} label="Uptime" />
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          onMouseMove={spotlight.onMouseMove}
          className={cn("group relative rounded-2xl bg-card p-5 shadow-[var(--shadow-card)] md:col-span-2 lg:col-span-3", HOVER_LIFT)}
        >
          <SpotlightOverlay />
          <div className="flex items-center justify-between gap-3">
            <p className="text-micro">Agents</p>
            <LiveBadge>RUNNING</LiveBadge>
          </div>
          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-base font-normal text-foreground">Agent activity</h3>
            <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">
              RUN #A013F · 00:09 ELAPSED
            </p>
          </div>

          <div className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
            {AGENT_ROWS.map((row) => (
              <div key={row.label} className="flex items-center gap-2.5">
                {row.state === "running" ? (
                  <span
                    aria-hidden
                    className="s02-breathe size-1.5 shrink-0 rounded-full bg-brand"
                  />
                ) : row.state === "done" ? (
                  <span
                    aria-hidden
                    className="size-1.5 shrink-0 rounded-full bg-foreground"
                  />
                ) : (
                  <span
                    aria-hidden
                    className="size-1.5 shrink-0 rounded-full bg-muted-foreground/40"
                  />
                )}
                <span className="font-dotmatrix text-xs text-muted-foreground">
                  {row.time}
                </span>
                <span
                  className={cn(
                    "truncate text-sm font-normal",
                    row.state === "pending"
                      ? "text-muted-foreground"
                      : "text-foreground",
                  )}
                >
                  {row.label}
                </span>
              </div>
            ))}
          </div>

          <div
            aria-hidden
            className="mt-5 flex items-center gap-3 rounded-xl bg-background px-4 py-3 shadow-[var(--shadow-card)]"
          >
            <span className="s02-breathe size-1.5 shrink-0 rounded-full bg-brand" />
            <p className="min-w-0 truncate font-dotmatrix text-xs text-muted-foreground">
              agent · drafting with 12 sources
            </p>
            <span className="s02-caret-blink h-3.5 w-px shrink-0 bg-brand" />
            <span className="ml-auto hidden font-dotmatrix text-[0.65rem] text-muted-foreground sm:block">
              1,284 TOKENS
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function ComponentsIndex() {
  const spotlight = useSpotlight()
  const groups = demosByCategory()

  return (
    <section className="mt-20 sm:mt-24">
      <SectionHeading
        index="04"
        eyebrow="Components index"
        title="Every surface, by category"
        description="The full catalog grouped the way the library is built — foundations first, domain pieces last. Pick a category to open its first component."
      />

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="mt-8 flex flex-wrap items-end gap-x-5 gap-y-2"
      >
        <p className="font-dotmatrix text-4xl leading-none text-foreground sm:text-5xl">
          <CountUp value={DEMOS.length} />
        </p>
        <p className="pb-1.5 text-sm font-normal text-muted-foreground">
          components across {groups.length} categories — every one rendered
          live in this viewer.
        </p>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {groups.map((group, index) => {
          const first = group.demos[0]
          if (!first) return null
          const visible = group.demos.slice(0, 6)
          const extra = group.demos.length - visible.length
          const count = group.demos.length

          return (
            <motion.button
              key={group.category}
              type="button"
              variants={fadeUp}
              onClick={() => navigate(`components/${first.slug}`)}
              aria-label={`Browse ${group.category} — start with ${first.title}`}
              onMouseMove={spotlight.onMouseMove}
              className={cn(
                "group relative cursor-pointer rounded-2xl bg-card p-5 text-left shadow-[var(--shadow-card)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                HOVER_LIFT,
              )}
            >
              <SpotlightOverlay />
              <div className="flex items-center justify-between gap-3">
                <span className="font-dotmatrix text-xs text-brand">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                  {String(count).padStart(2, "0")}{" "}
                  {count === 1 ? "COMPONENT" : "COMPONENTS"}
                </span>
              </div>

              <h3 className="mt-4 text-base font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] group-hover:text-brand">
                {group.category}
              </h3>
              <p className="mt-1.5 line-clamp-2 min-h-10 text-sm font-normal text-muted-foreground">
                {first.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {visible.map((demo) => (
                  <span
                    key={demo.slug}
                    className="rounded-full bg-background px-2.5 py-1 font-dotmatrix text-[0.65rem] text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] group-hover:text-foreground"
                  >
                    {demo.title}
                  </span>
                ))}
                {extra > 0 ? (
                  <span className="rounded-full bg-background px-2.5 py-1 font-dotmatrix text-[0.65rem] text-brand">
                    +{extra} more
                  </span>
                ) : null}
              </div>

              <div className="mt-5 flex items-center gap-1.5 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
                <span>Open {first.title}</span>
                <span
                  aria-hidden
                  className="inline-flex transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-hover:translate-x-1 [&_svg]:size-3.5"
                >
                  <ArrowRight weight="light" />
                </span>
              </div>
            </motion.button>
          )
        })}

        <motion.button
          type="button"
          variants={fadeUp}
          onClick={() => navigate("showcase")}
          aria-label={`Browse all ${DEMOS.length} components in the full showcase`}
          onMouseMove={spotlight.onMouseMove}
          className={cn(
            "group relative flex cursor-pointer flex-col rounded-2xl bg-card p-5 text-left shadow-[var(--shadow-card)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
            HOVER_LIFT,
          )}
        >
          <SpotlightOverlay />
          <div className="flex items-center justify-between gap-3">
            <span className="font-dotmatrix text-xs text-brand">ALL</span>
            <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
              {DEMOS.length} TOTAL
            </span>
          </div>

          <h3 className="mt-4 text-base font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] group-hover:text-brand">
            Browse all components
          </h3>
          <p className="mt-1.5 line-clamp-2 min-h-10 text-sm font-normal text-muted-foreground">
            The full gallery — search, filter, and run every demo in place
            before you copy a thing.
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-background px-2.5 py-1 font-dotmatrix text-[0.65rem] text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] group-hover:text-foreground">
              SHOWCASE
            </span>
            <span className="rounded-full bg-background px-2.5 py-1 font-dotmatrix text-[0.65rem] text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] group-hover:text-foreground">
              {groups.length} CATEGORIES
            </span>
          </div>

          <div className="mt-auto flex items-center gap-1.5 pt-5 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
            <span>Open showcase</span>
            <span
              aria-hidden
              className="inline-flex transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-hover:translate-x-1 [&_svg]:size-3.5"
            >
              <ArrowRight weight="light" />
            </span>
          </div>
        </motion.button>
      </motion.div>
    </section>
  )
}

function Install() {
  const [manager, setManager] = useState<PackageManager>("npm")

  return (
    <section className="mt-20 sm:mt-24">
      <SectionHeading
        index="05"
        eyebrow="Install"
        title="Own the source, or take the bundle"
        description="Two ways in: copy the component source through the shadcn registry, or install the compiled package."
      />

      <Tabs
        value={manager}
        onValueChange={(value) =>
          setManager(value === "pnpm" || value === "bun" ? value : "npm")
        }
        className="mt-6 gap-0"
      >
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="flex flex-wrap items-center gap-3"
        >
          <p className="text-micro">Package manager</p>
          <TabsList
            aria-label="Package manager"
            className="h-auto w-fit rounded-full bg-muted p-1"
          >
            {PACKAGE_MANAGERS.map((option) => (
              <TabsTrigger
                key={option.value}
                value={option.value}
                className="rounded-full px-3.5 py-1.5 text-xs group-data-[variant=default]/tabs-list:data-active:bg-card group-data-[variant=default]/tabs-list:data-active:shadow-[var(--shadow-surface)]"
              >
                {option.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </motion.div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
          >
            <Card className={cn("h-full", HOVER_LIFT)}>
              <CardHeader>
                <CardTitle className="font-normal">shadcn registry</CardTitle>
                <CardDescription>
                  Copies the component source into your project. You own it and
                  can restyle it.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <CodeBlock
                  label="shell"
                  code="npx shadcn@latest add @kumi/button"
                />
                <p className="mt-4 font-dotmatrix text-[0.65rem] text-muted-foreground">
                  SOURCE · TYPES · TOKENS INCLUDED
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {PACKAGE_MANAGERS.map((option) => (
            <TabsContent key={option.value} value={option.value} className="mt-0">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT}
                className="h-full"
              >
                <Card className={cn("h-full", HOVER_LIFT)}>
                  <CardHeader>
                    <CardTitle className="font-normal">npm package</CardTitle>
                    <CardDescription>
                      The compiled bundle with every component, type and the
                      token stylesheet.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-3">
                    <CodeBlock label="shell" code={option.command} />
                    <CodeBlock
                      label="tsx"
                      code={`import "@kumi/components/styles.css"\nimport { Button } from "@kumi/components"`}
                    />
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>
          ))}
        </div>
      </Tabs>
    </section>
  )
}

function Principles() {
  return (
    <section className="mt-20 sm:mt-24">
      <SectionHeading index="06" eyebrow="Principles" title="Quiet by design" />

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {PRINCIPLES.map((item, index) => (
          <motion.div
            key={item.title}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className={cn(
              "group rounded-2xl bg-card p-5 shadow-[var(--shadow-card)]",
              HOVER_LIFT,
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <span
                aria-hidden
                className="h-4 w-0.5 origin-bottom rounded-full bg-brand transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-hover:scale-y-125"
              />
              <span className="font-dotmatrix text-xs text-brand">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <p className="mt-4 text-sm font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] group-hover:text-brand">
              {item.title}
            </p>
            <p className="mt-2 text-sm font-normal text-muted-foreground">
              {item.body}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function BigCta() {
  const spotlight = useSpotlight()

  return (
    <section className="mt-20 sm:mt-24">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        onMouseMove={spotlight.onMouseMove}
        className="group relative overflow-hidden rounded-3xl px-6 py-14 sm:px-10 sm:py-20"
      >
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
          <div className="aurora-bg absolute inset-0 opacity-70">
            <div className="aurora-layer" />
          </div>
          <div
            className={cn(
              "absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,black,transparent)]",
              DOTTED_GRID,
            )}
          />
        </div>

        <SpotlightOverlay />

        <div className="mx-auto max-w-2xl text-center">
          <motion.p variants={fadeUp} className="flex items-center justify-center gap-3">
            <span className="font-dotmatrix text-xs text-brand">07</span>
            <span aria-hidden className="font-dotmatrix text-xs text-muted-foreground">
              —
            </span>
            <span className="text-micro">Ship it</span>
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="mt-5 text-4xl leading-[1.05] font-semibold tracking-tight text-foreground sm:text-5xl"
          >
            Free. MIT.{" "}
            <span className="font-emphasis">Yours to ship.</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-4 max-w-xl text-lg leading-relaxed font-normal text-muted-foreground"
          >
            Every component, token and type in one matte system. Copy the
            source, keep the license, ship the product.
          </motion.p>

          <motion.div variants={fadeUp} className="mx-auto mt-8 max-w-xl text-left">
            <CodeBlock label="shell" code="npm i @kumi/components" />
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
          >
            <Button
              data-icon="inline-end"
              className={CTA_ARROW}
              onClick={() => navigate("components/button")}
            >
              Browse components
              <ArrowRight weight="light" />
            </Button>
            <Button variant="secondary" onClick={() => navigate("create")}>
              Theme generator
            </Button>
            <Button variant="ghost" onClick={() => navigate("tokens")}>
              Design tokens
            </Button>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-6 font-dotmatrix text-[0.65rem] text-muted-foreground"
          >
            {DEMOS.length} COMPONENTS · MIT · NO SPRINGS
          </motion.p>
        </div>
      </motion.div>
    </section>
  )
}

const FOOTER_DOCS = [
  { label: "Installation", path: "installation" },
  { label: "Theming", path: "theming" },
  { label: "Design tokens", path: "tokens" },
  { label: "Create", path: "create" },
] as const

function SiteFooter() {
  return (
    <motion.footer
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      className="mt-20 sm:mt-24"
    >
      <span aria-hidden className="block h-px bg-border/40" />

      <div className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-8">
        <div>
          <p className="font-dotmatrix text-sm text-foreground">Kumi</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed font-normal text-muted-foreground">
            Matte, borderless components for the agentic era — token-driven,
            tween-only, and free under MIT.
          </p>
          <p className="mt-4 font-dotmatrix text-[0.65rem] text-muted-foreground">
            V0.1.0 · BASE UI + REACT 19
          </p>
        </div>

        <nav aria-label="Docs">
          <p className="text-micro">Docs</p>
          <ul className="mt-4 space-y-2.5">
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

        <div>
          <p className="text-micro">Components</p>
          <p className="mt-4 font-dotmatrix text-3xl leading-none text-foreground">
            <CountUp value={DEMOS.length} />
          </p>
          <p className="mt-2 text-sm font-normal text-muted-foreground">
            {DEMOS.length} live demos in the catalog.
          </p>
          <Button
            size="sm"
            variant="secondary"
            className="mt-5"
            onClick={() => navigate("showcase")}
          >
            Browse all
            <ArrowUpRight weight="light" />
          </Button>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-border/40 pt-5 sm:flex-row sm:items-center">
        <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">
          Kumi · MIT · Built on Base UI
        </p>
        <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">
          {DEMOS.length} COMPONENTS · V0.1.0 · NO SPRINGS
        </p>
      </div>
    </motion.footer>
  )
}

const LANDING_TABS = [
  { value: "overview", label: "Overview" },
  { value: "components", label: "Components" },
] as const

type LandingTab = (typeof LANDING_TABS)[number]["value"]

/*
 * Landing sub-nav: sticky directly under the hero (top-14 clears the viewer's
 * h-14 header), solid bg-background with a hairline bottom — no backdrop blur.
 * Internal state only; the URL never changes.
 */
function LandingTabBar({
  active,
  onChange,
}: {
  active: LandingTab
  onChange: (tab: LandingTab) => void
}) {
  return (
    <div className="sticky top-14 z-10 -mx-5 mt-6 border-b border-border/40 bg-background px-5 py-3 sm:-mx-10 sm:px-10 lg:-mx-14 lg:px-14">
      <div
        role="tablist"
        aria-label="Landing"
        className="mx-auto flex w-fit rounded-full bg-muted p-1"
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
                "rounded-full px-4 py-1.5 text-sm font-normal outline-none transition-[background-color,color,box-shadow] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
                selected
                  ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function Overview() {
  const [landingTab, setLandingTab] = useState<LandingTab>("overview")

  return (
    <div className="pb-10">
      <Hero />
      <LandingTabBar active={landingTab} onChange={setLandingTab} />
      {landingTab === "overview" ? (
        <div
          role="tabpanel"
          id="landing-panel-overview"
          aria-labelledby="landing-tab-overview"
        >
          <ComponentMarquee />
          <ThemePlayground />
          <Signature />
          <BentoGrid />
          <ComponentsIndex />
          <Install />
          <Principles />
          <BigCta />
          <SiteFooter />
        </div>
      ) : (
        <div
          role="tabpanel"
          id="landing-panel-components"
          aria-labelledby="landing-tab-components"
        >
          <ComponentsGrid />
        </div>
      )}
    </div>
  )
}
