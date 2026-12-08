import { ThemeToggle } from "@/components/ui/theme-toggle"

export default function ThemeToggleDemo() {
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <ThemeToggle />
        <ThemeToggle variant="labeled" />
        <ThemeToggle variant="labeled" buttonVariant="secondary" />
      </div>
      <p className="text-sm font-normal text-muted-foreground">
        Toggles dark and light. The viewer provides the theme context.
      </p>
    </div>
  )
}
