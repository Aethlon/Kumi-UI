import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ListView } from "./list-view"
import { listViewVariants } from "./list-view.variants"
import Example from "./examples/list-view"

const ITEMS = [
  { id: "l1", title: "Nightly ingest", description: "Warehouse sync", value: "100%", meta: "#L101", tone: "emerald" as const, status: "Done" },
  { id: "l2", title: "Backfill", initials: "JK", value: "62%", meta: "#L118" },
]

describe("ListView", () => {
  it("renders rows with values, meta and status", () => {
    render(<ListView items={ITEMS} />)
    expect(screen.getByText("Nightly ingest")).toBeTruthy()
    expect(screen.getByText("100%")).toBeTruthy()
    expect(screen.getByText("#L101")).toBeTruthy()
    expect(screen.getByText("Done")).toBeTruthy()
    expect(screen.getByText("JK")).toBeTruthy()
  })

  it("reports selection", () => {
    const onSelect = vi.fn()
    render(<ListView items={ITEMS} selectedId="l2" onSelect={onSelect} />)
    const row = screen.getByRole("button", { name: /Backfill/ })
    expect(row.getAttribute("aria-current")).toBe("true")
    expect(row.className).toContain("min-h-11")
    expect(row.className).toContain("hover:bg-accent/70")
    expect(row.className).toContain("active:bg-accent/80")
    expect(row.className).toContain("focus-visible:bg-accent/70")
    expect(row.closest("li")?.getAttribute("data-selected")).toBe("true")
    fireEvent.click(screen.getByRole("button", { name: /Nightly ingest/ }))
    expect(onSelect).toHaveBeenCalledWith("l1", expect.objectContaining({ title: "Nightly ingest" }))
  })

  it("renders the empty state", () => {
    render(<ListView />)
    expect(screen.getByText("Nothing here yet")).toBeTruthy()
  })

  it("exposes density variants", () => {
    expect(listViewVariants({ density: "compact" })).toContain("py-1.5")
    expect(listViewVariants({ density: "spacious" })).toContain("py-4")
  })

  it("rows stagger in once on mount", () => {
    const { container } = render(<ListView items={ITEMS} />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
  })

  it("living example starts static under reduced motion and hands over on row select", () => {
    const { container } = render(<Example />)
    expect(screen.getByText(/SELECTED EMBEDDING BACKFILL/)).toBeTruthy()
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.click(screen.getByRole("button", { name: /Weekly digest/ }))
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText(/SELECTED WEEKLY DIGEST/)).toBeTruthy()
    expect(screen.queryByRole("button", { name: "compact" })).toBeNull()
  })
})
