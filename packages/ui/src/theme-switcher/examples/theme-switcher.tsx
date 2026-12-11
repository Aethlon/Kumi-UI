import * as React from "react"

import { ThemeSwitcher, type ThemeMode } from "@kumi/ui/theme-switcher"

/* Living preview: a calm autoplay toggling the controlled theme value (the
   trigger label and icon crossfade). It pauses on hover/focus, hands over
   permanently on the first user interaction, and stays static under
   prefers-reduced-motion. The switcher is shown controlled here so the loop
   never flips the surrounding page theme. */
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

export default function ThemeSwitcherExample() {
  const [theme, setTheme] = React.useState<ThemeMode>("dark")
  const loop = useLivingLoop(() => setTheme((value) => (value === "dark" ? "light" : "dark")))

  return (
    <div {...loop.loopProps} className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ThemeSwitcher value={theme} onValueChange={setTheme} />
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          THEME / {theme.toUpperCase()}
        </span>
      </div>
      <p className="rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-muted-foreground">
        Selecting a theme updates the controlled value immediately; with a
        provider it drives the surrounding{" "}
        <span className="font-dotmatrix text-xs text-foreground">ThemeProvider</span>.
      </p>
      <ThemeSwitcher variant="quiet" size="sm" value={theme} onValueChange={setTheme} />
    </div>
  )
}
