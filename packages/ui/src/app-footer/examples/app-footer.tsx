import { useState } from "react"

import { AppFooter } from "@kumi/ui/app-footer"
import { Button } from "@kumi/ui/button"
import { Badge } from "@kumi/ui/badge"

const columns = [
  { title: "Product", links: ["Runs", "Agents", "Tokens", "Pricing"] },
  { title: "Resources", links: ["Docs", "Changelog", "Status", "Support"] },
  { title: "Legal", links: ["Privacy", "Terms", "Security"] },
]

export default function AppFooterExample() {
  const [surface, setSurface] = useState<"default" | "muted">("default")
  const [showStatus, setShowStatus] = useState(true)

  return (
    <div className="grid w-full gap-3">
      <div className="flex flex-wrap items-center gap-2 px-1">
        <Button size="sm" variant={surface === "default" ? "default" : "outline"} aria-pressed={surface === "default"} onClick={() => setSurface("default")}>
          Default
        </Button>
        <Button size="sm" variant={surface === "muted" ? "default" : "outline"} aria-pressed={surface === "muted"} onClick={() => setSurface("muted")}>
          Muted
        </Button>
        <Button size="sm" variant="ghost" aria-pressed={showStatus} onClick={() => setShowStatus((value) => !value)}>
          Status: {showStatus ? "on" : "off"}
        </Button>
      </div>
      <AppFooter
        surface={surface}
        brand="Kumi"
        description="Obsidian matte surfaces for agentic software."
        status={
          showStatus ? (
            <>
              <Badge variant="outline" className="gap-1.5">
                <span aria-hidden className="size-1.5 rounded-full bg-rx-emerald" />
                All systems nominal
              </Badge>
              <span className="font-dotmatrix text-xs text-muted-foreground">EU-WEST-1</span>
            </>
          ) : undefined
        }
        copyright="Copyright 2026 Aethlon - MIT License"
        version="v0.1.0"
      >
        {columns.map((column) => (
          <div key={column.title} className="flex flex-col gap-2">
            <h3 className="font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase">{column.title}</h3>
            {column.links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={(event) => event.preventDefault()}
                className="w-fit text-sm font-normal text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {link}
              </a>
            ))}
          </div>
        ))}
      </AppFooter>
    </div>
  )
}
