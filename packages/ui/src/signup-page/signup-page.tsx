import { resolveIcon, useIconPack } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { SignupForm } from "../signup-form/signup-form"
import { signupPageVariants, type SignupPageVariantProps } from "./signup-page.variants"
import type { SignupPageProps } from "./signup-page.types"

const DEFAULT_STATS = [
  { label: "Workspaces", value: "12,408" },
  { label: "Agents online", value: "3,906" },
  { label: "Tasks shipped", value: "48.2K" },
]

function SignupPage({
  brandName = "KUMI",
  heading = "Create your account",
  subheading = "Start your workspace in under a minute. No credit card required.",
  form,
  onSubmit,
  footerText = "Already have an account?",
  footerHref = "#login",
  footerLabel = "Sign in",
  brandTagline = "Put your recurring work on rails.",
  brandDescription = "Spin up agents, set their guardrails, and watch every run land in one calm, obsidian dashboard.",
  stats = DEFAULT_STATS,
  brandPanel,
  variant,
  className,
  children,
  ...props
}: SignupPageProps & SignupPageVariantProps) {
  const pack = useIconPack()
  const SparkleGlyph = resolveIcon("sparkle", pack)
  const BrainGlyph = resolveIcon("brain", pack)

  return (
    <div
      data-slot="signup-page"
      className={cn(signupPageVariants({ variant }), className)}
      {...props}
    >
      <section className="flex min-w-0 flex-col justify-center gap-6 p-6 sm:p-10">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden
            className="grid size-8 place-items-center rounded-lg bg-rx-sky/12 text-rx-sky ring-1 ring-rx-sky/25"
          >
            <SparkleGlyph size={16} />
          </span>
          <span className="font-dotmatrix text-sm tracking-[0.2em] text-foreground">
            {brandName}
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          <h1 className="text-2xl font-normal tracking-tight text-foreground">{heading}</h1>
          <p className="text-sm font-normal text-muted-foreground">{subheading}</p>
        </div>

        {form ?? <SignupForm onSubmit={onSubmit} />}

        <p className="text-sm font-normal text-muted-foreground">
          {footerText}{" "}
          <a
            href={footerHref}
            className="rounded-sm font-normal text-foreground underline-offset-4 outline-none transition-[color,opacity] duration-200 ease-[var(--ease-snappy)] hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 active:opacity-70 motion-reduce:transition-none"
          >
            {footerLabel}
          </a>
        </p>
        {children}
      </section>

      <aside
        data-slot="signup-page-brand"
        className="hidden min-w-0 flex-col justify-between gap-10 border-l border-border/35 bg-muted/35 p-10 lg:flex"
      >
        {brandPanel ?? (
          <>
            <p className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
              Agentic workspace / 00
            </p>
            <div className="flex flex-col gap-4">
              <span
                aria-hidden
                className="grid size-12 place-items-center rounded-2xl bg-rx-emerald/12 text-rx-emerald ring-1 ring-rx-emerald/25"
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
            <dl
              data-slot="signup-page-stats"
              className="s02-list-in grid grid-cols-3 gap-3"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="flex min-w-0 flex-col gap-0.5">
                  <dd
                    key={stat.value}
                    className="s02-overlay-in truncate font-dotmatrix text-base text-foreground tabular-nums"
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

export { SignupPage }
