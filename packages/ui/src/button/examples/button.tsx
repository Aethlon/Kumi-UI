import { Button } from "@kumi/ui/button"
import { Spinner } from "@kumi/ui/spinner"
import { ChevronRightIcon } from "@kumi/icons"
import { useDemoValues } from "@kumi/ui/playground"

type ButtonValues = {
  variant: "default" | "secondary" | "outline" | "ghost" | "destructive" | "link"
  size: "default" | "sm" | "lg" | "xs"
  disabled: boolean
  loading: boolean
}

export default function ButtonDemo() {
  const v = useDemoValues<ButtonValues>("button")

  return (
    <div className="grid justify-items-center gap-3">
      <Button
        variant={v.variant}
        size={v.size}
        disabled={v.disabled || v.loading}
      >
        {v.loading ? <Spinner /> : null}
        {v.loading ? "Loading…" : "Button"}
        {!v.loading ? <ChevronRightIcon /> : null}
      </Button>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        {v.variant.toUpperCase()} / {v.size.toUpperCase()}
        {v.loading ? " / LOADING" : ""}
        {v.disabled ? " / DISABLED" : ""}
      </p>
    </div>
  )
}
