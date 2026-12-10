import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { OnlineList } from "./online-list"
import { onlineListDotVariants, onlineListVariants } from "./online-list.variants"
import Example from "./examples/online-list"

afterEach(cleanup)

const PEOPLE = [
  { name: "Miko Tanaka", tone: "sky" as const, online: true, detail: "In #design-crit" },
  { name: "Keropunk", tone: "emerald" as const, online: true },
  { name: "Yuki Oni", tone: "rose" as const, online: false, detail: "Last seen 1h ago" },
]

describe("OnlineList", () => {
  it("filters offline people by default and counts online/total", () => {
    const { container } = render(<OnlineList people={PEOPLE} />)
    expect(container.querySelectorAll('[data-slot="online-list-item"]')).toHaveLength(2)
    expect(screen.getByText("2/3 ONLINE")).toBeTruthy()
    expect(screen.getByRole("switch", { name: "Show offline" }).getAttribute("aria-checked")).toBe("false")
  })

  it("shows offline people when the labelled switch is on", () => {
    render(<OnlineList people={PEOPLE} />)
    fireEvent.click(screen.getByRole("switch", { name: "Show offline" }))
    expect(screen.getByText("Yuki Oni")).toBeTruthy()
    expect(screen.getByRole("switch", { name: "Show offline" }).getAttribute("aria-checked")).toBe("true")
  })

  it("reports controlled changes without owning the value", () => {
    const onShowOfflineChange = vi.fn()
    render(<OnlineList people={PEOPLE} showOffline={false} onShowOfflineChange={onShowOfflineChange} />)
    fireEvent.click(screen.getByRole("switch", { name: "Show offline" }))
    expect(onShowOfflineChange).toHaveBeenCalledWith(true)
    expect(screen.getByRole("switch", { name: "Show offline" }).getAttribute("aria-checked")).toBe("false")
  })

  it("shows the empty label when nobody is online", () => {
    render(<OnlineList people={[{ name: "Ada Lovelace", online: false }]} emptyLabel="All quiet" />)
    expect(screen.getByText("All quiet")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(onlineListVariants({ variant: "plain" })).toContain("bg-transparent")
    expect(onlineListDotVariants({ online: true })).toContain("bg-rx-emerald")
    expect(onlineListDotVariants({ online: false })).toContain("bg-muted-foreground/40")
  })
})

describe("OnlineListExample", () => {
  it("brings a person online and updates the count", () => {
    render(<Example />)
    expect(screen.getByText("2/4 ONLINE")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Yuki offline" }))
    expect(screen.getByText("3/4 ONLINE")).toBeTruthy()
  })
})
