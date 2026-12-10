import { ThemeProvider, useTheme } from "../../theme"

import { ThemeMenu } from "@kumi/ui/theme-menu"

function ThemeMenuInner() {
  const { theme } = useTheme()

  return (
    <div className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ThemeMenu />
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          THEME / {theme.toUpperCase()}
        </span>
      </div>
      <p className="rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-muted-foreground">
        Selecting a theme updates the surrounding <span className="font-dotmatrix text-xs text-foreground">ThemeProvider</span> immediately.
      </p>
      <ThemeMenu variant="quiet" size="sm" />
    </div>
  )
}

export default function ThemeMenuDemo() {
  return (
    <ThemeProvider>
      <ThemeMenuInner />
    </ThemeProvider>
  )
}
