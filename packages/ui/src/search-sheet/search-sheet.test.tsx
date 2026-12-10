import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SearchSheet } from "./search-sheet"
import { searchSheetVariants } from "./search-sheet.variants"
import Example from "./examples/search-sheet"

function openSearch() {
  const trigger = screen.getByRole("button", { name: "Search" })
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

describe("SearchSheet", () => {
  it("opens, filters by query and reports the picked result", () => {
    const onSelect = vi.fn()
    render(<SearchSheet onSelect={onSelect} />)
    openSearch()
    fireEvent.change(screen.getByPlaceholderText("Search relays, channels, views..."), { target: { value: "0421" } })
    expect(screen.queryByRole("option", { name: /Relay 0420/ })).toBeNull()
    fireEvent.click(screen.getByRole("option", { name: /Relay 0421/ }))
    expect(onSelect).toHaveBeenCalledWith("relay-0421", expect.objectContaining({ title: "Relay 0421" }))
  })

  it("shows an empty state for unmatched queries", () => {
    render(<SearchSheet />)
    openSearch()
    fireEvent.change(screen.getByPlaceholderText("Search relays, channels, views..."), { target: { value: "zzzz" } })
    expect(screen.getByText(/No results for/)).toBeTruthy()
  })

  it("closes on Escape and restores focus to the trigger", async () => {
    render(<SearchSheet />)
    const trigger = openSearch()
    await screen.findByRole("dialog", { name: "Search" })

    fireEvent.keyDown(document.activeElement as Element, { key: "Escape", code: "Escape" })
    await waitFor(() => expect(screen.queryByRole("dialog", { name: "Search" })).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(trigger))
  })

  it("dismisses on outside press", async () => {
    render(<SearchSheet />)
    openSearch()
    await screen.findByRole("dialog", { name: "Search" })

    pressOutside()
    await waitFor(() => expect(screen.queryByRole("dialog", { name: "Search" })).toBeNull())
  })

  it("supports custom results and the quiet trigger", () => {
    render(<SearchSheet variant="quiet" results={[{ id: "a", title: "Alpha relay", meta: "ALPHA-1" }]} />)
    expect(searchSheetVariants({ variant: "quiet" })).toContain("text-muted-foreground")
    openSearch()
    expect(screen.getByRole("option", { name: /Alpha relay/ })).toBeTruthy()
  })

  it("example readout follows selection", () => {
    render(<Example />)
    openSearch()
    fireEvent.click(screen.getByRole("option", { name: /Channel alerts/ }))
    expect(screen.getByText("PICKED / CHANNEL ALERTS")).toBeTruthy()
  })

  it("keeps touch-sized controls and safe motion under reduced motion", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(<SearchSheet />)
    openSearch()
    await screen.findByRole("dialog", { name: "Search" })

    const input = screen.getByPlaceholderText("Search relays, channels, views...")
    expect(input.className).toContain("h-11")
    expect(screen.getByRole("option", { name: /Relay 0420/ }).className).toContain("min-h-11")
    expect(document.querySelector(".animate-bounce")).toBeNull()
  })

  it("locks page scroll while the sheet is open", async () => {
    render(<SearchSheet />)
    openSearch()
    await screen.findByRole("dialog", { name: "Search" })
    await waitFor(() =>
      expect(document.documentElement).toHaveAttribute("data-base-ui-scroll-locked")
    )
  })
})
