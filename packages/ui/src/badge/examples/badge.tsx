import { Badge } from "@kumi/ui/badge"
import { useDemoValues } from "@kumi/ui/playground"

type BadgeValues = {
  variant: "default" | "secondary" | "outline" | "destructive" | "ghost" | "link"
}

const LABELS: Record<BadgeValues["variant"], string> = {
  default: "ONLINE",
  secondary: "MIRROR",
  outline: "OUTLINE",
  destructive: "OFFLINE",
  ghost: "GHOST",
  link: "LINK",
}

export default function BadgeDemo() {
  const v = useDemoValues<BadgeValues>("badge")

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge variant={v.variant}>{LABELS[v.variant]}</Badge>
    </div>
  )
}
