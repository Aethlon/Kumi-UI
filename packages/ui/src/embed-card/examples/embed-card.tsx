import * as React from "react"

import { EmbedCard, type EmbedLink, type EmbedProvider } from "@kumi/ui/embed-card"

const LINKS: EmbedLink[] = [
  {
    id: "relay-notes",
    url: "https://www.example.com/journal/relay-notes",
    title: "Relay notes: shipping calmer embeds",
    description:
      "A link preview should say where it goes before it says anything else — host, path, and provider first, then one honest line of summary and nothing that needs a second click to trust.",
    provider: "web",
  },
  {
    id: "embed-docs",
    url: "https://docs.example.com/components/embed-card",
    title: "Embed Card — usage & API",
    description:
      "Props, variants, and the keyboard contract for external-link preview cards in generated answers.",
    provider: "docs",
  },
  {
    id: "walkthrough",
    url: "https://video.example.com/watch/relay-walkthrough",
    title: "Relay walkthrough (03:12)",
    description:
      "Watch the relay flow end to end, from prompt to reviewed answer, without leaving the thread.",
    provider: "video",
  },
  {
    id: "kumi-repo",
    url: "https://github.com/Aethlon/Kumi-UI",
    title: "Aethlon/Kumi-UI",
    description:
      "Obsidian-matte generative components, semantic tokens, and eased-tween motion. MIT licensed.",
    provider: "code",
  },
  {
    id: "social-post",
    url: "https://social.example.com/@kumi/posts/42",
    title: "@kumi — launch thread",
    provider: "social",
  },
]

const FILTERS: Array<{ value: EmbedProvider | "all"; label: string }> = [
  { value: "all", label: "All" },
  { value: "web", label: "Web" },
  { value: "docs", label: "Docs" },
  { value: "video", label: "Video" },
  { value: "code", label: "Code" },
  { value: "social", label: "Social" },
]

export default function EmbedCardDemo() {
  const [filter, setFilter] = React.useState<EmbedProvider | "all">("all")
  const [action, setAction] = React.useState("Hover a card, copy a link, or filter by provider")

  const visible = LINKS.filter((link) => filter === "all" || link.provider === filter)

  return (
    <div className="flex w-full min-w-0 max-w-2xl flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter embeds by provider">
        {FILTERS.map((item) => (
          <button
            key={item.value}
            type="button"
            aria-pressed={filter === item.value}
            onClick={() => setFilter(item.value)}
            className={
              filter === item.value
                ? "inline-flex h-7 items-center rounded-lg border border-border/35 bg-card px-2.5 text-xs font-normal text-foreground shadow-[var(--shadow-surface)] transition-colors duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
                : "inline-flex h-7 items-center rounded-lg border border-transparent px-2.5 text-xs font-normal text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
            }
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="flex min-w-0 flex-col gap-2.5">
        {visible.map((link) =>
          link.provider === "social" ? (
            <EmbedCard
              key={link.id}
              link={link}
              variant="quiet"
              size="sm"
              onOpen={(item) => setAction(`Opening ${item.title}`)}
              onCopyLink={(item) => setAction(`Copied ${item.url}`)}
            />
          ) : (
            <EmbedCard
              key={link.id}
              link={link}
              onOpen={(item) => setAction(`Opening ${item.title}`)}
              onCopyLink={(item) => setAction(`Copied ${item.url}`)}
            />
          )
        )}
      </div>

      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase"
      >
        {visible.length} of {LINKS.length} · {action}
      </p>
    </div>
  )
}
