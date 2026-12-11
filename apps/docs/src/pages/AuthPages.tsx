import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import {
  AppleLogoIcon as AppleLogo,
  ArrowLeftIcon as ArrowLeft,
  ArrowRightIcon as ArrowRight,
  CheckIcon as Check,
  CircleCheckIcon as CheckCircle,
  EnvelopeSimpleIcon as EnvelopeSimple,
  FingerprintIcon as Fingerprint,
  GithubLogoIcon as GithubLogo,
  GoogleLogoIcon as GoogleLogo,
  LockKeyIcon as LockKey,
  ShieldCheckIcon as ShieldCheck,
} from "@kumi/icons"

import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"
import { Checkbox } from "@kumi/ui/checkbox"
import { Input } from "@kumi/ui/input"
import { Label } from "@kumi/ui/label"
import { LoginForm } from "@kumi/ui/login-form"
import { Separator } from "@kumi/ui/separator"
import { SignupForm } from "@kumi/ui/signup-form"
import { cn } from "@kumi/utils"

/*
 * Auth page family — six full-page screens on one shared frame.
 *
 * AuthFrame owns the page geometry: a matte split grid (editorial brand side
 * on lg+, hidden below), a vertically centered form column capped at
 * max-w-sm, a wordmark row on top and a legal row at the bottom. Auth01
 * reuses the same frame in its centered variant, putting a card — with its
 * own header and the animated three-view switcher — in the form column.
 * Every screen is left-aligned except that centered card; labels and fields
 * stay left-aligned everywhere.
 *
 * Motion is eased tweens only: the tab pill glides (layoutId), panels swap
 * through ViewSwap (exit uses the faster exit curve), field groups enter
 * with the staggered s02-list-in utility, and every press registers with a
 * scale + tint. prefers-reduced-motion collapses all of it to the end
 * state — ViewSwap drops its travel, the CSS token layer flattens the rest.
 * Touch targets are 44px throughout (min-h-11 on every control we own).
 */

const EASE = [0.22, 1, 0.36, 1] as const
const EXIT_EASE = [0.55, 0, 1, 0.45] as const
const PILL_EASE = [0.25, 1, 0.5, 1] as const
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const YEAR = new Date().getFullYear()
const RESEND_SECONDS = 30

/* ---------------------------------------------------------------- shared -- */

function ViewSwap({ viewKey, children }: { viewKey: string; children: React.ReactNode }) {
  const reduce = useReducedMotion()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={viewKey}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
        transition={{
          duration: reduce ? 0.05 : 0.18,
          ease: EASE,
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

function Wordmark() {
  return (
    <span className="flex items-baseline gap-2">
      <span className="text-base font-semibold tracking-tight text-foreground">
        kumi<span className="text-muted-foreground">.</span>
      </span>
      <Badge variant="secondary" className="hidden sm:inline-flex">
        Pages
      </Badge>
    </span>
  )
}

interface TelemetryItem {
  label: string
  value: string
}

function AuthFrame({
  eyebrow,
  variant = "split",
  brandStatement,
  brandDescription,
  telemetry,
  contentClassName,
  children,
}: {
  eyebrow: string
  variant?: "split" | "centered"
  brandStatement?: React.ReactNode
  brandDescription?: string
  telemetry?: TelemetryItem[]
  contentClassName?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "grid min-h-[calc(100svh-3.5rem)] w-full bg-background",
        variant === "split"
          ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)]"
          : "lg:grid-cols-1",
      )}
    >
      {variant === "split" ? (
        <aside className="hidden min-w-0 flex-col justify-between gap-12 border-r border-border/35 bg-muted/20 px-8 py-8 lg:flex xl:px-12 xl:py-10">
          <div className="flex flex-col gap-10 xl:gap-12">
            <span className="flex items-center gap-2 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
              <span aria-hidden className="s02-breathe size-1.5 rounded-full bg-rx-emerald" />
              Kumi / Auth
            </span>
            <div className="flex flex-col gap-4">
              <p className="max-w-md text-4xl leading-[1.08] font-semibold tracking-tight text-balance text-foreground">
                {brandStatement}
              </p>
              {brandDescription ? (
                <p className="max-w-sm text-base leading-relaxed font-normal text-pretty text-muted-foreground">
                  {brandDescription}
                </p>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col gap-8">
            {telemetry ? (
              <dl
                aria-label="Kumi at a glance"
                className="grid grid-cols-3 gap-6 rounded-2xl border border-border/35 bg-card p-6"
              >
                {telemetry.map((item) => (
                  <div key={item.label} className="flex min-w-0 flex-col gap-1">
                    <dt className="font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
                      {item.label}
                    </dt>
                    <dd className="truncate font-dotmatrix text-xl text-foreground tabular-nums">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/35 pt-6 font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
              <span>Matte · Eased tweens</span>
              <span>MIT · © {YEAR}</span>
            </div>
          </div>
        </aside>
      ) : null}

      <section className="flex min-w-0 flex-col">
        <header className="flex items-center justify-between gap-4 border-b border-border/35 px-5 py-4 sm:px-8">
          <Wordmark />
          <span className="font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
            {eyebrow}
          </span>
        </header>

        <div className="flex flex-1 items-center justify-center px-5 py-10 sm:px-8 sm:py-12">
          <div className={cn("s02-list-in flex w-full max-w-sm flex-col gap-6", contentClassName)}>
            {children}
          </div>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-border/35 px-5 py-3 sm:px-8">
          <nav aria-label="Legal" className="flex items-center gap-4">
            {["Terms", "Privacy"].map((label) => (
              <a
                key={label}
                href="#"
                onClick={(event) => event.preventDefault()}
                className="inline-flex min-h-8 items-center rounded-md text-xs font-normal text-muted-foreground underline-offset-4 outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {label}
              </a>
            ))}
          </nav>
          <span className="font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
            © {YEAR} Kumi UI
          </span>
        </footer>
      </section>
    </div>
  )
}

function FormHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-2xl font-semibold tracking-tight text-balance text-foreground sm:text-3xl">
        {title}
      </h1>
      <p className="max-w-sm text-sm leading-relaxed font-normal text-pretty text-muted-foreground sm:text-base">
        {description}
      </p>
    </div>
  )
}

function DividerWithLabel({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3" aria-hidden>
      <Separator className="flex-1" />
      <span className="font-dotmatrix text-[0.6rem] tracking-widest whitespace-nowrap text-muted-foreground uppercase">
        {label}
      </span>
      <Separator className="flex-1" />
    </div>
  )
}

function StatusNote({
  icon,
  children,
}: {
  icon: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-start gap-2.5 rounded-lg border border-border/35 bg-muted/40 px-3 py-2.5"
    >
      <span className="mt-0.5 shrink-0" aria-hidden>
        {icon}
      </span>
      <p className="min-w-0 text-sm font-normal text-foreground">{children}</p>
    </div>
  )
}

const successIcon = <CheckCircle size={16} weight="light" className="text-rx-emerald" />
const liveDot = <span className="mt-1.5 block size-1.5 rounded-full bg-brand" />

function BackLink({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <Button
      type="button"
      variant="ghost"
      onClick={onClick}
      className="-ml-2 min-h-11 self-start gap-1.5 px-2 text-sm active:scale-[0.98]"
    >
      <ArrowLeft size={16} weight="light" aria-hidden />
      {children}
    </Button>
  )
}

function ProviderButton({
  icon,
  label,
  onClick,
}: {
  icon: React.ReactNode
  label: string
  onClick?: () => void
}) {
  return (
    <Button
      type="button"
      variant="secondary"
      onClick={onClick}
      className="min-h-11 w-full justify-start gap-2.5 px-4 active:scale-[0.98]"
    >
      {icon}
      {label}
      <ArrowRight size={16} weight="light" aria-hidden className="ml-auto text-muted-foreground" />
    </Button>
  )
}

function Panel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border/35 bg-card p-6 shadow-[var(--shadow-surface)] sm:p-8",
        className,
      )}
    >
      {children}
    </div>
  )
}

/* ------------------------------------------------------------- auth 01 -- */

type AuthView = "signin" | "signup" | "reset"

const AUTH_VIEWS: ViewOption<AuthView>[] = [
  { id: "signin", label: "Sign in" },
  { id: "signup", label: "Sign up" },
  { id: "reset", label: "Reset" },
]

interface ViewOption<T extends string> {
  id: T
  label: string
}

const AUTH01_COPY: Record<AuthView, { title: string; caption: string }> = {
  signin: {
    title: "Sign in to kumi.",
    caption: "Welcome back — pick up where you left off.",
  },
  signup: {
    title: "Create your account",
    caption: "One workspace for your team, set up in about a minute.",
  },
  reset: {
    title: "Reset your password",
    caption: "We email a one-time link to the address on the account.",
  },
}

function ViewTabs<T extends string>({
  views,
  value,
  onChange,
  pillId,
}: {
  views: ViewOption<T>[]
  value: T
  onChange: (next: T) => void
  pillId: string
}) {
  const tabs = React.useRef<Array<HTMLButtonElement | null>>([])

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return
    event.preventDefault()
    const index = views.findIndex((view) => view.id === value)
    const delta = event.key === "ArrowRight" ? 1 : -1
    const next = views[(index + delta + views.length) % views.length]
    onChange(next.id)
    tabs.current[views.indexOf(next)]?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label="Auth view"
      onKeyDown={handleKeyDown}
      className="grid w-full grid-cols-3 gap-1 rounded-lg border border-border/35 bg-muted/40 p-1"
    >
      {views.map((view, index) => {
        const active = view.id === value
        return (
          <button
            key={view.id}
            ref={(node) => {
              tabs.current[index] = node
            }}
            type="button"
            role="tab"
            id={`${pillId}-tab-${view.id}`}
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(view.id)}
            className={cn(
              "relative flex min-h-11 items-center justify-center rounded-md px-2 text-sm font-normal outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98]",
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {active ? (
              <motion.span
                layoutId={`${pillId}-pill`}
                aria-hidden
                className="absolute inset-0 rounded-md bg-background shadow-[var(--shadow-surface)]"
                transition={{ duration: 0.25, ease: PILL_EASE }}
              />
            ) : null}
            <span className="relative">{view.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export function Auth01Page() {
  const [view, setView] = React.useState<AuthView>("signin")
  const [resetEmail, setResetEmail] = React.useState("")
  const [resetSent, setResetSent] = React.useState(false)
  const [notice, setNotice] = React.useState<string | null>(null)

  const copy = AUTH01_COPY[view]
  const resetValid = EMAIL_PATTERN.test(resetEmail.trim())

  function switchView(next: AuthView) {
    setView(next)
    setNotice(null)
    setResetSent(false)
  }

  return (
    <AuthFrame variant="centered" eyebrow="kumi. / pages / auth 01" contentClassName="max-w-md">
      <Panel>
        <div className="s02-list-in flex flex-col gap-6 sm:gap-8">
          <header className="flex flex-col items-center gap-2 text-center">
            <h1 className="text-2xl font-semibold tracking-tight text-balance text-foreground sm:text-3xl">
              {copy.title}
            </h1>
            <p className="max-w-xs text-sm leading-relaxed font-normal text-pretty text-muted-foreground">
              {copy.caption}
            </p>
          </header>

          <ViewTabs views={AUTH_VIEWS} value={view} onChange={switchView} pillId="auth01" />

          <ViewSwap viewKey={view}>
            {view === "signin" ? (
              <div
                onClickCapture={(event) => {
                  const anchor = (event.target as HTMLElement).closest('a[href="#reset-password"]')
                  if (anchor) {
                    event.preventDefault()
                    switchView("reset")
                  }
                }}
              >
                <LoginForm
                  forgotHref="#reset-password"
                  onSubmit={(values) => setNotice(`Signed in as ${values.email}`)}
                />
              </div>
            ) : null}

            {view === "signup" ? (
              <SignupForm onSubmit={(values) => setNotice(`Account created for ${values.name}`)} />
            ) : null}

            {view === "reset" ? (
              <form
                className="flex flex-col gap-6"
                onSubmit={(event) => {
                  event.preventDefault()
                  if (!resetValid) return
                  setResetSent(true)
                }}
              >
                <div className="flex flex-col gap-2">
                  <Label htmlFor="auth01-reset-email">Email</Label>
                  <Input
                    id="auth01-reset-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@workspace.com"
                    value={resetEmail}
                    onChange={(event) => {
                      setResetEmail(event.target.value)
                      setResetSent(false)
                    }}
                    aria-invalid={resetEmail && !resetValid ? true : undefined}
                    aria-describedby="auth01-reset-hint"
                    className="min-h-11 sm:min-h-11"
                  />
                  <p
                    id="auth01-reset-hint"
                    aria-live="polite"
                    className="font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase"
                  >
                    {resetEmail && !resetValid
                      ? "Enter a valid email to continue"
                      : "Link expires in 30 minutes"}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  {resetSent ? (
                    <StatusNote icon={successIcon}>
                      Link sent to{" "}
                      <span className="font-dotmatrix text-xs break-all">{resetEmail.trim()}</span>
                    </StatusNote>
                  ) : null}
                  <Button
                    type="submit"
                    className="min-h-11 w-full gap-1.5"
                    disabled={!resetValid}
                  >
                    {resetSent ? "Send again" : "Send reset link"}
                    <ArrowRight size={16} weight="light" aria-hidden data-icon="inline-end" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    className="min-h-11 w-full gap-1.5"
                    onClick={() => switchView("signin")}
                  >
                    <ArrowLeft size={16} weight="light" aria-hidden />
                    Back to sign in
                  </Button>
                </div>
              </form>
            ) : null}
          </ViewSwap>

          <AnimatePresence initial={false}>
            {notice ? (
              <motion.div
                key="auth01-notice"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.12, ease: EXIT_EASE } }}
                transition={{ duration: 0.18, ease: EASE }}
              >
                <StatusNote icon={successIcon}>
                  <span className="font-dotmatrix text-xs tracking-wide uppercase">{notice}</span>
                </StatusNote>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </Panel>
    </AuthFrame>
  )
}

/* ------------------------------------------------------------- auth 02 -- */

export function Auth02Page() {
  const [notice, setNotice] = React.useState<string | null>(null)

  return (
    <AuthFrame
      eyebrow="kumi. / pages / auth 02"
      brandStatement={
        <>
          Every run, one honest <span className="font-emphasis text-brand">surface.</span>
        </>
      }
      brandDescription="Kumi keeps agent runs, reviews and telemetry together — without a maze of dashboards."
      telemetry={[
        { label: "Components", value: "1,289" },
        { label: "Tests", value: "4,756" },
        { label: "License", value: "MIT" },
      ]}
    >
      <FormHeading
        title="Sign in to your workspace"
        description="Continue with a provider, or use your work email and password."
      />

      <div className="flex flex-col gap-3">
        <ProviderButton
          icon={<GoogleLogo size={16} weight="light" aria-hidden />}
          label="Continue with Google"
          onClick={() => setNotice("Google")}
        />
        <ProviderButton
          icon={<GithubLogo size={16} weight="light" aria-hidden />}
          label="Continue with GitHub"
          onClick={() => setNotice("GitHub")}
        />
        <ProviderButton
          icon={<Fingerprint size={16} weight="light" aria-hidden />}
          label="Continue with SSO"
          onClick={() => setNotice("your identity provider")}
        />
        <AnimatePresence initial={false}>
          {notice ? (
            <motion.div
              key="auth02-notice"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12, ease: EXIT_EASE } }}
              transition={{ duration: 0.18, ease: EASE }}
            >
              <StatusNote icon={liveDot}>
                Redirecting to{" "}
                <span className="font-dotmatrix text-xs tracking-wide uppercase">{notice}</span>…
              </StatusNote>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <DividerWithLabel label="or email" />

      <LoginForm forgotHref="#" forgotLabel="Forgot password?" submitLabel="Sign in" />
    </AuthFrame>
  )
}

/* ------------------------------------------------------------- auth 03 -- */

function EnvelopeTile({ verified = false }: { verified?: boolean }) {
  return (
    <span className="relative grid size-12 shrink-0 place-items-center rounded-2xl bg-muted text-foreground ring-1 ring-border/35">
      <EnvelopeSimple size={22} weight="light" aria-hidden />
      {verified ? (
        <span
          aria-hidden
          className="absolute -right-1 -bottom-1 grid size-5 place-items-center rounded-full bg-rx-emerald text-background ring-2 ring-background"
        >
          <Check size={12} weight="light" />
        </span>
      ) : null}
    </span>
  )
}

export function Auth03Page() {
  const [email, setEmail] = React.useState("")
  const [sentEmail, setSentEmail] = React.useState("")
  const [sent, setSent] = React.useState(false)
  const [seconds, setSeconds] = React.useState(RESEND_SECONDS)
  const [resends, setResends] = React.useState(0)
  const [info, setInfo] = React.useState<string | null>(null)
  const valid = EMAIL_PATTERN.test(email.trim())

  React.useEffect(() => {
    if (!sent || seconds <= 0) return
    const timer = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000)
    return () => window.clearInterval(timer)
  }, [seconds, sent])

  function sendLink() {
    setSentEmail(email.trim())
    setSent(true)
    setSeconds(RESEND_SECONDS)
    setResends(0)
    setInfo(null)
  }

  function resend() {
    setSeconds(RESEND_SECONDS)
    setResends((count) => count + 1)
  }

  function changeEmail() {
    setSent(false)
    setResends(0)
    setSeconds(RESEND_SECONDS)
  }

  return (
    <AuthFrame
      eyebrow="kumi. / pages / auth 03"
      brandStatement={
        <>
          No <span className="font-emphasis text-brand">password</span> to forget, ever again.
        </>
      }
      brandDescription="A one-time link replaces the password. Open it, and you're in — on any device you already trust."
      telemetry={[
        { label: "Link ttl", value: "15m" },
        { label: "Passwords", value: "0" },
        { label: "Delivery", value: "<5s" },
      ]}
    >
      <ViewSwap viewKey={sent ? "sent" : "form"}>
        {sent ? (
          <div className="s02-list-in flex flex-col gap-6">
            <BackLink onClick={changeEmail}>Back</BackLink>
            <EnvelopeTile verified />
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl font-semibold tracking-tight text-balance text-foreground sm:text-3xl">
                Check your inbox
              </h1>
              <p className="max-w-sm text-sm leading-relaxed font-normal text-pretty text-muted-foreground sm:text-base">
                Open the link on this device to finish signing in. It expires in 15 minutes.
              </p>
            </div>

            <div className="flex flex-col gap-1 rounded-xl border border-border/35 bg-muted/40 p-4">
              <span className="font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
                Link sent to
              </span>
              <span className="font-dotmatrix text-sm break-all text-foreground">
                {sentEmail.toUpperCase()}
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <Button
                type="button"
                variant="secondary"
                className="min-h-11 w-full"
                disabled={seconds > 0}
                onClick={resend}
              >
                {seconds > 0 ? `Resend in ${seconds}s` : "Resend link"}
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="min-h-11 w-full"
                onClick={changeEmail}
              >
                Use another email
              </Button>
              {resends > 0 ? (
                <p
                  role="status"
                  aria-live="polite"
                  className="text-center font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase"
                >
                  Link sent again · {resends}
                </p>
              ) : null}
            </div>
          </div>
        ) : (
          <div className="s02-list-in flex flex-col gap-6">
            <EnvelopeTile />
            <FormHeading
              title="Sign in without a password"
              description="Enter your email and we'll send a one-time link. No password to remember — or forget."
            />
            <form
              className="flex flex-col gap-4"
              onSubmit={(event) => {
                event.preventDefault()
                if (valid) sendLink()
              }}
            >
              <div className="flex flex-col gap-2">
                <Label htmlFor="auth03-email">Email</Label>
                <Input
                  id="auth03-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@workspace.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    setInfo(null)
                  }}
                  aria-invalid={email && !valid ? true : undefined}
                  aria-describedby="auth03-hint"
                  className="min-h-11 sm:min-h-11"
                />
                <p
                  id="auth03-hint"
                  aria-live="polite"
                  className="font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase"
                >
                  {email && !valid ? "Enter a valid email to continue" : "Link expires in 15 minutes"}
                </p>
              </div>
              <Button type="submit" className="min-h-11 w-full gap-1.5" disabled={!valid}>
                Email me a sign-in link
                <ArrowRight size={16} weight="light" aria-hidden data-icon="inline-end" />
              </Button>
              <p className="text-sm font-normal text-muted-foreground">
                Prefer a password?{" "}
                <button
                  type="button"
                  onClick={() => setInfo("auth01")}
                  className="rounded-sm text-foreground underline underline-offset-4 outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-brand focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  Sign in with password
                </button>
              </p>
              <AnimatePresence initial={false}>
                {info ? (
                  <motion.div
                    key="auth03-info"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.12, ease: EXIT_EASE } }}
                    transition={{ duration: 0.18, ease: EASE }}
                  >
                    <StatusNote icon={liveDot}>
                      Password sign-in is Auth 01 — one switch away in the page index.
                    </StatusNote>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </form>
          </div>
        )}
      </ViewSwap>
    </AuthFrame>
  )
}

/* ------------------------------------------------------------- auth 04 -- */

const PROVIDER_TILES = [
  { id: "google", label: "Google", detail: "Workspace", icon: GoogleLogo },
  { id: "github", label: "GitHub", detail: "Code", icon: GithubLogo },
  { id: "apple", label: "Apple", detail: "Apple ID", icon: AppleLogo },
  { id: "sso", label: "SSO", detail: "SAML · OIDC", icon: Fingerprint },
] as const

export function Auth04Page() {
  const [redirecting, setRedirecting] = React.useState<string | null>(null)
  const [email, setEmail] = React.useState("")
  const [emailSent, setEmailSent] = React.useState(false)
  const valid = EMAIL_PATTERN.test(email.trim())

  return (
    <AuthFrame
      eyebrow="kumi. / pages / auth 04"
      brandStatement={
        <>
          Sign in <span className="font-emphasis text-brand">once.</span> Start anywhere.
        </>
      }
      brandDescription="Google, GitHub, Apple or your own SSO. Pick one — Kumi matches your existing account instead of duplicating it."
      telemetry={[
        { label: "Providers", value: "4" },
        { label: "SSO", value: "SAML" },
        { label: "Accounts", value: "1" },
      ]}
    >
      <FormHeading
        title="Continue to Kumi"
        description="Providers first. Email is the fallback — never a second account."
      />

      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-3">
          {PROVIDER_TILES.map((provider) => {
            const Icon = provider.icon
            return (
              <button
                key={provider.id}
                type="button"
                onClick={() => setRedirecting(provider.label)}
                aria-label={`Continue with ${provider.label}`}
                className="flex min-h-20 flex-col items-start gap-3 rounded-xl border border-border/35 bg-card p-4 text-left outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98]"
              >
                <Icon size={20} weight="light" aria-hidden className="text-foreground" />
                <span className="flex flex-col gap-0.5">
                  <span className="text-sm font-normal text-foreground">{provider.label}</span>
                  <span className="font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
                    {provider.detail}
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        <AnimatePresence initial={false}>
          {redirecting ? (
            <motion.div
              key="auth04-redirect"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12, ease: EXIT_EASE } }}
              transition={{ duration: 0.18, ease: EASE }}
            >
              <StatusNote icon={liveDot}>
                Redirecting to{" "}
                <span className="font-dotmatrix text-xs tracking-wide uppercase">
                  {redirecting}
                </span>
                …
              </StatusNote>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <DividerWithLabel label="or continue with email" />

      <ViewSwap viewKey={emailSent ? "sent" : "form"}>
        {emailSent ? (
          <div className="flex flex-col gap-4">
            <StatusNote icon={successIcon}>
              We emailed a sign-in code to{" "}
              <span className="font-dotmatrix text-xs break-all">{email.trim()}</span>
            </StatusNote>
            <Button
              type="button"
              variant="ghost"
              className="min-h-11 w-full"
              onClick={() => setEmailSent(false)}
            >
              Use another email
            </Button>
          </div>
        ) : (
          <form
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              if (valid) setEmailSent(true)
            }}
          >
            <div className="flex flex-col gap-2">
              <Label htmlFor="auth04-email">Email</Label>
              <Input
                id="auth04-email"
                type="email"
                autoComplete="email"
                placeholder="you@workspace.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={email && !valid ? true : undefined}
                className="min-h-11 sm:min-h-11"
              />
              <p className="flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
                <LockKey size={12} weight="light" aria-hidden className="shrink-0" />
                If your workspace enforces SSO, we'll route you there instead.
              </p>
            </div>
            <Button type="submit" className="min-h-11 w-full gap-1.5" disabled={!valid}>
              Continue with email
              <ArrowRight size={16} weight="light" aria-hidden data-icon="inline-end" />
            </Button>
          </form>
        )}
      </ViewSwap>
    </AuthFrame>
  )
}

/* ------------------------------------------------------------- auth 05 -- */

export function Auth05Page() {
  const [digits, setDigits] = React.useState(["", "", "", "", "", ""])
  const [verified, setVerified] = React.useState(false)
  const [seconds, setSeconds] = React.useState(RESEND_SECONDS)
  const [trustDevice, setTrustDevice] = React.useState(true)
  const [continuing, setContinuing] = React.useState(false)
  const inputs = React.useRef<Array<HTMLInputElement | null>>([])
  const filledCount = digits.filter((digit) => digit !== "").length
  const filled = filledCount === digits.length

  React.useEffect(() => {
    if (verified || seconds <= 0) return
    const timer = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000)
    return () => window.clearInterval(timer)
  }, [seconds, verified])

  function setDigit(index: number, raw: string) {
    const value = raw.replace(/\D/g, "").slice(-1)
    setDigits((current) => current.map((digit, i) => (i === index ? value : digit)))
    if (value) inputs.current[index + 1]?.focus()
  }

  function pasteCode(raw: string) {
    const pasted = raw.replace(/\D/g, "").slice(0, 6).split("")
    if (!pasted.length) return
    setDigits((current) => current.map((_, i) => pasted[i] ?? ""))
    inputs.current[Math.min(pasted.length, 5)]?.focus()
  }

  function restart() {
    setVerified(false)
    setContinuing(false)
    setDigits(["", "", "", "", "", ""])
    setSeconds(RESEND_SECONDS)
    inputs.current[0]?.focus()
  }

  return (
    <AuthFrame
      eyebrow="kumi. / pages / auth 05"
      brandStatement={
        <>
          A second step, kept <span className="font-emphasis text-brand">simple.</span>
        </>
      }
      brandDescription="Something you have, on top of something you know. Six digits, thirty days of trust, no lockout surprises."
      telemetry={[
        { label: "Code length", value: "6" },
        { label: "Trust window", value: "30d" },
        { label: "Attempts", value: "5" },
      ]}
    >
      <div className="flex items-center gap-3 rounded-xl border border-border/35 bg-card p-3">
        <span
          aria-hidden
          className="grid size-9 shrink-0 place-items-center rounded-lg bg-rx-violet/10 font-dotmatrix text-[0.6rem] text-rx-violet ring-1 ring-rx-violet/25"
        >
          AR
        </span>
        <span className="flex min-w-0 flex-col gap-0.5">
          <span className="truncate text-sm font-normal text-foreground">alex@kumi.dev</span>
          <span className="font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
            2-step verification on
          </span>
        </span>
        <Badge variant="secondary" className="ml-auto shrink-0">
          Authenticator
        </Badge>
      </div>

      <FormHeading
        title="Two-step verification"
        description="Enter the 6-digit code from your authenticator app."
      />

      <ViewSwap viewKey={verified ? "done" : "code"}>
        {verified ? (
          <div className="s02-list-in flex flex-col gap-6">
            <span className="grid size-12 place-items-center rounded-2xl bg-rx-emerald/10 text-rx-emerald ring-1 ring-rx-emerald/25">
              <CheckCircle size={24} weight="light" aria-hidden />
            </span>
            <div className="flex flex-col gap-2">
              <p className="text-xl font-semibold tracking-tight text-foreground">
                Device verified
              </p>
              <p className="max-w-sm text-sm leading-relaxed font-normal text-pretty text-muted-foreground">
                {trustDevice
                  ? "This browser is trusted for the next 30 days. You won't be asked for a code on this device."
                  : "You're signed in. We'll ask for a code again on your next visit."}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-4 rounded-xl border border-border/35 bg-muted/40 p-4">
              <div className="flex flex-col gap-1">
                <dt className="font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
                  Account
                </dt>
                <dd className="truncate font-dotmatrix text-xs text-foreground">
                  ALEX@KUMI.DEV
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
                  Trusted for
                </dt>
                <dd className="font-dotmatrix text-xs text-foreground tabular-nums">
                  {trustDevice ? "30 DAYS" : "THIS SESSION"}
                </dd>
              </div>
            </dl>

            <div className="flex flex-col gap-2">
              <Button
                type="button"
                className="min-h-11 w-full gap-1.5"
                onClick={() => setContinuing(true)}
              >
                Continue to workspace
                <ArrowRight size={16} weight="light" aria-hidden data-icon="inline-end" />
              </Button>
              {continuing ? (
                <StatusNote icon={liveDot}>Opening your workspace…</StatusNote>
              ) : null}
              <Button type="button" variant="ghost" className="min-h-11 w-full" onClick={restart}>
                Start over
              </Button>
            </div>
          </div>
        ) : (
          <div className="s02-list-in flex flex-col gap-4">
            <div className="rounded-2xl border border-border/35 bg-card p-4 transition-[box-shadow,border-color] duration-200 ease-[var(--ease-snappy)] focus-within:ring-3 focus-within:ring-ring/50">
              <div
                className="flex items-center justify-center gap-2"
                role="group"
                aria-label="Verification code"
              >
                {digits.map((digit, index) => (
                  <React.Fragment key={index}>
                    {index === 3 ? (
                      <span aria-hidden className="mx-0.5 h-6 w-px shrink-0 bg-border" />
                    ) : null}
                    <Input
                      ref={(node) => {
                        inputs.current[index] = node
                      }}
                      inputMode="numeric"
                      autoComplete={index === 0 ? "one-time-code" : "off"}
                      maxLength={1}
                      aria-label={`Digit ${index + 1} of 6`}
                      aria-describedby="auth05-hint"
                      value={digit}
                      autoFocus={index === 0}
                      onChange={(event) => setDigit(index, event.target.value)}
                      onFocus={(event) => event.target.select()}
                      onKeyDown={(event) => {
                        if (event.key === "Backspace" && !digits[index] && index > 0) {
                          inputs.current[index - 1]?.focus()
                        }
                      }}
                      onPaste={(event) => {
                        event.preventDefault()
                        pasteCode(event.clipboardData.getData("text"))
                      }}
                      className="min-h-12 min-w-0 flex-1 px-0 text-center font-dotmatrix text-lg tabular-nums focus-visible:bg-card focus-visible:shadow-none sm:min-h-12"
                    />
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="auth05-trust"
                className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-normal text-foreground"
              >
                <Checkbox
                  id="auth05-trust"
                  checked={trustDevice}
                  onCheckedChange={(checked) => setTrustDevice(checked)}
                />
                Trust this device
              </label>
              <span
                aria-live="polite"
                className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground tabular-nums uppercase"
              >
                {filledCount} / 6
              </span>
            </div>

            <p
              id="auth05-hint"
              aria-live="polite"
              className="font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase"
            >
              {trustDevice
                ? "This device will be trusted for 30 days"
                : "We'll ask again on your next visit"}
            </p>

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-normal text-muted-foreground">No code arrived?</span>
              <button
                type="button"
                disabled={seconds > 0}
                onClick={() => setSeconds(RESEND_SECONDS)}
                className="inline-flex min-h-11 items-center rounded-md px-1 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase outline-none transition-[color,transform] duration-200 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50"
              >
                {seconds > 0 ? `Resend in ${seconds}s` : "Resend code"}
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <Button
                type="button"
                className="min-h-11 w-full gap-1.5"
                disabled={!filled}
                onClick={() => setVerified(true)}
              >
                Verify
                <ArrowRight size={16} weight="light" aria-hidden data-icon="inline-end" />
              </Button>
              <BackLink onClick={() => setDigits(["", "", "", "", "", ""])}>
                Back to sign in
              </BackLink>
            </div>
          </div>
        )}
      </ViewSwap>
    </AuthFrame>
  )
}

/* ------------------------------------------------------------- auth 06 -- */

type InviteStatus = "pending" | "accepted" | "declined" | "signedOut"

const INVITE_MEMBERS: Array<[string, string]> = [
  ["KD", "bg-brand/10 text-brand ring-brand/25"],
  ["JR", "bg-rx-violet/10 text-rx-violet ring-rx-violet/25"],
  ["ML", "bg-rx-emerald/10 text-rx-emerald ring-rx-emerald/25"],
]

export function Auth06Page() {
  const [status, setStatus] = React.useState<InviteStatus>("pending")
  const [opening, setOpening] = React.useState(false)

  function accept() {
    setStatus("accepted")
    setOpening(false)
  }

  return (
    <AuthFrame
      eyebrow="kumi. / pages / auth 06"
      brandStatement={
        <>
          Your <span className="font-emphasis text-brand">team</span> is already here.
        </>
      }
      brandDescription="Kumi Design already runs its reviews, docs and agent traces here. Accept to join — decline, and nothing changes."
      telemetry={[
        { label: "Members", value: "24" },
        { label: "Your role", value: "Editor" },
        { label: "Invite ttl", value: "7d" },
      ]}
    >
      <FormHeading
        title="You've been invited"
        description="Join the workspace your team already runs in."
      />

      <Panel className="flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <div className="flex shrink-0 items-center -space-x-2" aria-hidden>
            {INVITE_MEMBERS.map(([initials, tone]) => (
              <span
                key={initials}
                className={cn(
                  "grid size-9 place-items-center rounded-full font-dotmatrix text-[0.6rem] ring-2 ring-card",
                  tone,
                )}
              >
                {initials}
              </span>
            ))}
            <span className="grid size-9 place-items-center rounded-full bg-muted font-dotmatrix text-[0.6rem] text-muted-foreground ring-2 ring-card">
              +21
            </span>
          </div>
          <div className="flex min-w-0 flex-col gap-0.5">
            <p className="truncate text-base font-normal text-foreground">Kumi Design</p>
            <p className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
              24 members · kumi.design
            </p>
          </div>
          <Badge variant="secondary" className="ml-auto shrink-0 gap-1.5">
            <span aria-hidden className="size-1.5 rounded-full bg-rx-violet" />
            Editor
          </Badge>
        </div>

        <Separator />

        <dl className="grid grid-cols-2 gap-x-4 gap-y-4">
          {[
            ["Invited by", "jules@kumi.dev"],
            ["Role", "Editor"],
            ["Workspace", "kumi.design"],
            ["Expires", "In 6 days"],
          ].map(([label, value]) => (
            <div key={label} className="flex min-w-0 flex-col gap-1">
              <dt className="font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
                {label}
              </dt>
              <dd className="truncate text-sm font-normal text-foreground">{value}</dd>
            </div>
          ))}
        </dl>

        <ViewSwap viewKey={status}>
          {status === "accepted" ? (
            <div className="s02-list-in flex flex-col items-center gap-3 py-2 text-center">
              <span className="grid size-12 place-items-center rounded-2xl bg-rx-emerald/10 text-rx-emerald ring-1 ring-rx-emerald/25">
                <CheckCircle size={24} weight="light" aria-hidden />
              </span>
              <div className="flex flex-col gap-1">
                <p className="text-xl font-semibold tracking-tight text-foreground">You're in</p>
                <p className="max-w-xs text-sm leading-relaxed font-normal text-pretty text-muted-foreground">
                  Kumi Design now sits in your sidebar. Jules and the team can see you've joined.
                </p>
              </div>
              <div className="flex w-full flex-col gap-2">
                <Button
                  type="button"
                  className="min-h-11 w-full gap-1.5"
                  onClick={() => setOpening(true)}
                >
                  Open workspace
                  <ArrowRight size={16} weight="light" aria-hidden data-icon="inline-end" />
                </Button>
                {opening ? <StatusNote icon={liveDot}>Opening Kumi Design…</StatusNote> : null}
                <Button
                  type="button"
                  variant="ghost"
                  className="min-h-11 w-full"
                  onClick={() => setStatus("pending")}
                >
                  Back to invite
                </Button>
              </div>
            </div>
          ) : status === "declined" ? (
            <div className="s02-list-in flex flex-col items-center gap-3 py-2 text-center">
              <span className="grid size-12 place-items-center rounded-2xl bg-muted text-muted-foreground ring-1 ring-border/35">
                <ShieldCheck size={24} weight="light" aria-hidden />
              </span>
              <div className="flex flex-col gap-1">
                <p className="text-xl font-semibold tracking-tight text-foreground">
                  Invite declined
                </p>
                <p className="max-w-xs text-sm leading-relaxed font-normal text-pretty text-muted-foreground">
                  Nothing changed. We'll let Jules know, and the invite stays open for 6 days.
                </p>
              </div>
              <Button
                type="button"
                variant="secondary"
                className="min-h-11 w-full"
                onClick={() => setStatus("pending")}
              >
                Accept invite instead
              </Button>
            </div>
          ) : status === "signedOut" ? (
            <div className="s02-list-in flex flex-col items-center gap-3 py-2 text-center">
              <span className="grid size-12 place-items-center rounded-2xl bg-muted text-muted-foreground ring-1 ring-border/35">
                <ShieldCheck size={24} weight="light" aria-hidden />
              </span>
              <div className="flex flex-col gap-1">
                <p className="text-xl font-semibold tracking-tight text-foreground">Signed out</p>
                <p className="max-w-xs text-sm leading-relaxed font-normal text-pretty text-muted-foreground">
                  Sign in with the account you were invited as, then accept the invite.
                </p>
              </div>
              <Button
                type="button"
                variant="secondary"
                className="min-h-11 w-full"
                onClick={() => setStatus("pending")}
              >
                Back to invite
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <Button type="button" className="min-h-11 w-full" onClick={accept}>
                Accept invite
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="min-h-11 w-full"
                onClick={() => setStatus("declined")}
              >
                Decline
              </Button>
            </div>
          )}
        </ViewSwap>

        {status !== "signedOut" ? (
          <>
            <Separator />
            <div className="flex flex-col gap-2">
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-normal text-muted-foreground">
                Wrong account?
                <span className="font-dotmatrix text-[0.65rem] tracking-wide uppercase">
                  alex@workspace.dev
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setOpening(false)
                    setStatus("signedOut")
                  }}
                  className="inline-flex min-h-8 items-center gap-1 rounded-md text-xs font-normal text-foreground underline-offset-4 outline-none transition-[color,transform] duration-200 ease-[var(--ease-snappy)] hover:text-brand hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98]"
                >
                  Sign out
                </button>
              </p>
              <p className="flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
                <LockKey size={12} weight="light" aria-hidden className="shrink-0" />
                Only accept invites you expect — check the workspace slug first.
              </p>
            </div>
          </>
        ) : null}
      </Panel>
    </AuthFrame>
  )
}
