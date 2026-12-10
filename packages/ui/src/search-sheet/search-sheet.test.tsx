import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SearchSheet } from "./search-sheet"
import { searchSheetVariants } from "./search-sheet.variants"
import Example from "./examples/search-sheet"

describe("SearchSheet", () => {
  it("opens, filters by query and reports the picked result", () => {
    const onSelect = vi.fn()
    render(<SearchSheet onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Search" }))
    fireEvent.change(screen.getByPlaceholderText("Search relays, channels, views..."), { target: { value: "0421" } })
    expect(screen.queryByRole("option", { name: /Relay 0420/ })).toBeNull()
    fireEvent.click(screen.getByRole("option", { name: /Relay 0421/ }))
    expect(onSelect).toHaveBeenCalledWith("relay-0421", expect.objectContaining({ title: "Relay 0421" }))
  })

  it("shows an empty state for unmatched queries", () => {
    render(<SearchSheet />)
    fireEvent.click(screen.getByRole("button", { name: "Search" }))
    fireEvent.change(screen.getByPlaceholderText("Search relays, channels, views..."), { target: { value: "zzzz" } })
    expect(screen.getByText(/No results for/)).toBeTruthy()
  })

  it("supports custom results and the quiet trigger", () => {
    render(<SearchSheet variant="quiet" results={[{ id: "a", title: "Alpha relay", meta: "ALPHA-1" }]} />)
    expect(searchSheetVariants({ variant: "quiet" })).toContain("text-muted-foreground")
    fireEvent.click(screen.getByRole("button", { name: "Search" }))
    expect(screen.getByRole("option", { name: /Alpha relay/ })).toBeTruthy()
  })

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Search" }))
    fireEvent.click(screen.getByRole("option", { name: /Channel alerts/ }))
    expect(screen.getByText("PICKED / CHANNEL ALERTS")).toBeTruthy()
  })
})
