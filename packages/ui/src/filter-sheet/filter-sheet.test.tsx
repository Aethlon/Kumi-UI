import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FilterSheet } from "./filter-sheet"
import { filterSheetVariants } from "./filter-sheet.variants"
import Example from "./examples/filter-sheet"

function openFilters(name: string | RegExp = "Filters") {
  const trigger = screen.getByRole("button", { name })
  trigger.focus()
  fireEvent.click(trigger)
  return trigger
}

function pressOutside() {
  const backdrop = document.querySelector('[data-slot="sheet-overlay"]') as Element
  fireEvent.pointerDown(backdrop)
  fireEvent.mouseDown(backdrop)
  fireEvent.click(backdrop)
}

describe("FilterSheet", () => {
  it("commits draft checkbox choices only on Apply", async () => {
    const onValueChange = vi.fn()
    render(<FilterSheet onValueChange={onValueChange} />)
    openFilters()
    await screen.findByRole("dialog", { name: "Filters" })
    fireEvent.click(screen.getByRole("checkbox", { name: "Active" }))
    fireEvent.click(screen.getByRole("checkbox", { name: "Alerts" }))
    expect(onValueChange).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole("button", { name: /Apply filters/ }))
    expect(onValueChange).toHaveBeenCalledWith(expect.arrayContaining(["active", "alerts"]))
    expect(onValueChange.mock.calls[0][0]).toHaveLength(2)
  })

  it("clear-all empties the draft before apply", () => {
    const onValueChange = vi.fn()
    render(<FilterSheet defaultValue={["active"]} onValueChange={onValueChange} />)
    openFilters(/Filters, 1 active/)
    fireEvent.click(screen.getByRole("button", { name: "Clear all" }))
    fireEvent.click(screen.getByRole("button", { name: "Apply filters" }))
    expect(onValueChange).toHaveBeenCalledWith([])
  })

  it("discards the draft on Escape and restores focus to the trigger", async () => {
    const onValueChange = vi.fn()
    render(<FilterSheet onValueChange={onValueChange} />)
    const trigger = openFilters()
    await screen.findByRole("dialog", { name: "Filters" })
    fireEvent.click(screen.getByRole("checkbox", { name: "Failed" }))

    fireEvent.keyDown(document.activeElement as Element, { key: "Escape", code: "Escape" })
    await waitFor(() => expect(screen.queryByRole("dialog", { name: "Filters" })).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(trigger))
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it("dismisses on outside press", async () => {
    render(<FilterSheet />)
    openFilters()
    await screen.findByRole("dialog", { name: "Filters" })

    pressOutside()
    await waitFor(() => expect(screen.queryByRole("dialog", { name: "Filters" })).toBeNull())
  })

  it("supports the quiet variant and shows the active count", () => {
    render(<FilterSheet variant="quiet" defaultValue={["active", "paused"]} />)
    expect(filterSheetVariants({ variant: "quiet" })).toContain("text-muted-foreground")
    expect(screen.getByRole("button", { name: /Filters, 2 active/ }).textContent).toContain("2")
  })

  it("example readout follows applied filters", async () => {
    render(<Example />)
    openFilters()
    await screen.findByRole("dialog", { name: "Filters" })
    fireEvent.click(screen.getByRole("checkbox", { name: "Telemetry" }))
    fireEvent.click(screen.getByRole("button", { name: /Apply filters/ }))
    expect(screen.getByText("ACTIVE / TELEMETRY")).toBeTruthy()
  })

  it("animates with shipped eased keyframes, safe under reduced motion", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(<FilterSheet />)
    openFilters()
    await screen.findByRole("dialog", { name: "Filters" })

    const dialog = screen.getByRole("dialog", { name: "Filters" })
    expect(dialog.className).toContain("s02-sheet-in")
    expect(dialog.className).toContain("s02-sheet-out")
    expect(document.querySelector(".animate-bounce")).toBeNull()
  })

  it("locks page scroll while open and keeps option rows at 44px", async () => {
    render(<FilterSheet />)
    openFilters()
    await screen.findByRole("dialog", { name: "Filters" })

    await waitFor(() =>
      expect(document.documentElement).toHaveAttribute("data-base-ui-scroll-locked")
    )
    expect(screen.getByRole("checkbox", { name: "Active" }).closest("div")?.className).toContain("min-h-11")
  })
})
