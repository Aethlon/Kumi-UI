import * as React from "react"

import { EmbedCard, type EmbedLink, type EmbedProvider } from "@kumi/ui/embed-card"

const LINKS: EmbedLink[] = [
  {
    id: "relay-notes",
    url: "https://www.example.com/journal/relay-notes",
    title: "Relay notes: shipping calmer embeds",
    description:
      "A link preview should say where it goes before it says anything else · host, path, and provider first, then one honest line of summary and nothing that needs a second click to trust.",
    provider: "web",
  },
  {
    id: "embed-docs",
    url: "https://docs.example.com/components/embed-card",
    title: "Embed Card · usage & API",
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
    title: "@kumi · launch thread",
    provider: "social",
  },
]

const FILTERS: Array<EmbedProvider | "all"> = ["all", "web", "docs", "video", "code", "social"]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function EmbedCardDemo() {
  const [filter, setFilter] = React.useState<EmbedProvider | "all">("all")
  const [action, setAction] = React.useState("Autoplaying providers · copy or open to take over")
  const loop = useLivingLoop(() =>
    setFilter((current) => {
      const index = FILTERS.indexOf(current)
      return FILTERS[(index + 1) % FILTERS.length] ?? "all"
    }),
  )

  const visible = LINKS.filter((link) => filter === "all" || link.provider === filter)

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-2xl flex-col gap-3">
      <div className="flex min-w-0 flex-col gap-2.5" data-filter={filter}>
        {visible.map((link) =>
          link.provider === "social" ? (
            <EmbedCard
              key={link.id}
              link={link}
              variant="quiet"
              size="sm"
              onOpen={(item) => {
                loop.handOver()
                setAction(`Opening ${item.title}`)
              }}
              onCopyLink={(item) => {
                loop.handOver()
                setAction(`Copied ${item.url}`)
              }}
            />
          ) : (
            <EmbedCard
              key={link.id}
              link={link}
              onOpen={(item) => {
                loop.handOver()
                setAction(`Opening ${item.title}`)
              }}
              onCopyLink={(item) => {
                loop.handOver()
                setAction(`Copied ${item.url}`)
              }}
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
