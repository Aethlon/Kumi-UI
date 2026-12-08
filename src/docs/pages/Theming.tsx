import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"

import { CodeBlock } from "../CodeBlock"
import { navigate } from "../route"

const RADIUS_CSS = `--radius-sm:  calc(var(--radius) * 0.6);
--radius-md:  calc(var(--radius) * 0.8);
--radius-lg:  var(--radius);
--radius-xl:  calc(var(--radius) * 1.4);
--radius-2xl: calc(var(--radius) * 1.8);
--radius-3xl: calc(var(--radius) * 2.2);
--radius-4xl: calc(var(--radius) * 2.6);`

const PROVIDER_SNIPPET = `import { ThemeProvider } from "@kumi/ui"

export default function App({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider defaultTheme="dark" defaultAccent="teal">
      {children}
    </ThemeProvider>
  )
}`

const HOOK_SNIPPET = `import { useTheme } from "@kumi/ui"

export function ThemeToggle() {
  const { theme, setTheme, toggleTheme, accent, setAccent } = useTheme()

  return (
    <div>
      <button onClick={() => setTheme("light")}>Light</button>
      <button onClick={toggleTheme}>Toggle from {theme}</button>
      <button onClick={() => setAccent("violet")}>Violet accent</button>
    </div>
  )
}`

const CUSTOM_TOKEN_CSS = `/* 1 · Define the semantic token — dark default, then light */
:root {
  --notice: var(--s02-charcoal);
  --notice-foreground: var(--s02-ghost);
}

.light {
  --notice: var(--s02-mist);
  --notice-foreground: var(--s02-ink);
}

/* 2 · Register it in the Tailwind bridge to get utilities */
@theme inline {
  --color-notice: var(--notice);
  --color-notice-foreground: var(--notice-foreground);
}

/* 3 · Use it like any other surface token */
bg-notice text-notice-foreground`

const TOKEN_ROWS = [
  [
    "--background / --foreground",
    "Page background and the default text on it",
    "bg-background · text-foreground · app shell",
  ],
  [
    "--card / --card-foreground",
    "Card surface and text on it",
    "Cards, dialogs, modals",
  ],
  [
    "--popover / --popover-foreground",
    "Floating surface and text on it",
    "Popovers, menus, dropdown panels",
  ],
  [
    "--primary / --primary-foreground",
    "Primary action surface — reversed, light on dark",
    "Default Button",
  ],
  [
    "--secondary / --secondary-foreground",
    "Quiet action surface and text on it",
    "Secondary Button, badges",
  ],
  [
    "--muted / --muted-foreground",
    "De-emphasised surface and muted copy",
    "Muted text, subtle fills, active nav",
  ],
  [
    "--accent / --accent-foreground",
    "Highlighted or hovered surface",
    "Hover states, menu item highlight",
  ],
  [
    "--destructive / --destructive-foreground",
    "Destructive action — monochrome smoke, no red tint",
    "Destructive Button, alerts",
  ],
  ["--border", "Hairline structure and separators", "Dividers, rails, edges"],
  [
    "--input",
    "Input edge and structure",
    "Input, Textarea, Select triggers",
  ],
  ["--ring", "Focus ring", "focus-visible rings everywhere"],
  [
    "--chart-1 … --chart-5",
    "Chart series colours; --chart-2 is the brand hue",
    "Chart, Sparkline, gauges",
  ],
  [
    "--sidebar*",
    "Sidebar surface, foreground, primary, accent, border, ring",
    "Sidebar navigation",
  ],
  [
    "--brand / --brand-foreground",
    "The single live/agentic accent hue",
    "Live badges, running markers, highlighted series",
  ],
  [
    "--overlay",
    "Backdrop scrim — solid, never blurred",
    "Dialog, Sheet, Drawer overlays",
  ],
  [
    "--radius",
    "Base corner radius; the whole scale derives from it",
    "rounded-lg / rounded-2xl utilities",
  ],
] as const

const THEME_CARDS = [
  {
    name: "Dark",
    selector: ":root",
    detail:
      "The default. Abyss surfaces, ghost text, color-scheme: dark. No class or attribute is needed — :root carries the dark semantics.",
  },
  {
    name: "Light",
    selector: ".light · [data-theme=light]",
    detail:
      "Paper surfaces, ink text. ThemeProvider toggles both the .light class and data-theme, so CSS and utilities can target either.",
  },
  {
    name: "Accents",
    selector: "teal · azure · violet · rose · amber",
    detail:
      "Only --brand changes. Set the starting hue with defaultAccent, or switch at runtime with setAccent — the rest of the UI stays monochrome.",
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

function TokenTable() {
  return (
    <div className="overflow-x-auto rounded-2xl bg-card shadow-[var(--shadow-card)]">
      <table className="w-full min-w-[640px] border-collapse text-left">
        <thead>
          <tr>
            <th scope="col" className="px-6 pt-5 pb-3 align-top">
              <span className="text-micro">Token</span>
            </th>
            <th scope="col" className="px-6 pt-5 pb-3 align-top">
              <span className="text-micro">Controls</span>
            </th>
            <th scope="col" className="px-6 pt-5 pb-3 align-top">
              <span className="text-micro">Used by</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {TOKEN_ROWS.map(([token, controls, usedBy]) => (
            <tr key={token} className="border-t border-border/30">
              <td className="px-6 py-3.5 align-top whitespace-nowrap">
                <span className="font-dotmatrix text-xs text-foreground">
                  {token}
                </span>
              </td>
              <td className="px-6 py-3.5 align-top">
                <span className="font-normal text-sm text-muted-foreground">
                  {controls}
                </span>
              </td>
              <td className="px-6 py-3.5 align-top">
                <span className="font-normal text-sm text-muted-foreground">
                  {usedBy}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Theming() {
  return (
    <div className="pb-16">
      <p className="text-micro">Foundations</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        Theming
      </h1>
      <p className="mt-4 max-w-2xl text-base font-normal text-muted-foreground">
        Kumi themes through CSS variables: a small set of semantic
        tokens that every component reads. Components never hardcode a
        color — change the token in one place and every surface that uses
        it remaps, in every theme.
      </p>

      <Section
        eyebrow="01 · Tokens"
        title="Semantic tokens"
        description="The contract components are written against. Primitives (--s02-*) stay underneath and never leak into components; themes only remap these names."
      >
        <TokenTable />
      </Section>

      <Section
        eyebrow="02 · Convention"
        title="How token pairs read"
        description="Surface tokens omit the -foreground suffix for the fill itself — the suffixed name is the content that sits on that surface."
      >
        <div className="rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]">
          <p className="font-normal text-sm text-muted-foreground">
            <code className="font-dotmatrix text-xs text-foreground">--card</code>{" "}
            paints the surface;{" "}
            <code className="font-dotmatrix text-xs text-foreground">
              --card-foreground
            </code>{" "}
            paints the text on it. That is the whole pattern, repeated:{" "}
            <code className="font-dotmatrix text-xs text-foreground">
              bg-popover text-popover-foreground
            </code>
            ,{" "}
            <code className="font-dotmatrix text-xs text-foreground">
              bg-primary text-primary-foreground
            </code>
            ,{" "}
            <code className="font-dotmatrix text-xs text-foreground">
              bg-brand text-brand-foreground
            </code>
            . When a pair has no suffixed partner —{" "}
            <code className="font-dotmatrix text-xs text-foreground">--border</code>,{" "}
            <code className="font-dotmatrix text-xs text-foreground">--ring</code>,{" "}
            <code className="font-dotmatrix text-xs text-foreground">--overlay</code>{" "}
            — the token is structure or scrim, not a surface with content.
          </p>
        </div>
      </Section>

      <Section
        eyebrow="03 · Radius"
        title="Radius scale"
        description={
          "One base token, --radius: 0.75rem, and every corner derives from it by multiplier — buttons sit on --radius-lg, cards and modals on --radius-2xl. Restyle the base once and the whole scale follows."
        }
      >
        <CodeBlock label="css" code={RADIUS_CSS} />
      </Section>

      <Section
        eyebrow="04 · Themes"
        title="Dark, light and accents"
        description="Dark is the default (:root). Light is a selector block over the same token names, and the accent swaps only --brand. ThemeProvider owns the classes, attributes and persistence."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {THEME_CARDS.map((card) => (
            <div
              key={card.name}
              className="rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]"
            >
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-sm font-normal text-foreground">
                  {card.name}
                </p>
                <p className="font-dotmatrix text-[0.6rem] text-muted-foreground">
                  {card.selector}
                </p>
              </div>
              <p className="mt-3 font-normal text-sm text-muted-foreground">
                {card.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-4">
          <CodeBlock label="tsx — provider props" code={PROVIDER_SNIPPET} />
          <CodeBlock label="tsx — runtime hook" code={HOOK_SNIPPET} />
        </div>
      </Section>

      <Section
        eyebrow="05 · Custom tokens"
        title="Adding a custom token"
        description="Define the semantic value in every theme block that needs it, then register it in the @theme inline bridge so Tailwind generates utilities from it."
      >
        <div className="grid gap-4">
          <CodeBlock label="css" code={CUSTOM_TOKEN_CSS} />
          <p className="max-w-2xl font-normal text-sm text-muted-foreground">
            Reference primitives ({" "}
            <code className="font-dotmatrix text-xs">--s02-*</code>) only
            inside the token definitions themselves. Components consume the
            semantic name —{" "}
            <code className="font-dotmatrix text-xs">
              bg-notice text-notice-foreground
            </code>{" "}
            — and never the primitive underneath.
          </p>
        </div>
      </Section>

      <section className="mt-14 rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]">
        <p className="text-micro">See it live</p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-xl font-normal text-sm text-muted-foreground">
            The Design tokens page is the working playground — toggle
            dark/light, switch accents, and inspect every swatch against
            the live token layer.
          </p>
          <Button variant="secondary" size="sm" onClick={() => navigate("tokens")}>
            Open Design tokens
          </Button>
        </div>
      </section>
    </div>
  )
}
