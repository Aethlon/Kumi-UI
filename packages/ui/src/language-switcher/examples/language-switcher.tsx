import { useRef, useState } from "react"
import * as React from "react"

import { LanguageSwitcher, type LanguageOption } from "@kumi/ui/language-switcher"

const LANGUAGES: LanguageOption[] = [
  { id: "en", code: "EN", label: "English" },
  { id: "es", code: "ES", label: "Español" },
  { id: "de", code: "DE", label: "Deutsch" },
  { id: "fr", code: "FR", label: "Français" },
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function LanguageSwitcherExample() {
  const [languageId, setLanguageId] = useState("en")
  const indexRef = useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % LANGUAGES.length
    setLanguageId(LANGUAGES[indexRef.current]?.id ?? "en")
  })
  const language = LANGUAGES.find((option) => option.id === languageId) ?? LANGUAGES[0]

  return (
    <div {...loop} className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <LanguageSwitcher
          languages={LANGUAGES}
          value={languageId}
          onValueChange={(id) => setLanguageId(id)}
        />
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          LANG / {language?.code ?? "EN"}
        </span>
      </div>
      <p className="rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-muted-foreground">
        Interface language:{" "}
        <span className="text-foreground">{language?.label ?? "English"}</span>
      </p>
      <LanguageSwitcher variant="quiet" size="sm" label="Small language switcher" />
    </div>
  )
}
