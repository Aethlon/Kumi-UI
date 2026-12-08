import { AnimatePresence, motion } from "motion/react"
import { Moon, Sun } from "@phosphor-icons/react"
import type { VariantProps } from "class-variance-authority"

import { Button, buttonVariants } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useTheme, type Theme } from "@/lib/theme"

const ORDER: Theme[] = ["dark", "light"]

const LABELS: Record<Theme, string> = {
  dark: "Dark",
  light: "Light",
}

/*
 * ThemeToggle — toggles dark ↔ light through the theme context.
 * Icon-only by default; variant="labeled" shows the current theme
 * name next to the icon. A tooltip announces the action and the
 * current theme. Icons are Phosphor (light) — the lib icon wrappers
 * currently export no Moon/Sun equivalents.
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

  function cycle() {
    const next = ORDER[(ORDER.indexOf(theme) + 1) % ORDER.length]
    setTheme(next)
  }

  const icon =
    theme === "dark" ? (
      <Moon size={16} weight="light" />
    ) : (
      <Sun size={16} weight="light" />
    )

  const tooltipLabel = `Toggle theme (${LABELS[theme]})`

  const button = (
    <Button
      variant={buttonVariant}
      size={variant === "icon" ? "icon" : "default"}
      onClick={cycle}
      aria-label={tooltipLabel}
      data-slot="theme-toggle"
      className={className}
    >
      <span
        className="relative inline-flex size-4 shrink-0 items-center justify-center"
        aria-hidden
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.15, ease: [0.25, 1, 0.5, 1] }}
          >
            {icon}
          </motion.span>
        </AnimatePresence>
      </span>
      {variant === "labeled" ? <span>{LABELS[theme]}</span> : null}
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
