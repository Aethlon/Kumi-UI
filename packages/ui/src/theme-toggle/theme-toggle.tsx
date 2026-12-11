import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import type { VariantProps } from "class-variance-authority"

import { resolveIcon, useIconPack } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button, buttonVariants } from "../button/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../tooltip/tooltip"
import { useTheme, type Theme } from "@kumi/ui/theme"

const ORDER: Theme[] = ["dark", "light"]

const LABELS: Record<Theme, string> = {
  dark: "Dark",
  light: "Light",
}

/*
 * ThemeToggle — toggles dark ↔ light through the theme context.
 * Icon-only by default; variant="labeled" shows the current theme
 * name next to the icon. A tooltip announces the action and the
 * current theme. The moon/sun glyphs resolve through the active icon
 * pack (default: Phosphor Light).
 *
 * The icon swap is a 180ms rotate-and-fade tween (--ease-snappy). Under
 * prefers-reduced-motion the swap is instant: no rotation, zero duration.
 */
function ThemeToggle({
  variant = "icon",
  buttonVariant = "ghost",
  className,
}: {
  variant?: "icon" | "labeled"
  buttonVariant?: VariantProps<typeof buttonVariants>["variant"]
  className?: string
}) {
  const { theme, setTheme } = useTheme()
  const reduceMotion = useReducedMotion()
  const pack = useIconPack()
  const MoonGlyph = resolveIcon("moon", pack)
  const SunGlyph = resolveIcon("sun", pack)

  function cycle() {
    const next = ORDER[(ORDER.indexOf(theme) + 1) % ORDER.length]
    setTheme(next)
  }

  const icon =
    theme === "dark" ? (
      <MoonGlyph size={16} />
    ) : (
      <SunGlyph size={16} />
    )

  const tooltipLabel = `Toggle theme (${LABELS[theme]})`

  const button = (
    <Button
      variant={buttonVariant}
      size={variant === "icon" ? "icon" : "default"}
      onClick={cycle}
      aria-label={tooltipLabel}
      data-slot="theme-toggle"
      data-theme={theme}
      data-motion={reduceMotion ? "instant" : "animated"}
      className={cn(
        "max-sm:min-h-11 active:scale-[0.96] active:bg-accent",
        variant === "icon" && "max-sm:min-w-11",
        className,
      )}
    >
      <span
        data-slot="theme-toggle-icon"
        className="relative inline-flex size-4 shrink-0 items-center justify-center"
        aria-hidden
      >
        {reduceMotion ? (
          <span
            data-icon={theme}
            className="absolute inset-0 flex items-center justify-center"
          >
            {icon}
          </span>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={theme}
              data-icon={theme}
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
              transition={{ duration: 0.18, ease: [0.25, 1, 0.5, 1] }}
            >
              {icon}
            </motion.span>
          </AnimatePresence>
        )}
      </span>
      {variant === "labeled" ? (
        <span
          data-slot="theme-toggle-label"
          className="transition-opacity duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"
        >
          {LABELS[theme]}
        </span>
      ) : null}
    </Button>
  )

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={button} />
        <TooltipContent>{tooltipLabel}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export { ThemeToggle }
