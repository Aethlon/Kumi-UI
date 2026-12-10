import * as React from "react"
import { FileText, FolderOpen, Trash } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemIcon,
  ItemMeta,
  ItemTitle,
} from "@kumi/ui/item"

const INITIAL = [
  { id: "spec", title: "retry-policy-spec.md", description: "Shared by Miko Kato", meta: "48 KB · 2h", icon: FileText },
  { id: "assets", title: "release-assets", description: "Folder · 12 files", meta: "840 KB · 1d", icon: FolderOpen },
  { id: "notes", title: "oncall-handoff.md", description: "Edited by Ana Ruiz", meta: "9 KB · 3d", icon: FileText },
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2400) {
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
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function ItemDemo() {
  const [items, setItems] = React.useState(INITIAL)
  const [activeId, setActiveId] = React.useState(INITIAL[0].id)
  const loop = useLivingLoop(() => {
    setActiveId((current) => {
      const index = items.findIndex((entry) => entry.id === current)
      return items[(index + 1) % items.length]?.id ?? current
    })
  })

  const remove = (id: string) => {
    setItems((current) => current.filter((entry) => entry.id !== id))
    setActiveId((current) => {
      if (current !== id) return current
      return items.find((entry) => entry.id !== id)?.id ?? ""
    })
  }

  return (
    <div className="flex w-full max-w-lg flex-col gap-2" {...loop}>
      {items.map((item) => {
        const Icon = item.icon
        return (
          <Item
            key={item.id}
            data-active={activeId === item.id}
            aria-current={activeId === item.id ? "true" : undefined}
          >
            <ItemIcon>
              <Icon size={16} weight="light" />
            </ItemIcon>
            <ItemContent>
              <ItemTitle>{item.title}</ItemTitle>
              <ItemDescription>{item.description}</ItemDescription>
            </ItemContent>
            <ItemMeta className="hidden sm:inline">{item.meta}</ItemMeta>
            <ItemActions>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`Remove ${item.title}`}
                onClick={() => remove(item.id)}
                className="text-muted-foreground hover:text-destructive"
              >
                <Trash size={16} weight="light" aria-hidden />
              </Button>
            </ItemActions>
          </Item>
        )
      })}
      {items.length === 0 ? (
        <p className="text-sm font-normal text-muted-foreground">Nothing left in this list.</p>
      ) : null}
    </div>
  )
}
