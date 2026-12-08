import type { ReactNode } from "react"

import { CheckIcon } from "@/lib/icons"

import { CodeBlock } from "../CodeBlock"

const REGISTRY_JSON = `{
  "registries": {
    "@Kumi": "https://aethlon.github.io/Kumi-UI/r/{name}.json"
  }
}`

const SETUP_COMMANDS = `npx shadcn@latest add @kumi/system02  # tokens + motion utilities
npx shadcn@latest add @kumi/utils        # cn()
npx shadcn@latest add @kumi/icons        # Hugeicons wrappers
npx shadcn@latest add @kumi/theme        # ThemeProvider / useTheme`

const BUTTON_USAGE = `import { Button } from "@/components/ui/button"

export function Example() {
  return <Button>Ship it</Button>
}`

const TOKENS_CSS = `@import "tailwindcss";
@import "./styles/system02.css";`

const NPM_PROVIDER = `import "@kumi/ui/styles.css"
import { Button, ThemeProvider } from "@kumi/ui"

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark" defaultAccent="teal">
      <Button>Ship it</Button>
    </ThemeProvider>
  )
}`

const PREREQUISITES = [
  {
    name: "React 19",
    detail:
      "Components are built on Base UI primitives for React 19. There is no React 18 build.",
  },
  {
    name: "Tailwind CSS v4",
    detail:
      "Set up with the @tailwindcss/vite plugin. Configuration is CSS-first — the token layer registers itself through @theme inline, so no tailwind.config file is needed.",
  },
  {
    name: "TypeScript",
    detail:
      "Registry copy-ins land as typed .tsx source, and the npm bundle ships full type declarations.",
  },
] as const

const TROUBLESHOOTING = [
  {
    label: "Tailwind v4 required",
    detail:
      "Utilities such as bg-card and text-brand come from the @theme inline bridge in system02.css, which only Tailwind v4 understands. A v3 setup will compile the CSS but generate none of these utilities.",
  },
  {
    label: "React 19 peers only",
    detail:
      "The package declares React 19 peers. Installing alongside React 18 fails peer resolution by design — upgrade the app first.",
  },
  {
    label: "Registry URL is a placeholder",
    detail:
      "https://aethlon.github.io/Kumi-UI is a placeholder origin. When the production domain is known, update the @Kumi entry in your components.json to match it.",
  },
] as const

function Section({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <section className="mt-14">
      <p className="text-micro">{eyebrow}</p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-2xl font-normal text-sm text-muted-foreground">
          {description}
        </p>
      ) : null}
      <div className="mt-6">{children}</div>
    </section>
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
    <div>
      <div className="flex items-baseline gap-3">
        <span className="font-dotmatrix text-xs text-brand">{index}</span>
        <h3 className="text-base font-normal text-foreground">{title}</h3>
      </div>
      <p className="mt-2 max-w-2xl font-normal text-sm text-muted-foreground">
        {description}
      </p>
      <div className="mt-4 grid gap-4">{children}</div>
    </div>
  )
}

function CheckRow({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
        <CheckIcon size={12} />
      </span>
      <p className="font-normal text-sm text-muted-foreground">{children}</p>
    </li>
  )
}

export function Installation() {
  return (
    <div className="pb-16">
      <p className="text-micro">Getting started</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        Installation
      </h1>
      <p className="mt-4 max-w-2xl text-base font-normal text-muted-foreground">
        Two paths to the same components. Path A copies source into your
        project through the shadcn registry — recommended, because you own
        the code. Path B installs the compiled npm package when you would
        rather track releases than maintain copied files.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]">
          <p className="text-micro">Path A · Recommended</p>
          <p className="mt-3 text-sm font-normal text-foreground">
            shadcn registry copy-in
          </p>
          <p className="mt-2 font-normal text-sm text-muted-foreground">
            Components land in your codebase as source you can restyle,
            with tokens, types and dependencies inferred per component.
          </p>
        </div>
        <div className="rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]">
          <p className="text-micro">Path B</p>
          <p className="mt-3 text-sm font-normal text-foreground">npm package</p>
          <p className="mt-2 font-normal text-sm text-muted-foreground">
            One compiled bundle — ESM, types and the full token stylesheet —
            updated with a single version bump.
          </p>
        </div>
      </div>

      <Section
        eyebrow="01 · Prerequisites"
        title="Prerequisites"
        description="Both paths assume the same stack. Check these before adding anything."
      >
        <div className="grid gap-4 sm:grid-cols-3">
          {PREREQUISITES.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]"
            >
              <p className="font-dotmatrix text-xs text-foreground">
                {item.name}
              </p>
              <p className="mt-3 font-normal text-sm text-muted-foreground">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="02 · Path A — Registry"
        title="shadcn registry (recommended)"
        description="Register the @Kumi namespace once, run the first-time setup, then add components one at a time."
      >
        <div className="grid gap-10">
          <Step
            index="01"
            title="Add the registry"
            description="Point components.json at the registry. The {name} placeholder resolves to the item being added."
          >
            <CodeBlock label="components.json" code={REGISTRY_JSON} />
          </Step>

          <Step
            index="02"
            title="First-time setup"
            description="These base items are shared by every component: the token layer, cn(), the Hugeicons wrappers, and the theme provider."
          >
            <CodeBlock label="shell" code={SETUP_COMMANDS} />
          </Step>

          <Step
            index="03"
            title="Add components"
            description="Copy components in individually. Dependencies between components and on the base items are inferred automatically."
          >
            <CodeBlock
              label="shell"
              code="npx shadcn@latest add @kumi/button"
            />
            <CodeBlock label="tsx" code={BUTTON_USAGE} />
          </Step>

          <Step
            index="04"
            title="Import the token CSS"
            description="system02 writes src/styles/system02.css (adjust the path if your project differs). Import it in your Tailwind entry, after Tailwind itself."
          >
            <CodeBlock label="css" code={TOKENS_CSS} />
            <p className="max-w-2xl font-normal text-sm text-muted-foreground">
              Fonts ship in the CSS — Inter loads via a Google Fonts{" "}
              <code className="font-dotmatrix text-xs">@import</code> and
              OpenMono via CDN{" "}
              <code className="font-dotmatrix text-xs">@font-face</code>{" "}
              declarations — so there is no separate font package to install.
            </p>
          </Step>
        </div>
      </Section>

      <Section
        eyebrow="03 · Path B — npm"
        title="npm package"
        description="The compiled bundle with every component, its types, and the token stylesheet. No source lands in your project."
      >
        <div className="grid gap-4">
          <CodeBlock label="shell" code="npm i @kumi/ui" />
          <CodeBlock label="tsx" code={NPM_PROVIDER} />
          <p className="max-w-2xl font-normal text-sm text-muted-foreground">
            Import{" "}
            <code className="font-dotmatrix text-xs">
              @kumi/ui/styles.css
            </code>{" "}
            once, then wrap the app in{" "}
            <code className="font-dotmatrix text-xs">ThemeProvider</code> —
            dark is the default theme, teal the default accent.
          </p>
        </div>
      </Section>

      <Section
        eyebrow="04 · Verify"
        title="Verify the install"
        description="Three things should be true immediately after either path."
      >
        <div className="rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]">
          <ul className="grid gap-4">
            <CheckRow>
              <span className="text-foreground">Dark by default.</span> The
              first paint uses the dark semantic layer from{" "}
              <code className="font-dotmatrix text-xs">:root</code> — abyss
              surfaces, ghost text — with no configuration.
            </CheckRow>
            <CheckRow>
              <span className="text-foreground">Toggle to light.</span>{" "}
              <code className="font-dotmatrix text-xs">toggleTheme()</code>{" "}
              flips the{" "}
              <code className="font-dotmatrix text-xs">.light</code> class and{" "}
              <code className="font-dotmatrix text-xs">data-theme</code>; every
              surface remaps through its semantic token.
            </CheckRow>
            <CheckRow>
              <span className="text-foreground">Accent stays singular.</span>{" "}
              Live badges, running markers and the highlighted chart series
              read <code className="font-dotmatrix text-xs">--brand</code>;
              everything else stays monochrome.
            </CheckRow>
          </ul>
        </div>
      </Section>

      <Section
        eyebrow="05 · Troubleshooting"
        title="Troubleshooting"
      >
        <div className="grid gap-4 rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]">
          {TROUBLESHOOTING.map((item) => (
            <div
              key={item.label}
              className="grid gap-1.5 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-6"
            >
              <p className="font-dotmatrix text-xs text-foreground">
                {item.label}
              </p>
              <p className="font-normal text-sm text-muted-foreground">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}
