import { resolveIcon, useIconPack } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { LoginForm } from "../login-form/login-form"
import { loginPageVariants, type LoginPageVariantProps } from "./login-page.variants"
import type { LoginPageProps } from "./login-page.types"

const DEFAULT_STATS = [
  { label: "Uptime", value: "99.98%" },
  { label: "Runs today", value: "1,284" },
  { label: "Median latency", value: "412ms" },
]

function LoginPage({
  brandName = "KUMI",
  heading = "Welcome back",
  subheading = "Sign in to pick up right where your agents left off.",
  form,
  onSubmit,
  footerText = "New to the workspace?",
  footerHref = "#signup",
  footerLabel = "Create an account",
  brandTagline = "Your agents keep working while you are away.",
  brandDescription = "Queue runs, review findings, and ship with a full audit trail — all from one matte, obsidian workspace.",
  stats = DEFAULT_STATS,
  brandPanel,
  variant,
  className,
  children,
  ...props
}: LoginPageProps & LoginPageVariantProps) {
  const pack = useIconPack()
  const SparkleGlyph = resolveIcon("sparkle", pack)
  const BrainGlyph = resolveIcon("brain", pack)

  return (
    <div
      data-slot="login-page"
      className={cn(loginPageVariants({ variant }), className)}
      {...props}
    >
      <section className="flex min-w-0 flex-col justify-center gap-6 p-6 sm:p-10">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden
            className="s02-pop-in grid size-8 place-items-center rounded-lg bg-rx-sky/12 text-rx-sky ring-1 ring-rx-sky/25"
          >
            <SparkleGlyph size={16} />
          </span>
          <span className="font-dotmatrix text-sm tracking-[0.2em] text-foreground">
            {brandName}
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          <h1 className="s02-pop-in text-2xl font-normal tracking-tight text-foreground">
            {heading}
          </h1>
          <p className="text-sm font-normal text-muted-foreground">{subheading}</p>
        </div>

        {form ?? <LoginForm onSubmit={onSubmit} />}

        <p className="text-sm font-normal text-muted-foreground">
          {footerText}{" "}
          <a
            href={footerHref}
            className="font-normal text-foreground underline-offset-4 outline-none transition-[color,opacity] duration-200 ease-[var(--ease-snappy)] hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 active:opacity-70"
          >
            {footerLabel}
          </a>
        </p>
        {children}
      </section>

      <aside
        data-slot="login-page-brand"
        className="hidden min-w-0 flex-col justify-between gap-10 border-l border-border/35 bg-muted/35 p-10 lg:flex"
      >
        {brandPanel ?? (
          <>
            <p className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
              Agentic workspace / 01
            </p>
            <div className="flex flex-col gap-4">
              <span
                aria-hidden
                className="grid size-12 place-items-center rounded-2xl bg-rx-violet/12 text-rx-violet ring-1 ring-rx-violet/25"
              >
                <BrainGlyph size={24} />
              </span>
              <p className="text-xl leading-relaxed font-normal tracking-tight text-foreground">
                {brandTagline}
              </p>
              <p className="max-w-md text-sm leading-relaxed font-normal text-muted-foreground">
                {brandDescription}
              </p>
            </div>
            <dl className="s02-list-in grid grid-cols-3 gap-3">
              {stats.map((stat) => (
                <div key={stat.label} className="flex min-w-0 flex-col gap-0.5">
                  <dd
                    key={stat.value}
                    className="s02-pop-in truncate font-dotmatrix text-base text-foreground tabular-nums"
                  >
                    {stat.value}
                  </dd>
                  <dt className="truncate font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </>
        )}
      </aside>
    </div>
  )
}

export { LoginPage }
