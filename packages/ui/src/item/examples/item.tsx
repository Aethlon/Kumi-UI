import { useState } from "react"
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

export default function ItemDemo() {
  const [items, setItems] = useState(INITIAL)

  return (
    <div className="flex w-full max-w-lg flex-col gap-2">
      {items.map((item) => {
        const Icon = item.icon
        return (
          <Item key={item.id}>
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
                onClick={() => setItems((current) => current.filter((entry) => entry.id !== item.id))}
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
