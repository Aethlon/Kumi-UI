import { useEffect, useRef, useState, type ReactNode } from "react"
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react"
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react"

import { AgentActivityStream } from "@kumi/ui/agent-activity-stream"
import { AgentModeSelector } from "@kumi/ui/agent-mode-selector"
import { AttachmentTray } from "@kumi/ui/attachment-tray"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"
import { CountUp } from "@kumi/ui/count-up"
import { Gauge } from "@kumi/ui/gauge"
import { Input } from "@kumi/ui/input"
import { Progress, ProgressLabel, ProgressValue } from "@kumi/ui/progress"
import { PromptComposer } from "@kumi/ui/prompt-composer"
import { SegmentedControl } from "@kumi/ui/segmented-control"
import { Sparkline } from "@kumi/ui/sparkline"
import { TaskChecklist } from "@kumi/ui/task-checklist"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@kumi/ui/tabs"
import { easeSmooth, fadeUp, staggerContainer } from "@kumi/ui/motion"
import { useTheme } from "@kumi/ui/theme"
import { cn } from "@kumi/utils"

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
 * tweens (staggerContainer / fadeUp from @kumi/ui/motion); no springs.
 */

const VIEWPORT = { once: true, margin: "-80px" } as const

/*
 * Section reveal: fade + 8px rise on view, 60ms stagger between siblings.
 * The hero keeps the library fadeUp/staggerContainer variants untouched.
 * Reduced motion is honored globally via MotionConfig in main.tsx.
 */
const revealContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
}

const revealItem: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: easeSmooth },
}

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
  { value: "npm", label: "npm", command: "npm i @kumi/ui" },
  { value: "pnpm", label: "pnpm", command: "pnpm add @kumi/ui" },
  { value: "bun", label: "bun", command: "bun add @kumi/ui" },
]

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
    caption: "BRAND HUE + BUTTON + BADGE + INPUT",
    slug: "components/input",
  },
] as const

type HeroStageTab = (typeof HERO_STAGE_TABS)[number]["value"]

const HERO_STAGE_STEPS = [
  { label: "Read workspace index", state: "done" },
  { label: "Draft response", state: "running", detail: "00:07" },
  { label: "Await approval", state: "pending" },
] as const

const THEME_PROVIDER_CODE = `import { ThemeProvider } from "@kumi/ui"

export function App({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider defaultTheme="dark">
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
  eyebrow,
  title,
  description,
}: {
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
      <p className="text-micro">{eyebrow}</p>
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
    <div>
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
    <div>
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
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-micro">Brand hue</p>
        <Badge className="bg-brand/10 font-dotmatrix text-brand">TEAL</Badge>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <span
          aria-hidden
          className="s02-breathe size-4 shrink-0 rounded-full"
          style={{ background: "var(--brand)" }}
        />
        <span className="font-dotmatrix text-xs text-muted-foreground">
          teal · --brand · live only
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
      className="relative overflow-hidden rounded-3xl px-5 pt-8 pb-10 sm:px-10 sm:pt-24 sm:pb-16 lg:pt-28"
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
        <motion.div variants={fadeUp}>
          <p className="text-micro">Kumi · Component Library</p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 sm:mt-12 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:gap-12">
          <motion.div variants={fadeUp} className="max-w-[46ch]">
            <h1
              aria-label="Infrastructure for the agentic era"
              className="text-4xl leading-[0.98] font-semibold tracking-tighter text-foreground min-[420px]:text-5xl sm:text-6xl lg:text-7xl xl:text-6xl"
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

            <p className="mt-6 text-lg leading-relaxed font-normal text-muted-foreground">
              A matte, borderless component library built on Base UI. Every
              surface is token-driven, every motion is an eased tween, and one
              accent hue is reserved for what is live.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border/40 pt-5">
              <p className="min-w-0 font-dotmatrix text-sm break-all text-muted-foreground">
                <span className="text-brand">$</span> {heroCommand}
              </p>
              <div
                role="group"
                aria-label="Package manager"
                className="flex shrink-0 items-center gap-4"
              >
                {PACKAGE_MANAGERS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={heroManager === option.value}
                    aria-label={`Install with ${option.label}`}
                    onClick={() => setHeroManager(option.value)}
                    className={cn(
                      "pb-0.5 font-dotmatrix text-xs outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
                      heroManager === option.value
                        ? "text-foreground underline underline-offset-4"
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

            <p className="mt-7 font-dotmatrix text-[0.65rem] text-muted-foreground">
              V0.1.0 · MIT · <span className="text-brand">{DEMOS.length}</span>{" "}
              COMPONENTS · BASE UI + REACT 19
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="min-w-0">
            <HeroStage />
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          className="mt-14 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-8 border-t border-border/40 pt-8 sm:mt-16 sm:grid-cols-4"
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
      className="mt-6 border-y border-border/40 py-4"
    >
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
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
    </div>
  )
}

function ThemePlayground() {
  const { theme, setTheme } = useTheme()

  return (
    <section className="border-t border-border/40 pt-16 sm:pt-24">
      <SectionHeading
        eyebrow="Live themes"
        title="One token swap repaints everything"
        description="This strip drives the real ThemeProvider — switch the theme and the whole page remaps with it, not just this demo."
      />

      <motion.div
        variants={revealItem}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="mt-12 grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-0 lg:divide-x lg:divide-border/40"
      >
        <div className="lg:pr-10">
          <div className="flex flex-wrap">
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

          <p className="mt-8 max-w-sm text-sm font-normal text-muted-foreground">
            <span className="text-brand">Live systems</span> stay the loudest
            thing on screen — one teal brand hue, reserved for what is live.
            Everything else stays monochrome. There is no accent picker.
          </p>
          <p className="mt-4 font-dotmatrix text-xs text-muted-foreground">
            {theme.toUpperCase()} · TEAL · --BRAND
          </p>
        </div>

        <div className="min-w-0 lg:pl-10">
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
              TEAL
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
  const { theme } = useTheme()

  return (
    <div className="min-w-0">
      <div className="flex items-center justify-end gap-3">
        <Badge className="bg-brand/10 font-dotmatrix text-brand">TEAL</Badge>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-border/40">
        <div className="min-w-0 sm:pr-8">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden
              className="size-6 shrink-0 rounded-full"
              style={{ background: "var(--brand)" }}
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-normal text-foreground">Teal</p>
              <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                LIVE ONLY · 10% TINT MAX
              </p>
            </div>
          </div>
          <div className="mt-4">
            <LiveBadge>RUNNING</LiveBadge>
          </div>
        </div>

        <div className="min-w-0 sm:pl-8">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-sm font-normal text-foreground">Progress</p>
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
        SAME TOKENS · {theme.toUpperCase()} · TEAL
      </p>

      <div className="mt-5">
        <CodeBlock label="tsx" code={THEME_PROVIDER_CODE} />
      </div>
    </div>
  )
}

function Signature() {
  return (
    <section className="border-t border-border/40 pt-16 sm:pt-24">
      <SectionHeading
        eyebrow="Signature"
        title="Built for agents, themed in one swap"
        description="Two compositions the library exists for: live agent state on a quiet rail, and a single brand token reserved for what is live."
      />

      <div className="mt-12 sm:mt-16">
        <div className="grid grid-cols-1 items-center gap-8 pb-16 sm:pb-24 lg:grid-cols-2 lg:gap-12">
          <motion.div
            variants={revealItem}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="min-w-0"
          >
            <h3 className="text-2xl font-semibold tracking-tight text-foreground">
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
            variants={revealItem}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="min-w-0"
          >
            <div className="flex items-center justify-end">
              <LiveBadge>RUNNING</LiveBadge>
            </div>
            <AgentActivityStream
              events={[...SIGNATURE_EVENTS]}
              className="mt-5 max-w-none"
            />
            <TaskChecklist
              steps={[...SIGNATURE_STEPS]}
              className="mt-6 max-w-none"
            />
            <p className="mt-4 font-dotmatrix text-[0.65rem] text-muted-foreground">
              AGENT-ACTIVITY-STREAM + TASK-CHECKLIST · ONE RUN STATE
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 border-t border-border/40 pt-16 sm:pt-24 lg:grid-cols-2 lg:gap-12">
          <motion.div
            variants={revealItem}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="min-w-0 lg:order-2"
          >
            <h3 className="text-2xl font-semibold tracking-tight text-foreground">
              One provider, every surface
            </h3>
            <p className="mt-3 max-w-md text-base leading-relaxed font-normal text-muted-foreground">
              Wrap the app once. The theme cascades through tokens, so
              components never branch on theme — and the one teal brand hue
              is already driving this cluster.
            </p>
            <ul className="mt-6 max-w-md space-y-2.5">
              {[
                "Dark by default; light is a token remap, not a fork.",
                "One brand hue — teal — reserved for what is live; there is no accent picker.",
                "Flush the tokens once and every demo and page follows.",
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
            variants={revealItem}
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
  return (
    <section className="border-t border-border/40 pt-16 sm:pt-24">
      <SectionHeading
        eyebrow="Live pieces"
        title="Live components, not screenshots"
        description="Real primitives from the library, rendered in place — depth through brightness, separated by hairlines, never boxed."
      />

      <div className="mt-12 grid grid-cols-1 gap-8 sm:gap-12 md:grid-cols-2 lg:grid-cols-3">
        <motion.div
          variants={revealItem}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="border-t border-border/40 pt-8"
        >
          <h3 className="text-base font-normal text-foreground">Button</h3>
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
          variants={revealItem}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="border-t border-border/40 pt-8"
        >
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-base font-normal text-foreground">Sparkline</h3>
            <LiveBadge>LIVE</LiveBadge>
          </div>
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
          variants={revealItem}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="border-t border-border/40 pt-8 md:col-span-2 lg:col-span-1"
        >
          <h3 className="text-base font-normal text-foreground">Gauge</h3>
          <p className="mt-1 text-sm font-normal text-muted-foreground">
            A quiet meter for capacity and confidence.
          </p>
          <div className="mt-4 flex justify-center">
            <Gauge value={72} label="Uptime" />
          </div>
        </motion.div>

        <motion.div
          variants={revealItem}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="border-t border-border/40 pt-8 md:col-span-2 lg:col-span-3"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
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
            className="mt-6 flex items-center gap-3 border-t border-border/40 pt-4"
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
  const groups = demosByCategory()
  const perColumn = Math.ceil(groups.length / 3)
  const columns = [0, 1, 2]
    .map((n) => groups.slice(n * perColumn, (n + 1) * perColumn))
    .filter((column) => column.length > 0)

  return (
    <section className="border-t border-border/40 pt-16 sm:pt-24">
      <SectionHeading
        eyebrow="Components index"
        title="Every surface, by category"
        description="The full catalog grouped the way the library is built — foundations first, domain pieces last. Pick a category to open its first component."
      />

      <motion.div
        variants={revealItem}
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
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="mt-12 grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-3"
      >
        {columns.map((column, columnIndex) => (
          <div key={columnIndex} className="divide-y divide-border/40">
            {column.map((group) => {
              const first = group.demos[0]
              if (!first) return null
              const visible = group.demos.slice(0, 6)
              const extra = group.demos.length - visible.length

              return (
                <motion.button
                  key={group.category}
                  type="button"
                  variants={revealItem}
                  onClick={() => navigate(`components/${first.slug}`)}
                  aria-label={`Browse ${group.category} — start with ${first.title}`}
                  className="group block w-full cursor-pointer py-6 text-left outline-none first:pt-0 last:pb-0 focus-visible:ring-3 focus-visible:ring-ring/50"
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
                  <span className="mt-3 block space-y-1.5">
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
        className="mt-10"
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

  return (
    <section className="border-t border-border/40 pt-16 sm:pt-24">
      <SectionHeading
        eyebrow="Install"
        title="Own the source, or take the bundle"
        description="Two ways in: copy the component source through the shadcn registry, or install the compiled package."
      />

      <Tabs
        value={manager}
        onValueChange={(value) =>
          setManager(value === "pnpm" || value === "bun" ? value : "npm")
        }
        className="mt-10 gap-0"
      >
        <motion.div
          variants={revealItem}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
        >
          <TabsList variant="line" aria-label="Package manager">
            {PACKAGE_MANAGERS.map((option) => (
              <TabsTrigger key={option.value} value={option.value}>
                {option.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-8 sm:gap-12 md:grid-cols-2">
          <motion.div
            variants={revealItem}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="border-t border-border/40 pt-8"
          >
            <h3 className="text-base font-normal text-foreground">
              shadcn registry
            </h3>
            <p className="mt-2 text-sm font-normal text-muted-foreground">
              Copies the component source into your project. You own it and
              can restyle it.
            </p>
            <div className="mt-5">
              <CodeBlock
                label="shell"
                code="npx shadcn@latest add @kumi/button"
              />
            </div>
          </motion.div>

          {PACKAGE_MANAGERS.map((option) => (
            <TabsContent key={option.value} value={option.value} className="mt-0">
              <motion.div
                variants={revealItem}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT}
                className="border-t border-border/40 pt-8"
              >
                <h3 className="text-base font-normal text-foreground">
                  npm package
                </h3>
                <p className="mt-2 text-sm font-normal text-muted-foreground">
                  The compiled bundle with every component, type and the token
                  stylesheet.
                </p>
                <div className="mt-5 grid gap-3">
                  <CodeBlock label="shell" code={option.command} />
                  <CodeBlock
                    label="tsx"
                    code={`import "@kumi/ui/styles.css"\nimport { Button } from "@kumi/ui"`}
                  />
                </div>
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
    <section className="border-t border-border/40 pt-16 sm:pt-24">
      <SectionHeading eyebrow="Principles" title="Quiet by design" />

      <div className="mt-12 grid grid-cols-1 gap-8 border-t border-border/40 pt-8 sm:grid-cols-3 sm:gap-12">
        {PRINCIPLES.map((item, index) => (
          <motion.div
            key={item.title}
            variants={revealItem}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
          >
            <span className="font-dotmatrix text-xs text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="mt-4 text-base font-normal text-foreground">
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
    <section className="border-t border-border/40 pt-16 sm:pt-24">
      <motion.div
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        onMouseMove={spotlight.onMouseMove}
        className="group relative overflow-hidden rounded-3xl px-6 py-16 sm:px-12 sm:py-24"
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
          <motion.p variants={revealItem} className="text-micro">
            Ship it
          </motion.p>

          <motion.h2
            variants={revealItem}
            className="mt-5 text-4xl leading-[1.05] font-semibold tracking-tight text-foreground sm:text-5xl"
          >
            Free. MIT.{" "}
            <span className="font-emphasis">Yours to ship.</span>
          </motion.h2>

          <motion.p
            variants={revealItem}
            className="mx-auto mt-4 max-w-xl text-lg leading-relaxed font-normal text-muted-foreground"
          >
            Every component, token and type in one matte system. Copy the
            source, keep the license, ship the product.
          </motion.p>

          <motion.div variants={revealItem} className="mx-auto mt-8 max-w-xl text-left">
            <CodeBlock label="shell" code="npm i @kumi/ui" />
          </motion.div>

          <motion.div
            variants={revealItem}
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
            variants={revealItem}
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
      variants={revealItem}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      className="border-t border-border/40 pt-16 pb-12"
    >
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-8">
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
          <p className="text-sm font-normal text-foreground">Docs</p>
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
          <p className="text-sm font-normal text-foreground">Components</p>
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

      <div className="mt-12 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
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
        className="mx-auto flex w-fit items-center gap-6"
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
                "pb-0.5 text-sm font-normal outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
                selected
                  ? "text-foreground underline underline-offset-[6px]"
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
