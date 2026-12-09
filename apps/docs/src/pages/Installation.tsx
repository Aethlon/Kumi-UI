import { useEffect, useState, type ReactNode } from "react"
import { Copy } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { CheckIcon } from "@kumi/icons"

import { CodeBlock } from "../CodeBlock"

/*
 * Installation — editorial skeleton shared by every documentation page:
 * title block (eyebrow, single H1, one-line description, one mono meta line),
 * hairline, then numbered sections separated by 80–96px. No section cards;
 * command rows and hairlines carry the structure.
 */

const REGISTRY_JSON = `{
  "registries": {
    "@kumi": "https://kumi.aethlon.xyz/r/{name}.json"
  }
}`

const NPM_USAGE = `import "@kumi/ui/styles.css"
import { Button } from "@kumi/ui/button"
import { ThemeProvider } from "@kumi/ui/theme"

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark">
      <Button>Ship it</Button>
    </ThemeProvider>
  )
}`

const EXPECTED_FILES = `src/
  styles/system02.css
  lib/utils.ts
  lib/icons.ts
  lib/theme.tsx
  components/ui/button.tsx`

const BASE_ITEMS = [
  { command: "npx shadcn@latest add @kumi/system02", detail: "Tokens, motion, fonts" },
  { command: "npx shadcn@latest add @kumi/utils", detail: "cn()" },
  { command: "npx shadcn@latest add @kumi/icons", detail: "Icon wrappers" },
  { command: "npx shadcn@latest add @kumi/theme", detail: "Theme provider" },
] as const

const PREREQUISITES = [
  {
    name: "React 19",
    detail: "Components are built on Base UI primitives for React 19. There is no React 18 build.",
  },
  {
    name: "Tailwind v4",
    detail:
      "The token layer registers itself through @theme inline, so utilities such as bg-card and text-brand exist with no tailwind.config file.",
  },
  {
    name: "TypeScript",
    detail: "Registry copy-ins land as typed source; the npm bundle ships full declarations.",
  },
] as const

const CHECKS = [
  {
    title: "The page surface is the theme's background token",
    detail: "In dark it is abyss, in light it is paper — before any component is added.",
    token: "--background",
  },
  {
    title: "A Button has 12px corners",
    detail: "The radius scale derives from a single --radius, so every corner follows.",
    token: "--radius",
  },
  {
    title: "Brand is teal, and only appears where data is live",
    detail: "A live badge reads bg-brand/10 text-brand; everything else stays monochrome.",
    token: "--brand",
  },
] as const

const TROUBLESHOOTING = [
  {
    label: "No utilities",
    detail:
      "bg-card, text-brand and friends come from the @theme inline bridge. A Tailwind v3 setup compiles the CSS but generates none of them.",
  },
  {
    label: "Peer resolution fails",
    detail:
      "The package declares React 19 peers. Installing next to React 18 fails by design — upgrade the app first.",
  },
  {
    label: "Type looks generic",
    detail:
      "The token layer loads OpenMono from a CDN but not Inter. Load Inter (or self-host it) in your own entry stylesheet.",
  },
] as const

function DocHeader({
  eyebrow,
  title,
  description,
  meta,
}: {
  eyebrow: string
  title: string
  description: string
  meta: string
}) {
  return (
    <header>
      <p className="text-micro">{eyebrow}</p>
      <h1 className="mt-4 text-4xl leading-[1.05] font-semibold tracking-tighter text-foreground sm:text-5xl">
        {title}
      </h1>
      <p className="mt-5 max-w-[62ch] text-base leading-relaxed font-normal text-muted-foreground sm:text-lg">
        {description}
      </p>
      <p className="mt-6 font-dotmatrix text-xs tracking-wide text-muted-foreground">{meta}</p>
      <div aria-hidden className="mt-10 h-px w-full bg-border/40" />
    </header>
  )
}

function DocSection({
  index,
  title,
  description,
  children,
}: {
  index: string
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <section>
      <div className="flex items-baseline gap-4">
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">{index}</span>
        <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{title}</h2>
        <span aria-hidden className="hidden h-px flex-1 bg-border/40 sm:block" />
      </div>
      {description ? (
        <p className="mt-3 max-w-[62ch] text-sm leading-relaxed font-normal text-muted-foreground">
          {description}
        </p>
      ) : null}
      <div className="mt-8">{children}</div>
    </section>
  )
}

function CopyButton({ value, label }: { value: string; label: string }) {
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
    <Button
      variant="ghost"
      size="icon-xs"
      onClick={copy}
      aria-label={copied ? "Copied" : label}
      className="shrink-0 text-muted-foreground hover:text-foreground"
    >
      {copied ? <CheckIcon /> : <Copy weight="light" />}
    </Button>
  )
}

function CommandRow({
  command,
  detail,
  prompt = "$",
}: {
  command: string
  detail?: string
  prompt?: string
}) {
  return (
    <div className="flex items-center gap-3 px-1 py-3">
      {prompt ? (
        <span aria-hidden className="shrink-0 font-dotmatrix text-xs text-muted-foreground/70">
          {prompt}
        </span>
      ) : null}
      <code className="min-w-0 flex-1 overflow-x-auto font-dotmatrix text-xs leading-5 whitespace-pre text-foreground">
        {command}
      </code>
      {detail ? (
        <span className="hidden shrink-0 text-xs text-muted-foreground sm:block">{detail}</span>
      ) : null}
      <CopyButton value={command} label={`Copy ${command}`} />
    </div>
  )
}

function Step({
  index,
  title,
  description,
  children,
}: {
  index: string
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-[2rem_minmax(0,1fr)] sm:gap-6">
      <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums sm:pt-1">
        {index}
      </span>
      <div className="min-w-0">
        <h3 className="text-sm font-normal text-foreground">{title}</h3>
        <p className="mt-1.5 max-w-[62ch] text-sm leading-relaxed font-normal text-muted-foreground">
          {description}
        </p>
        <div className="mt-4 grid gap-3">{children}</div>
      </div>
    </div>
  )
}

export function Installation() {
  return (
    <article className="pb-24">
      <DocHeader
        eyebrow="Getting started"
        title="Installation"
        description="Two ways in: copy the source through the shadcn registry, or install the compiled npm package."
        meta="registry · npm · React 19 · Tailwind v4"
      />

      <div className="mt-20 flex flex-col gap-20 sm:mt-24 sm:gap-24">
        <DocSection
          index="01"
          title="Before you start"
          description="Both paths assume the same stack. Nothing below installs Tailwind or React for you."
        >
          <ul className="divide-y divide-border/40 border-t border-border/40">
            {PREREQUISITES.map((item) => (
              <li
                key={item.name}
                className="grid gap-1 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-8"
              >
                <p className="font-dotmatrix text-xs text-foreground sm:pt-0.5">{item.name}</p>
                <p className="max-w-[62ch] text-sm leading-relaxed font-normal text-muted-foreground">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </DocSection>

        <DocSection
          index="02"
          title="Copy the source"
          description="The registry writes component source into your project as files you own. Four commands, then one per component."
        >
          <div className="grid gap-10">
            <Step
              index="01"
              title="Register the namespace"
              description="Add the @kumi namespace to components.json. The {name} placeholder resolves to the item you ask for."
            >
              <CodeBlock label="components.json" code={REGISTRY_JSON} />
            </Step>

            <Step
              index="02"
              title="Add the base items"
              description="Once per project. Every component depends on these four."
            >
              <div className="divide-y divide-border/40 border-y border-border/40">
                {BASE_ITEMS.map((item) => (
                  <CommandRow key={item.command} command={item.command} detail={item.detail} />
                ))}
              </div>
            </Step>

            <Step
              index="03"
              title="Add a component"
              description="Components pull their own dependencies in, including the base items they import."
            >
              <div className="divide-y divide-border/40 border-y border-border/40">
                <CommandRow command="npx shadcn@latest add @kumi/button" detail="One component" />
              </div>
              <div className="border-l border-border/40 pl-4">
                <p className="text-micro">Expected files</p>
                <pre className="mt-2 overflow-x-auto font-dotmatrix text-xs leading-6 text-muted-foreground">
                  {EXPECTED_FILES}
                </pre>
              </div>
            </Step>

            <Step
              index="04"
              title="Import the tokens"
              description="system02 writes src/styles/system02.css. Import it once, after Tailwind, in your entry stylesheet — the path is yours to adjust."
            >
              <div className="divide-y divide-border/40 border-y border-border/40">
                <CommandRow
                  prompt=""
                  command={'@import "tailwindcss";\n@import "./styles/system02.css";'}
                />
              </div>
              <p className="max-w-[62ch] text-sm leading-relaxed font-normal text-muted-foreground">
                OpenMono loads from a CDN inside that file. Inter does not — load it yourself, or
                point{" "}
                <code className="font-dotmatrix text-xs text-foreground">--font-sans</code> at a
                face you already ship.
              </p>
            </Step>
          </div>
        </DocSection>

        <DocSection
          index="03"
          title="Install the package"
          description="The compiled bundle: every component, its types and the full token stylesheet. Nothing lands in your source tree."
        >
          <div className="grid gap-6">
            <div className="divide-y divide-border/40 border-y border-border/40">
              <CommandRow command="npm i @kumi/ui" detail="React 19 peer" />
            </div>
            <CodeBlock label="main.tsx" code={NPM_USAGE} />
            <p className="max-w-[62ch] text-sm leading-relaxed font-normal text-muted-foreground">
              Import the stylesheet once, wrap the app in{" "}
              <code className="font-dotmatrix text-xs text-foreground">ThemeProvider</code>, and
              import components from their subpaths. Dark is the default; the brand hue is fixed.
            </p>
          </div>
        </DocSection>

        <DocSection
          index="04"
          title="Verify it works"
          description="Three checks that take a minute and prove both the token layer and the component copy-in."
        >
          <ul className="divide-y divide-border/40 border-t border-border/40">
            {CHECKS.map((check) => (
              <li
                key={check.title}
                className="flex flex-wrap items-start gap-x-4 gap-y-2 py-4 sm:flex-nowrap"
              >
                <span
                  aria-hidden
                  className="mt-1 size-3.5 shrink-0 rounded-[4px] ring-1 ring-border/40"
                  style={{ background: `var(${check.token})` }}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-normal text-foreground">{check.title}</p>
                  <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
                    {check.detail}
                  </p>
                </div>
                <code className="font-dotmatrix text-xs text-muted-foreground">{check.token}</code>
              </li>
            ))}
          </ul>
        </DocSection>

        <DocSection
          index="05"
          title="Troubleshooting"
          description="The three failures that account for most install reports."
        >
          <dl className="divide-y divide-border/40 border-t border-border/40">
            {TROUBLESHOOTING.map((item) => (
              <div
                key={item.label}
                className="grid gap-1 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-8"
              >
                <dt className="font-dotmatrix text-xs text-foreground sm:pt-0.5">{item.label}</dt>
                <dd className="max-w-[62ch] text-sm leading-relaxed font-normal text-muted-foreground">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </DocSection>
      </div>
    </article>
  )
}
